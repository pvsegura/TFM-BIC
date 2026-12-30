"""Procedural stylised 3D people: every mesh is recomputed with numpy per frame (no rig)."""
import bpy, numpy as np, math
from mathutils import Matrix, Vector
HS = 0.150                      # metres per head unit
ZM, ZE, EX = -0.50, 0.03, 0.335  # mouth line, eye line, eye x (head units)
MW, EW, ER = 0.27, 0.185, 0.225

def sm(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def lin(c):
    c = c.lstrip('#'); v = [int(c[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in v) + (1,)

# ---------- mesh helpers ----------
def new_mesh(name, verts, faces, mat=None, parent=None, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(verts).tolist(), [], [list(map(int, f)) for f in faces]); me.update()
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    if mat: me.materials.append(mat)
    if parent: ob.parent = parent
    return ob
def set_verts(ob, v):
    ob.data.vertices.foreach_set('co', np.asarray(v, np.float32).ravel()); ob.data.update()
def attr(ob, name, vals):
    a = ob.data.attributes.new(name, 'FLOAT', 'POINT'); a.data.foreach_set('value', np.asarray(vals, np.float32))
def grid_faces(nr, nc, closed=True):
    i, j = np.meshgrid(np.arange(nr - 1), np.arange(nc if closed else nc - 1), indexing='ij')
    k = (j + 1) % nc
    return np.stack([i*nc+j, i*nc+k, (i+1)*nc+k, (i+1)*nc+j], -1).reshape(-1, 4)
def grid_uv(ob, nr, nc, su=1, sv=1):
    uv = ob.data.uv_layers.new(name='UV'); li = np.zeros(len(ob.data.loops), int); ob.data.loops.foreach_get('vertex_index', li)
    r, c = li // nc, li % nc
    c = c.reshape(-1, 4); c = np.where((c == 0) & (c.max(1, keepdims=True) == nc - 1), nc, c).ravel()
    uv.data.foreach_set('uv', np.stack([c / nc * su, r / nr * sv], -1).astype(np.float32).ravel())
def empty(name, parent=None):
    o = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(o); o.parent = parent; return o

# ---------- materials ----------
def nodes(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); return m, nt, b
def mat(name, color, rough=.5, metal=0, emit=0, coat=0, alpha=1, trans=0):
    m, nt, b = nodes(name); c = lin(color) if isinstance(color, str) else color
    b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Transmission Weight'].default_value = trans; b.inputs['Alpha'].default_value = alpha
    if emit: m.cycles.emission_sampling = 'NONE'; b.inputs['Emission Color'].default_value = c; b.inputs['Emission Strength'].default_value = emit
    return m
def mixc(nt, fac, a, b):
    n = nt.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'
    nt.links.new(fac, n.inputs[0])
    for s, v in ((6, a), (7, b)):
        if isinstance(v, tuple): n.inputs[s].default_value = v
        else: nt.links.new(v, n.inputs[s])
    return n.outputs[2]
def skin_mat(name, skin, lip, blush, hair):
    m, nt, b = nodes(name); L = nt.links
    def at(n):
        a = nt.nodes.new('ShaderNodeAttribute'); a.attribute_name = n; return a.outputs['Fac']
    c = mixc(nt, at('blush'), lin(skin), lin(blush)); c = mixc(nt, at('lip'), c, lin(lip)); c = mixc(nt, at('scalp'), c, lin(hair))
    L.new(c, b.inputs['Base Color']); b.inputs['Roughness'].default_value = .46
    b.inputs['Subsurface Weight'].default_value = .22; b.inputs['Subsurface Radius'].default_value = (1, .35, .18); b.inputs['Subsurface Scale'].default_value = .012
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 60; bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .05; bp.inputs['Distance'].default_value = .002
    L.new(n.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    return m
def knit_mat(name, color, nu=120, nv=92, depth=.0016):
    m, nt, b = nodes(name); L = nt.links; N = nt.nodes.new
    uv = N('ShaderNodeUVMap'); sep = N('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0], sep.inputs[0])
    def math_(op, a, bb=None):
        n = N('ShaderNodeMath'); n.operation = op
        for i, v in enumerate((a, bb)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L.new(v, n.inputs[i])
        return n.outputs[0]
    u = math_('MULTIPLY', sep.outputs[0], nu * 2 * math.pi); v = math_('MULTIPLY', sep.outputs[1], nv * 2 * math.pi)
    cu = math_('ABSOLUTE', math_('SINE', math_('MULTIPLY', u, .5)))
    st = math_('SINE', math_('ADD', v, math_('MULTIPLY', cu, 2.2)))         # V-shaped stitches
    h = math_('ADD', math_('MULTIPLY', cu, .7), math_('MULTIPLY', st, .3))
    bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = .55; bp.inputs['Distance'].default_value = depth
    L.new(h, bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    c = lin(color); dark = tuple(x * .62 for x in c[:3]) + (1,)
    L.new(mixc(nt, math_('ADD', math_('MULTIPLY', h, .6), .35), dark, c), b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .85; b.inputs['Sheen Weight'].default_value = .35; b.inputs['Sheen Roughness'].default_value = .4
    return m
def hair_mat(name, a, bcol):
    m, nt, b = nodes(name); i = nt.nodes.new('ShaderNodeHairInfo')
    nt.links.new(mixc(nt, i.outputs['Random'], lin(a), lin(bcol)), b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .38; b.inputs['Specular IOR Level'].default_value = .45; return m
def eye_mat(name, iris):
    m, nt, b = nodes(name); N = nt.nodes.new; L = nt.links
    tc = N('ShaderNodeTexCoord'); s = N('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], s.inputs[0])
    cm = N('ShaderNodeCombineXYZ'); L.new(s.outputs[0], cm.inputs[0]); L.new(s.outputs[2], cm.inputs[1])
    ln = N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; L.new(cm.outputs[0], ln.inputs[0])
    dv = N('ShaderNodeMath'); dv.operation = 'DIVIDE'; dv.inputs[1].default_value = ER; L.new(ln.outputs['Value'], dv.inputs[0])
    r = N('ShaderNodeValToRGB'); e = r.color_ramp.elements; c = lin(iris)
    k = lambda f: tuple(min(1, x * f) for x in c[:3]) + (1,)
    pts = [(0, (.004, .003, .005, 1)), (.245, (.004, .003, .005, 1)), (.275, k(.55)), (.42, k(1.7)), (.52, k(.8)), (.565, k(.12)), (.61, (.80, .77, .76, 1)), (1, (.72, .66, .66, 1))]
    e[0].position, e[0].color = pts[0]; e[1].position, e[1].color = pts[-1]
    for p, col in pts[1:-1]: x = e.new(p); x.color = col
    L.new(dv.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .12; b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = .02
    return m

# ---------- head ----------
class Head:
    def __init__(s, P, body):
        s.P = P; s.root = empty(P['name'] + '_head', body); s.root.scale = (HS,) * 3
        ph = np.concatenate([np.linspace(math.pi/2, .75, 26)[:-1], np.linspace(.75, math.asin(ZE), 74), np.linspace(math.asin(ZE), math.asin(ZM), 74),
                             np.linspace(math.asin(ZM), -1.02, 56)[0:], np.linspace(-1.02, -math.pi/2, 16)[1:]])
        re = 25 + 73; rm = re + 1 + 73                       # first copies of the split rows
        w = np.linspace(-1, 1, 361)[:-1]; th = math.pi * (.42 * w + .58 * w ** 3)
        s.TH, s.PH = np.meshgrid(th, ph); nr, nc = s.TH.shape
        s.x0, s.y0, s.z0 = s.base(s.TH, s.PH)
        side = np.where(np.arange(nr)[:, None] <= re, 1, -1) * np.ones((1, nc)); s.sideE = side
        s.sideM = np.where(np.arange(nr)[:, None] <= rm, 1, -1) * np.ones((1, nc))
        idx = np.arange(nr * nc).reshape(nr, nc); front = np.cos(s.TH) > 0
        inE = (np.abs(np.abs(s.x0) - EX) < EW) & front; inM = (np.abs(s.x0) < MW) & front
        idx[re+1] = np.where(inE[re], idx[re+1], idx[re]); idx[rm+1] = np.where(inM[rm], idx[rm+1], idx[rm])
        F = []
        for i in range(nr - 1):
            if i in (re, rm): continue
            a, b = idx[i], idx[i+1]; F.append(np.stack([a, np.roll(a, -1), np.roll(b, -1), b], -1))
        F = np.concatenate(F); F = F[:, ::-1]
        # rims: strips from each slit edge into the head
        s.rims = []; off = nr * nc
        cols = np.arange(nc)
        for r, mask, dep in ((re, inE, .05), (re+1, inE, .05), (rm, inM, .12), (rm+1, inM, .12)):
            for sgn in ((-1, 1) if r in (re, re+1) else (0,)):
                c = cols[mask[r] & ((np.sign(s.x0[r]) == sgn) | (sgn == 0))]; c = np.concatenate([[c[0]-1], c, [c[-1]+1]])
                n = len(c); s.rims.append((r, c, off, dep)); o = idx[r, c]
                q = np.stack([o[:-1], o[1:], off + np.arange(1, n), off + np.arange(n-1)], -1)
                F = np.concatenate([F, q if r in (re+1, rm+1) else q[:, ::-1]]); off += n
        s.re, s.rm, s.nr, s.nc = re, rm, nr, nc
        s.ob = new_mesh(P['name'] + '_skin', np.zeros((off, 3)), F, P['skin_mat'], s.root)
        d = np.abs(s.z0 - ZM); t = np.clip(np.abs(s.x0) / MW, 0, 1); f = front
        hu = .055 * np.sqrt(1 - t**1.8) * (1 - .22 * np.exp(-(s.x0 / .035)**2)); hl = .085 * np.sqrt(1 - t**2)
        h = np.where(s.sideM > 0, hu, hl); s.liph = h
        lip = np.where(f & (t < 1), 1 - sm(.8, 1.12, d / (h + 1e-4)), 0) * P.get('lipk', 1)
        bl = np.exp(-((np.abs(s.x0) - .47) / .17)**2 - ((s.z0 + .24) / .14)**2) * f * .55 + np.exp(-(s.x0 / .1)**2 - ((s.z0 + .21) / .09)**2) * f * .4
        sc = sm(-.02, .05, s.z0 - s.hairline(s.TH))
        def ext(a): return np.concatenate([a.ravel()] + [a[r, c] for r, c, _, _ in s.rims])
        attr(s.ob, 'lip', ext(lip)); attr(s.ob, 'blush', ext(bl)); attr(s.ob, 'scalp', ext(sc) * .92)
        # eyes, lashes, mouth interior, brows, ears
        s.eyes = []
        for sg in (-1, 1):
            u, v = np.meshgrid(np.linspace(0, 2*math.pi, 65)[:-1], np.linspace(0, math.pi, 40)); 
            V = np.stack([ER*np.sin(v)*np.cos(u), -ER*np.cos(v), ER*np.sin(v)*np.sin(u)], -1)
            e = new_mesh('eye', V.reshape(-1, 3), grid_faces(40, 64), P['eye_mat'], s.root); e.location = s.eyec(sg); s.eyes.append(e)
        dark = mat('lash', '#1a0f10', .6); s.lash = []
        for r, c, o, dep in s.rims[:2]:
            n = len(c); s.lash.append((new_mesh('lash', np.zeros((n*3, 3)), grid_faces(3, n, False), dark, s.root), r, c))
        inner = mat('mouth_in', '#4a0f18', .6); teeth = mat('teeth', '#f4efe8', .2, coat=.5); tong = mat('tongue', '#c9505c', .35)
        def ell(m, c, r, n=32):
            u, v = np.meshgrid(np.linspace(0, 2*math.pi, 2*n+1)[:-1], np.linspace(0, math.pi, n))
            o = new_mesh('ell', np.stack([r[0]*np.sin(v)*np.cos(u), r[1]*np.sin(v)*np.sin(u), r[2]*np.cos(v)], -1).reshape(-1, 3), grid_faces(n, 2*n), m, s.root); o.location = c; return o
        s.cav = []                                             # dark bowl behind the lips
        ys = s.ysurf(0, ZM)
        a, zz = np.meshgrid(np.linspace(-1, 1, 40), np.linspace(.16, -.42, 24)); 
        new_mesh('cav', np.stack([a*np.where(zz < 0, .30 + .5*zz, .30), ys + .30 - .10*np.clip(-zz, 0, 1), ZM + zz*np.where(zz < 0, .8, 1)], -1).reshape(-1, 3), grid_faces(24, 40, False), inner, s.root)
        def arch(z1, z2):
            a, b = np.meshgrid(np.linspace(-1.15, 1.15, 90), np.linspace(0, 1, 8)); 
            gap = .008 * np.exp(-((np.abs(((a * 5.2) % 1) - .5) - .5) / .05)**2)
            return new_mesh('teeth', np.stack([.235*np.sin(a), ys + .27 - .19*np.cos(a) + gap - .012*np.sin(b*math.pi), z1 + (z2 - z1)*b], -1).reshape(-1, 3), grid_faces(8, 90, False), teeth, s.root)
        s.up = arch(ZM + .10, ZM - .035); s.low = arch(ZM - .10, ZM - .045)
        s.low.hide_render = True
        s.tongue = ell(tong, (0, ys + .20, ZM - .13), (.15, .15, .05))
        s.brows = [s.brow(sg) for sg in (-1, 1)]
        for sg in (-1, 1): s.ear(sg)
        s.hair()
        s.bd = None
        if P.get('beard'): s.beard()
    def beard(s):
        rng = np.random.default_rng(8); a = np.abs(s.TH); d = s.z0 - ZM; front = np.cos(s.TH) > -.1; ax = np.abs(s.x0)
        jaw = front & (s.z0 < -.20 - .20 * np.exp(-((ax - .30) / .20)**2)) & (s.z0 > -.99) & ((d < -.105) | (ax > MW * 1.18)) & (a < 1.55) & (a > .0)
        jaw |= front & (a > 1.05) & (a < 1.5) & (s.z0 < .02) & (s.z0 > -.5)
        mo = front & (d > .062) & (d < .150) & (ax < MW * 1.12); w = np.where(jaw | mo, np.cos(s.PH) + .05, 0).ravel(); w /= w.sum()
        s.bi = rng.choice(len(w), 9000, p=w); k = 5; q = np.linspace(0, 1, k)[None, :, None]; b = np.stack([s.x0, s.y0, s.z0], -1).reshape(-1, 3)[s.bi]; n = b * [1, 1, .55]; n /= np.linalg.norm(n, axis=1, keepdims=True)
        v = n * .035 + np.array([0, -.004, -.050]) + rng.normal(size=n.shape) * .012; s.bo = (v[:, None] * q * (.7 + .5 * rng.random((9000, 1, 1)))) + n[:, None] * .006 + rng.normal(size=(9000, 1, 3)) * .006
        s.bd = s.curves('beard', b[:, None] + s.bo, .0058 * (1 - .6 * q[..., 0]), s.P['hair_mat'])
    def hairline(s, th):
        a = np.abs(th); k = s.P['hairline']; return np.interp(a, k[0], k[1])
    def width(s, z):
        j = s.P['jaw']; return .80 * (1 - j * np.clip(-(z + .12), 0, 1)**1.55)
    def base(s, TH, PH):
        dx, dy, z = np.sin(TH)*np.cos(PH), -np.cos(TH)*np.cos(PH), np.sin(PH)
        # squarer profile than an ellipsoid towards the chin
        k = 1 + .10 * np.clip(-z, 0, 1) * (1 - np.abs(z)**6); x = dx * s.width(z) * k
        fr = np.clip(-dy, 0, 1); y = dy * np.where(dy < 0, .86 + .02*k, .98 - .30 * sm(-.1, -.9, z)) * k
        y = y - .055 * np.exp(-((z + .86) / .16)**2) * np.exp(-(x / .24)**2) * (dy < .3)      # chin
        f = sm(0, .35, fr)
        y = y - f * .045 * np.exp(-((np.abs(x) - .43) / .17)**2 - ((z + .24) / .17)**2)      # cheeks
        x = x + np.sign(x) * f * .02 * np.exp(-((np.abs(x) - .5) / .2)**2 - ((z + .24) / .2)**2)
        y = y + f * .05 * np.exp(-((np.abs(x) - EX) / .2)**2 - ((z - .06) / .15)**2)          # sockets
        y = y - f * .03 * np.exp(-((z - .30) / .10)**2) * np.exp(-(x / .5)**4)                 # brow ridge
        q = s.P['nose']; ramp = sm(.12, -.22, z) * (1 - sm(-.27, -.35, z))
        n = .13 * np.exp(-(x / .075)**2) * (.30 * np.exp(-((z - .06) / .16)**2) + ramp) + .125 * np.exp(-(x / .085)**2 - ((z + .225) / .075)**2) + .065 * np.exp(-((np.abs(x) - .092) / .042)**2 - ((z + .255) / .05)**2)
        return x, y - f * q * n, z
    def ysurf(s, x, z):
        c = np.sqrt(np.clip(1 - np.asarray(z)**2, .02, 1)); return -.88 * c * np.sqrt(np.clip(1 - (np.asarray(x) / (s.width(np.asarray(z)) * c))**2, .02, 1))
    def eyec(s, sg): return Vector((sg * EX, s.ysurf(EX, ZE) + ER * .93, ZE + .015))
    def update(s, F):
        """F: open, smile, round, blink, squint, brow, gaze(yaw,pitch)"""
        g = lambda k, d=0.: F.get(k, d)
        o, smile, rd = g('open'), g('smile'), g('round'); x, y, z = s.x0.copy(), s.y0.copy(), s.z0.copy(); front = np.cos(s.TH) > 0
        # --- mouth
        t = np.clip(np.abs(x) / MW, 0, 1); p = np.sqrt(1 - t**2); d = np.abs(s.z0 - ZM); near = np.exp(-(np.maximum(np.abs(x) - MW, 0) / .1)**2)
        X, Z = x.copy(), z.copy()
        up = s.sideM > 0
        p2 = np.sqrt(1 - np.clip(np.abs(x) / (MW + .75 * np.maximum(d - .02, 0)), 0, 1)**2)
        fall = np.where(up, 1 - sm(0, .20, d), 1 - sm(0, .55, d))
        Z += sm(.1, .6, np.cos(s.TH)) * np.where(up, .055, -.21) * o * p2 * fall
        jaw = sm(ZM, ZM - .35, s.z0) * (1 - sm(-.15, .45, s.y0)) ; Z -= jaw * .07 * o
        m = np.exp(-(d / .17)**2) * near * front
        Z += m * smile * (.115 * t**2 - .03)
        X += m * np.sign(x) * (smile * .075 * sm(.2, 1, t) - rd * .115 * sm(0, 1, t))
        dy = np.where(front, s.ysurf(X, Z) - s.ysurf(x, z), 0) * np.exp(-(d / .3)**2)
        y += dy; y -= m * rd * .06
        b = np.clip(d / (s.liph + 1e-4), 0, 1.6); bump = np.where(up, .042, .052) * np.sin(np.clip(b, 0, 1) * math.pi * .82 + .35) * (t < 1) * p**.5
        y -= front * bump * (b < 1.02); y += front * .03 * np.exp(-(d / .012)**2) * p
        y += front * .02 * smile * np.exp(-((np.abs(s.x0) - MW*1.12) / .035)**2 - (d / .05)**2)       # dimples
        y -= front * smile * .035 * np.exp(-((np.abs(s.x0) - .44) / .13)**2 - ((s.z0 + .26) / .11)**2)  # raised cheeks
        # --- eyes
        eo = (1 - g('blink')) * s.P.get('lid', 1); sq = g('squint') + .35 * smile * .5
        te = np.clip((np.abs(s.x0) - EX) / EW, -1, 1); pe = (1 - np.abs(te)**2.3)**.62; de = np.abs(s.z0 - ZE); u = s.sideE > 0
        tilt = .022 * te * s.P.get('cat', 1)
        LU, LD = .158 * eo - .012, .108 * eo * (1 - sq) + .012 
        inr = np.exp(-(np.maximum(np.abs(np.abs(s.x0) - EX) - EW, 0) / .05)**2) * front
        Z += np.where(u, LU * pe * (1 - sm(0, .29, de)), -LD * pe * (1 - sm(0, .23, de))) * front + tilt * inr * (1 - sm(0, .2, de))
        for sg in (-1, 1):
            c = s.eyec(sg); r2 = (X - c.x)**2 + (Z - c.z)**2; R = ER + .020
            ye = c.y - np.sqrt(np.clip(R*R - r2, 0, None)); ins = front & (np.sign(s.x0) == sg) & (r2 < R*R)
            k = .035; h = np.clip(.5 + .5 * (y - ye) / k, 0, 1); ym = y * (1 - h) + ye * h - k * h * (1 - h)
            y = np.where(ins, ym, y)
        y += front * .018 * np.exp(-((s.z0 - ZE - .165) / .018)**2) * np.exp(-((np.abs(s.x0) - EX) / (EW*.95))**4) * eo   # lid crease
        V = np.stack([X, y, Z], -1); s.V = V
        ex = []
        for r, c, off, dep in s.rims:
            v = V[r, c].copy(); v[:, 1] += dep; ex.append(v)
        set_verts(s.ob, np.concatenate([V.reshape(-1, 3)] + ex))
        if s.bd: s.bd.data.attributes['position'].data.foreach_set('vector', (V.reshape(-1, 3)[s.bi][:, None] + s.bo).astype(np.float32).ravel()); s.bd.data.update_tag()
        L = s.P['lash']
        for ob, r, c in s.lash:
            e = V[r, c]; tt = (np.abs(s.x0[r, c]) - EX) / EW; sg = np.sign(s.x0[r, c][0]); w = np.clip(1 - np.abs(tt)**4, 0, 1)
            out = np.stack([sg * (.25 + .5*np.clip(tt, 0, 1)) * L * (tt + .5), -np.ones_like(tt) * L * .9, L * (.35 + .5*np.clip(tt, 0, 1)) * (1.4*eo - .6)], -1) * w[:, None]
            base = e + np.array([0, -.004, .012]); set_verts(ob, np.concatenate([e + np.array([0, .012, -.006]), base + np.array([0, -.010, .0]) * w[:, None], e + out]))
        yaw, pit = g('gaze', (0, 0))
        for e in s.eyes: e.rotation_euler = (pit, 0, yaw)
        s.low.location.z = -.21 * o * .75; s.tongue.location.z = ZM - .13 - .13 * o
        s.up.location.z = .02 * o
        for q in s.brows: q.location = (0, -.01 * g('brow'), .055 * g('brow'))
    def curves(s, name, P3, rad, m, par=None):
        n, k = P3.shape[:2]; cu = bpy.data.hair_curves.new(name); cu.add_curves([k] * n)
        cu.attributes['position'].data.foreach_set('vector', P3.astype(np.float32).ravel())
        ra = cu.attributes.get('radius') or cu.attributes.new('radius', 'FLOAT', 'POINT'); ra.data.foreach_set('value', np.broadcast_to(rad, (n, k)).astype(np.float32).ravel())
        cu.materials.append(m); o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o); o.parent = par or s.root; return o
    def surf(s, D):
        """Head surface point for direction array D (no facial detail needed above the ears)."""
        D = D / np.linalg.norm(D, axis=-1, keepdims=True); PH = np.arcsin(np.clip(D[..., 2], -1, 1)); TH = np.arctan2(D[..., 0], -D[..., 1])
        return np.stack(s.base(TH, PH), -1)
    def brow(s, sg):
        rng = np.random.default_rng(5); n = 520; u = rng.random(n); v = rng.random(n) - .5; th = s.P['brow']
        x = EX + (u - .47) * .46; z = ZE + .315 + .055 * np.sin(np.clip(u, 0, 1) * 2.5) - .055 * u + v * th * (1 - .75 * u**2) * (.55 + .45 * sm(0, .15, u))
        k = 6; q = np.linspace(0, 1, k)[None]; L = .085 * (.7 + .5 * rng.random(n))[:, None]
        X = x[:, None] + q * L * .95; Z = z[:, None] + q * L * (.42 - .85 * u[:, None]) - v[:, None] * q * .03
        PHb = np.arcsin(np.clip(Z, -1, 1)); s1 = np.clip(X / (s.width(Z) * np.cos(PHb)), -1, 1); Y = s.base(np.arcsin(s1), PHb)[1] - .012 - .018 * np.sin(q * math.pi)
        return s.curves('brow', np.stack([sg * X, Y, Z], -1), .0075 * (1 - .75 * q), s.P['hair_mat'])
    def ear(s, sg):
        r, a = np.meshgrid(np.linspace(0, 1, 26), np.linspace(0, 2*math.pi, 65)[:-1], indexing='ij')
        w = .125 * (1 + .18 * np.sin(a)) ; X = r * np.cos(a) * w; Z = r * np.sin(a) * .20
        h = .075 * np.exp(-((r - .82) / .13)**2) * (1 - .6 * np.exp(-((a - math.pi) / .5)**2)) + .035 * np.exp(-((r - .45) / .12)**2) * sm(-.4, .6, np.cos(a - .9)) - .02 * np.exp(-(r / .3)**2)
        front = np.stack([h + .03 * (1 - r**6), X, Z], -1)   # x = outwards, y = backwards
        back = np.stack([-.05 * (1 - r**2), X * .96, Z * .96], -1)
        V = np.concatenate([front.reshape(-1, 3), back[::-1].reshape(-1, 3)]); F = grid_faces(52, 64)
        V[:, 0] *= sg; F = F if sg < 0 else F[:, ::-1]
        o = new_mesh('ear', V, F[:, ::-1], s.P['skin_mat'], s.root); o.location = (sg * .775, .06, -.10); o.rotation_euler = (.12, 0, sg * -.38)
        if s.P.get('earring'):
            e = new_mesh('ring', *torus(.055, .011), mat('gold', '#e9b44c', .2, 1), s.root); e.location = (sg * .825, .04, -.36); e.rotation_euler = (0, math.pi/2, .3)
    def hair(s):
        rng = np.random.default_rng(3); P = s.P; N = P['strands']
        D = rng.normal(size=(N * 5, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True); th = np.arctan2(D[:, 0], -D[:, 1])
        D = D[D[:, 2] > s.hairline(th) + .02 * rng.normal(size=len(D))][:N]; n = len(D); k = 14; q = np.linspace(0, 1, k)[None, :, None]
        th = np.arctan2(D[:, 0], -D[:, 1])
        if P['style'] == 'bun':
            B = np.array([0, .66, .75]); side = np.sign(D[:, :1]) * np.exp(-(D[:, :1] / .5)**2)
            part = np.stack([np.sign(D[:, 0] - .12) * .55 * np.exp(-((D[:, 0] - .12) / .35)**2) * np.clip(-D[:, 1] + .2, 0, 1), np.zeros(n), np.zeros(n)], -1)[:, None]
            E = B + rng.normal(size=(n, 3)) * .10
            W = D[:, None] * (1 - q) + E[:, None] * q + part * np.sin(q * math.pi) + np.array([0, 0, .0])
            lay = rng.random((n, 1, 1)); clump = .012 * np.sin(th[:, None, None] * 38 + q * 2)
            C = s.surf(W); NN = W / np.linalg.norm(W, axis=-1, keepdims=True)
            C = C + NN * (.012 + (.055 * lay + .05 + clump) * np.sin(np.clip(q * 1.15 + .12, 0, 1) * math.pi * .62))
            s.curves('hair', C, .0068 * (1 - .3 * q[..., 0]), P['hair_mat'])
            # bun: wound strands on a flattened ball
            c = s.surf(B[None])[0] + np.array([0, .13, .21]); m = 7000; kk = 26; u = np.linspace(0, 1, kk)[None]
            ax = rng.normal(size=(m, 3)) * np.array([.35, .5, .35]) + np.array([0, .55, .75]); ax /= np.linalg.norm(ax, axis=1, keepdims=True)
            e1 = np.cross(ax, [1, 0, 0]); e1 /= np.linalg.norm(e1, axis=1, keepdims=True); e2 = np.cross(ax, e1)
            lat = (rng.random((m, 1)) * 2 - 1) * 1.2; a = rng.random((m, 1)) * 6.28 + u * 3.4; la = lat + .35 * np.sin(u * 3)
            r = .30 * (1 + .035 * np.sin(la * 13) + .03 * rng.random((m, 1)))
            pt = c + r[..., None] * ((np.cos(la) * np.cos(a))[..., None] * e1[:, None] + (np.cos(la) * np.sin(a))[..., None] * e2[:, None] + (np.sin(la) * .85)[..., None] * ax[:, None])
            s.curves('bun', pt, .0068, P['hair_mat'])
            o = new_mesh('buncore', *ball(.285), mat('bc', P['hair_hex'], .6), s.root); o.location = c
            # loose locks framing the face
            m = 150; sg = np.where(np.arange(m) % 2, 1, -1); u = np.linspace(0, 1, 20)[None]; j = rng.normal(size=(m, 2)) * .018
            z = .52 - u * .86 + j[:, :1] * 2; xx = (.66 + .13 * np.sin(np.clip(u * 1.25, 0, 1) * math.pi) + .02 * np.sin(u * 4)) + j[:, 1:] 
            yy = -.50 + .10 * u + .03 * np.sin(u * 6) + j[:, :1]
            s.curves('locks', np.stack([sg[:, None] * xx, yy, z], -1), .0062 * (1 - .8 * u**2), P['hair_mat'])
        elif P['style'] in ('long', 'bob'):
            # combed from a side parting, round the head to ear level, then falling freely
            long = P['style'] == 'long'; k = 22; q = np.linspace(0, 1, k)[None]; sg = np.sign(D[:, 0] - .16 * (D[:, 1] < .2)); sg[sg == 0] = 1
            ph0 = np.arcsin(np.clip(D[:, 2], -1, 1)); aim = np.maximum(np.abs(th), 1.42 + .34 * rng.random(n)); aim = np.where(np.abs(th) > 2.7, np.abs(th), aim)
            lay = rng.random((n, 1)); a = sm(0, .46, q); f = np.clip((q - .40) / .60, 0, 1)
            t0 = np.where(np.sign(th) == sg, np.abs(th), -np.abs(th)); az = t0[:, None] * (1 - a) + aim[:, None] * a; pp = ph0[:, None] * (1 - a) + (-.12) * a
            Dq = np.stack([np.cos(pp) * np.sin(az), -np.cos(pp) * np.cos(az), np.sin(pp)], -1); C = s.surf(Dq); N3 = C / np.linalg.norm(C, axis=-1, keepdims=True)
            C = C + N3 * ((.035 + .10 * lay) * sm(-.05, .22, q))[..., None]
            back = sm(1.5, 2.6, aim)[:, None]; end = (-1.42 - .55 * back + .10 * rng.normal(size=(n, 1))) if long else (-.74 - .06 * back + .035 * rng.normal(size=(n, 1)))
            cl = np.floor(aim[:, None] * 11 + lay * 2); wv = (.045 if long else .02) * np.sin(f * (7 if long else 4) + cl * 1.7) * f
            C[..., 2] = C[..., 2] * (1 - f) + end * f
            rad = 1 + (.03 * np.sin(f * math.pi) - (.10 if long else .16) * f**2) * 1.0; C[..., 0] = C[..., 0] * rad + wv; C[..., 1] = C[..., 1] * rad + wv * .6 + .10 * f * (1 - back)
            C[..., 0] *= sg[:, None]; s.curves('hair', C, .0072 * (1 - .45 * q**3), P['hair_mat'])
        elif P['style'] == 'curly':
            D = D[:min(n, 7500)]; n = len(D); th = th[:n]; k = 30; q = np.linspace(0, 1, k)[None]; R0 = s.surf(D); N3 = D / np.linalg.norm(D, axis=1, keepdims=True)
            up = np.array([.0, .15, .12]); L = (.36 + .16 * rng.random(n)) * (.75 + .35 * sm(-.3, .8, D[:, 2])); e1 = np.cross(N3, [.3, .2, .9]); e1 /= np.linalg.norm(e1, axis=1, keepdims=True); e2 = np.cross(N3, e1)
            cl = np.floor(th * 6) + 13 * np.floor(D[:, 2] * 6); p0 = (np.sin(cl * 12.9898) * 43758.5) % 6.28; ph = p0[:, None] + rng.random((n, 1)) * .9 + q * 6.28 * 3.2; r = .050 * sm(0, .2, q)
            C = R0[:, None] + (N3 + up)[:, None] * (L[:, None] * q)[..., None] + (np.cos(ph) * r)[..., None] * e1[:, None] + (np.sin(ph) * r)[..., None] * e2[:, None]
            C[..., 2] -= .10 * q**2; s.curves('hair', C, .0085 * (1 - .4 * q), P['hair_mat'])
        else:
            top = sm(.30, .75, D[:, 2]); fr = sm(-.1, .9, -D[:, 1]); L = .15 + .50 * top + .1 * fr * top
            L = (L * (.8 + .35 * rng.random(n)))[:, None, None]
            comb = np.stack([-.75 * np.ones(n), .35 - .1 * fr, -.35 + .75 * top], -1)
            sidec = np.stack([D[:, 0] * .15, .35 * np.ones(n), -.95 * np.ones(n)], -1); comb = comb * top[:, None] + sidec * (1 - top[:, None])
            cl = np.floor(th * 9 + D[:, 2] * 7); r1 = np.sin(cl * 12.9898) * .5; r2 = np.sin(cl * 78.233) * .5
            comb += np.stack([r1 * .30, r2 * .30, r2 * .12], -1)
            W = D[:, None] + comb[:, None] * L * q * (1 - .15 * q)
            C = s.surf(W); NN = W / np.linalg.norm(W, axis=-1, keepdims=True)
            lift = (.02 + .13 * top + .20 * top * fr)[:, None, None] * (.55 + .5 * rng.random((n, 1, 1)))
            C = C + NN * (.01 + lift * np.sin(np.clip(q, 0, 1) * math.pi * .52))
            s.curves('hair', C, .0066 * (1 - .75 * q[..., 0]**2), P['hair_mat'])

def torus(R, r, n=48, m=12, rib=0):
    a, b = np.meshgrid(np.linspace(0, 2*math.pi, n+1)[:-1], np.linspace(0, 2*math.pi, m+1)[:-1], indexing='ij')
    V = np.stack([(R + r*np.cos(b))*np.cos(a), (R + r*np.cos(b))*np.sin(a), r*np.sin(b)], -1).reshape(-1, 3)
    F = [(i*m+j, ((i+1)%n)*m+j, ((i+1)%n)*m+(j+1)%m, i*m+(j+1)%m) for i in range(n) for j in range(m)]; return V, F
def ball(r, n=24):
    u, v = np.meshgrid(np.linspace(0, 2*math.pi, 2*n+1)[:-1], np.linspace(0, math.pi, n))
    return (r*np.stack([np.sin(v)*np.cos(u), np.sin(v)*np.sin(u), np.cos(v)], -1)).reshape(-1, 3), grid_faces(n, 2*n)[:, ::-1]

# ---------- tubes (sleeves, neck, legs) ----------
def frames(path, ref):
    T = np.gradient(path, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    A = ref - (T @ ref)[:, None] * T; A /= np.linalg.norm(A, axis=1, keepdims=True); return T, A, np.cross(T, A)
def tube(path, rad, ref, nc=72, disp=None, flat=1):
    T, A, B = frames(path, np.asarray(ref, float)); a = np.linspace(0, 2*math.pi, nc+1)[:-1][None]
    r = np.broadcast_to(np.asarray(rad)[:, None], (len(path), nc)); r = r + (disp(a) if disp is not None else 0)
    return (path[:, None] + r[..., None] * (np.cos(a)[..., None] * A[:, None] + flat * np.sin(a)[..., None] * B[:, None])).reshape(-1, 3)

# ---------- hands ----------
def build_hand(name, pose, m, left=False, sc=1.0):
    """fingers +x, thumb +y, back of hand +z (right hand)."""
    V, F, off = [], [], 0
    def add(pts, rads):
        nonlocal off
        pts = np.asarray(pts, float); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]); u = np.linspace(0, d[-1], 26)
        p = np.stack([np.interp(u, d, pts[:, i]) for i in range(3)], -1)
        for _ in range(3): p[1:-1] = (p[:-2] + 2*p[1:-1] + p[2:]) / 4
        r = np.interp(u, d, rads); T = np.gradient(p, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
        cap = np.linspace(0, math.pi/2, 7)[:-1]
        P0 = p[0] - T[0]*r[0]*np.cos(cap)[:, None]; P1 = p[-1] + T[-1]*r[-1]*np.sin(cap[1:])[:, None]
        path = np.concatenate([P0, p, P1]); R = np.concatenate([r[0]*np.sin(cap) + 1e-5, r, r[-1]*np.cos(cap[1:])])
        ref = np.array([0, 1, .01]) if abs(T[len(T)//2] @ np.array([0, 1, 0])) < .8 else np.array([0, 0, 1.])
        TT = np.concatenate([np.repeat(T[:1], 6, 0), T, np.repeat(T[-1:], 5, 0)]); A = ref - (TT @ ref)[:, None]*TT; A /= np.linalg.norm(A, axis=1, keepdims=True); B = np.cross(TT, A)
        a = np.linspace(0, 2*math.pi, 21)[:-1]; v = (path[:, None] + R[:, None, None]*(np.cos(a)[None, :, None]*A[:, None] + np.sin(a)[None, :, None]*B[:, None])).reshape(-1, 3)
        f = grid_faces(len(path), 20); n = len(v); f = [tuple(x) for x in f + off] + [tuple(off + np.arange(20))[::-1], tuple(off + n - 20 + np.arange(20))]
        V.append(v); F.extend(f); off += n
    curl = pose['curl']; spread = pose.get('spread', .08)
    for i, (y, ln) in enumerate(((.027, .068), (.009, .076), (-.009, .070), (-.026, .055))):
        add([(-.004, y*.55, 0), (.045, y*.9, .002), (.082, y, 0)], [.0165, .0155, .0125])         # metacarpals = palm
        p = np.array([.080, y, 0.]); ang = 0; az = spread * (1.5 - i) ; pts = [p]; c = curl[i]
        for seg, w in ((.46, 1.0), (.30, 1.15), (.24, .8)):
            ang += c * w; p = p + ln * seg * np.array([math.cos(ang)*math.cos(az), math.cos(ang)*math.sin(az), -math.sin(ang)]); pts.append(p)
        add(pts, [.0112, .0104, .0096, .0082])
    add([(.012, .012, -.008), (.050, -.018, -.007)], [.017, .015])
    add([(-.030, 0, 0), (.0, 0, 0)], [.0205, .021])
    add([(.004, .014, -.006), *pose['thumb']], [.0175, .0150, .0120, .0098])
    v = np.concatenate(V) * sc
    if left: v[:, 1] *= -1
    ob = new_mesh(name, v, F, m)
    r = ob.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = .0021; r.use_smooth_shade = True
    sm_ = ob.modifiers.new('s', 'SMOOTH'); sm_.factor = .5; sm_.iterations = 9
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); ob.modifiers.clear(); ob.data = me
    return ob
HANDS = {
 'relax': dict(curl=(.35, .42, .48, .55), thumb=[(.030, .036, -.012), (.056, .044, -.020), (.076, .042, -.026)], spread=.05),
 'open':  dict(curl=(.05, .02, .05, .10), thumb=[(.028, .042, -.006), (.050, .064, -.008), (.068, .080, -.008)], spread=.15),
 'chest': dict(curl=(.10, .10, .12, .16), thumb=[(.030, .040, -.004), (.054, .052, -.004), (.074, .058, -.006)], spread=.07),
 'shake': dict(curl=(.42, .50, .56, .62), thumb=[(.030, .036, -.010), (.054, .040, -.026), (.074, .034, -.038)], spread=.03),
}

# ---------- body ----------
class Person:
    def __init__(s, P):
        s.P = P; n = P['name']; s.root = empty(n); s.k = P['k']
        r = np.array(P['torso']); zz = np.linspace(r[0, 0], r[-1, 0], 110); cols = [np.interp(zz, r[::-1, 0], r[::-1, i]) for i in range(1, 4)]
        for _ in range(14): cols = [np.concatenate([c[:1], (c[:-2] + 2*c[1:-1] + c[2:])/4, c[-1:]]) for c in cols]
        s.tz, s.tc = zz, cols; a = np.linspace(0, 2*math.pi, 161)[:-1]; ca, sa = np.cos(a), np.sin(a); e = 2/2.35
        X = cols[0][:, None]*np.sign(ca)*np.abs(ca)**e; Y = cols[1][:, None]*np.sign(sa)*np.abs(sa)**e + cols[2][:, None]; Z = np.repeat(zz[:, None], 160, 1)
        env = sm(-.12, -.25, Z); rng = np.random.default_rng(P['seed'])
        w = 0
        for i in range(7):                                   # soft cloth folds, stronger towards the waist
            k1, k2, ph = rng.uniform(2, 6), rng.uniform(14, 34)*rng.choice([-1, 1]), rng.uniform(0, 6); q = np.sin(a[None]*k1.__round__() + Z*k2 + ph + .8*np.sin(Z*17 + ph)); w = w + np.maximum(q, 0)**3 * .5
        nrm = np.stack([ca[None]*np.ones_like(Z), sa[None]*np.ones_like(Z)], -1); X = X + nrm[..., 0]*w*env*.0042; Y = Y + nrm[..., 1]*w*env*.0042
        hem = sm(zz[-1] + .05, zz[-1] + .045, Z); rib = hem*(-.006 + .0016*np.cos(a[None]*80)); X += nrm[..., 0]*rib; Y += nrm[..., 1]*rib
        s.torso = new_mesh(n + '_torso', np.stack([X, Y, Z], -1).reshape(-1, 3), grid_faces(110, 160)[:, ::-1], P['knit'], s.root); grid_uv(s.torso, 110, 160, 1, 1)
        # neck + ribbed collar
        nr = P['neck']; path = np.stack([np.zeros(30), np.linspace(.004, -.012, 30), np.linspace(-.06, .16, 30)], -1); rad = nr*(1 + .35*np.exp(-((np.linspace(-.06, .16, 30) + .05)/.035)**2))
        ne = new_mesh(n + '_neck', tube(path, rad, (1, 0, 0)), grid_faces(30, 72), P['skin_mat'], s.root)
        V, F = torus(nr*1.17, .0105, 200, 14); a2 = np.arctan2(V[:, 1], V[:, 0]); rr = np.hypot(V[:, 0], V[:, 1]); V[:, :2] *= (1 + .02*np.cos(a2*70))[:, None]
        V[:, 2] = V[:, 2]*1.35 + P.get('collar', .0) + .020*np.sin(a2) + .004; V[:, 1] *= 1.04
        new_mesh(n + '_collar', V, F, P['rib'], s.root)
        # trousers
        for sg in (-1, 1):
            path = np.stack([np.linspace(sg*.062, sg*.095, 40), np.zeros(40), np.linspace(zz[-1] + .10, -1.33, 40)], -1); new_mesh(n + '_leg', tube(path, np.interp(np.linspace(0, 1, 40), [0, .15, .5, 1], [.066, .086, .072, .062]), (1, 0, 0)), grid_faces(40, 72), P['trouser'], s.root)
        if P.get('apron'):
            am = mat(n + '_apron', P['apron'], .8); zr = np.linspace(-.15, zz.min() + .002, 60); u = np.linspace(-1, 1, 61); c0, c1, c2 = (np.interp(zr, zz[::-1] if zz[0] > zz[-1] else zz, c[::-1] if zz[0] > zz[-1] else c) for c in cols)
            half = (.62 + .55 * sm(-.27, -.36, zr))[:, None]; ang = -math.pi/2 + u[None] * half; q = lambda v: np.sign(v) * np.abs(v)**e; o = .011
            V = np.stack([(c0[:, None] + o) * q(np.cos(ang)), (c1[:, None] + o) * q(np.sin(ang)) + c2[:, None], np.repeat(zr[:, None], 61, 1)], -1); ap = new_mesh(n + '_apron', V.reshape(-1, 3), grid_faces(60, 61, False), am, s.root)
            m_ = ap.modifiers.new('s', 'SOLIDIFY'); m_.thickness = .004
            for sg in (-1, 1):
                zs = np.linspace(-.17, -.022, 26); x = sg * np.interp(zs, [-.17, -.022], [abs(V[0, 0, 0]) * .93, nr * 1.55]); a0, a1, a2 = (np.interp(zs, zz[::-1] if zz[0] > zz[-1] else zz, c[::-1] if zz[0] > zz[-1] else c) for c in cols)
                y = a2 - (a1 + .007) * (1 - np.clip(np.abs(x) / a0, 0, .97)**2.35)**(1/2.35); path = np.stack([x, y, zs], -1); T = np.gradient(path, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); side = np.cross(T, [0, -1, 0]); side /= np.linalg.norm(side, axis=1, keepdims=True)
                st = new_mesh(n + '_strap', np.stack([path - side*.011, path + side*.011], 1).reshape(-1, 3), grid_faces(26, 2, False), am, s.root); mo = st.modifiers.new('s', 'SOLIDIFY'); mo.thickness = .005; mo.offset = 0
        s.head = Head(P, s.root); s.arms = {}; s.hands = {}
        for sd in ('R', 'L'):
            o = new_mesh(n + '_arm' + sd, np.zeros((90*72, 3)), grid_faces(90, 72), P['knit_s'], None); grid_uv(o, 90, 72); s.arms[sd] = o
            for h in P['hands'][sd]: q = build_hand(f'{n}_{sd}_{h}', HANDS[h], P['skin_mat'], sd == 'L', P['handk']); s.hands[sd, h] = q
    def world(s, v): return s.root.matrix_world @ Vector(v)
    def arm(s, sd, target, axes, hand, pole):
        """target: wrist in world; axes: (finger dir, thumb dir) world; pole: elbow direction (world)."""
        sg = -1 if sd == 'R' else 1; sh = np.array(s.world((sg*s.P['shoulder'][0], .004, s.P['shoulder'][1]))); w = np.array(target, float); U, Lw = s.P['arm']
        fx = np.array(axes[0], float); fx /= np.linalg.norm(fx); ty = np.array(axes[1], float); ty -= (ty @ fx)*fx; ty /= np.linalg.norm(ty)
        d = w - sh; D = np.linalg.norm(d); dm = min(D, (U + Lw)*.995); d /= D; w = sh + d*dm
        a = (U*U - Lw*Lw + dm*dm)/(2*dm); h = math.sqrt(max(U*U - a*a, 0)); p = np.array(pole, float); p -= (p @ d)*d; p /= np.linalg.norm(p); el = sh + d*a + p*h
        bx = (w - el)/np.linalg.norm(w - el); wr = w + (fx*.6 + bx*.4)*.004
        inw = np.array(s.world((0, .0, s.P['shoulder'][1] - .01))) - sh
        pts = np.array([sh + inw*.45, sh, sh*.5 + el*.5, el, el*.5 + w*.5, w - bx*.02, wr]); dist = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]); u = np.linspace(0, dist[-1], 90)
        path = np.stack([np.interp(u, dist, pts[:, i]) for i in range(3)], -1)
        for _ in range(36): path[1:-1] = (path[:-2] + 2*path[1:-1] + path[2:])/4
        r = s.P['sleeve']; rad = np.interp(u, dist, [r[0]*.62, r[0], r[1]*1.04, r[1], r[2]*1.12, r[2], r[2]*.94]); 
        for _ in range(6): rad[1:-1] = (rad[:-2] + 2*rad[1:-1] + rad[2:])/4
        bend = h/U; ue = u - dist[3]; Tm = p
        def disp(a_):
            wr_ = np.exp(-(ue/.055)**2)[:, None]*.0055*bend*np.sin(ue[:, None]*260 + 1.2*np.sin(a_*2))*(1 - .5*np.cos(a_))
            soft = .0022*np.sin(ue[:, None]*70 + 2*np.sin(a_ + 1) + s.P['seed']); cuff = sm(dist[-1] - .034, dist[-1] - .031, u)[:, None]; return (wr_ + soft)*(1 - cuff) + cuff*(.0035 + .0012*np.cos(a_*36))
        set_verts(s.arms[sd], tube(path, rad, p, 72, disp))
        for (q, nme), o in s.hands.items():
            if q != sd: continue
            o.hide_render = nme != hand
            if nme == hand: M = Matrix((fx, ty, np.cross(fx, ty))).transposed().to_4x4(); M.translation = Vector(w + fx*.022); o.matrix_world = M
    def place(s, loc, yaw, lean=0, bob=0, roll=0):
        s.root.matrix_world = Matrix.Translation((loc[0], loc[1], loc[2] + bob)) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Translation((0, 0, -.55)) @ Matrix.Rotation(lean, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y') @ Matrix.Translation((0, 0, .55))
    def pose_head(s, yaw=0, pitch=0, roll=0):
        s.head.root.matrix_local = Matrix.Translation((0, 0, .07)) @ (Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(pitch, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y')) @ Matrix.Translation((0, -.022, .115)) @ Matrix.Scale(HS*s.k, 4)

def glasses(head, color):
    m = mat('frame', color, .25, 0, coat=.6); g = nodes('lens'); 
    ys = head.ysurf(EX, ZE) - .165
    for sg in (-1, 1):
        a, b = np.meshgrid(np.linspace(0, 2*math.pi, 81)[:-1], np.linspace(0, 2*math.pi, 11)[:-1], indexing='ij'); e = 2/2.7
        rx, rz = .262, .225; ca, sa = np.cos(a), np.sin(a); X = rx*np.sign(ca)*np.abs(ca)**e; Z = rz*np.sign(sa)*np.abs(sa)**e; r = .0145
        V = np.stack([X + r*np.cos(b)*ca, r*1.3*np.sin(b), Z + r*np.cos(b)*sa], -1).reshape(-1, 3)
        F = [(i*10+j, ((i+1)%80)*10+j, ((i+1)%80)*10+(j+1)%10, i*10+(j+1)%10) for i in range(80) for j in range(10)]
        o = new_mesh('rim', V, F, m, head.root); o.location = (sg*(EX + .005), ys, ZE + .0); o.rotation_euler = (0, 0, sg*.16)
        p = np.array([[sg*.592, ys + .04, ZE + .10], [sg*.70, ys + .10, ZE + .10], [sg*.83, ys + .45, ZE + .09], [sg*.84, .02, ZE + .06], [sg*.82, .14, ZE - .06]])
        t = np.linspace(0, 4, 40); path = np.stack([np.interp(t, range(5), p[:, i]) for i in range(3)], -1)
        for _ in range(8): path[1:-1] = (path[:-2] + 2*path[1:-1] + path[2:])/4
        new_mesh('temple', tube(path, np.full(40, .014), (0, 0, 1), 12), grid_faces(40, 12), m, head.root)
    t = np.linspace(-1, 1, 20); new_mesh('bridge', tube(np.stack([t*.085, ys - .045 + .02*t*t, ZE + .055 + .03*(1 - t*t)], -1), np.full(20, .013), (0, 0, 1), 12), grid_faces(20, 12), m, head.root)
