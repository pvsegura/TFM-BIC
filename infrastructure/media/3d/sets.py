"""Backdrops of the 3D lesson clips. They are out of focus, so shapes and colour matter more than detail.
Cameras see roughly x -3.5..3.5, z .4..2.7 of whatever stands at y 2..3 (street, park, platform: further away)."""
from people import *
S = bpy.context.scene
_m = {}
def M(c, rough=.6, emit=0, metal=0, coat=0):
    k = (c, rough, emit, metal, coat)
    if k not in _m: _m[k] = mat('m%d' % len(_m), c, rough, metal, emit, coat)
    return _m[k]
def box(c, s, m, bev=.01, rot=0):
    x, y, z = (v / 2 for v in s); V = [(a*x, b*y, d*z) for a in (-1, 1) for b in (-1, 1) for d in (-1, 1)]
    o = new_mesh('box', V, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], M(m) if isinstance(m, str) else m, smooth=False); o.location = c; o.rotation_euler = (0, 0, rot)
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = min(bev, min(s) * .45); b.segments = 2
    return o
def lathe(c, prof, m, n=40):
    p = np.array(prof, float); a = np.linspace(0, 2*math.pi, n+1)[:-1]
    V = np.stack([p[:, :1]*np.cos(a), p[:, :1]*np.sin(a), np.repeat(p[:, 1:], n, 1)], -1).reshape(-1, 3); o = new_mesh('lathe', V, grid_faces(len(p), n)[:, ::-1], M(m) if isinstance(m, str) else m); o.location = c; return o
def cyl(c, r, h, m): return lathe(c, [(0, 0), (r, 0), (r, h), (0, h)], m)
def sph(c, r, m, sc=(1, 1, 1)): o = new_mesh('sph', *ball(r, 14), M(m) if isinstance(m, str) else m); o.location = c; o.scale = sc; return o
def wood(a='#a8683a', b='#d39a5f', sc=(1, 9, 9)):
    k = (a, b, sc)
    if k in _m: return _m[k]
    m, nt, bs = nodes('wood%d' % len(_m)); N = nt.nodes.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc
    n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 2.2; n.inputs['Detail'].default_value = 6; nt.links.new(tc.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], n.inputs['Vector'])
    nt.links.new(mixc(nt, n.outputs[0], lin(a), lin(b)), bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .35; bs.inputs['Coat Weight'].default_value = .2; _m[k] = m; return m
def lamp(kind, loc, target, power, col, size=1., sy=None):
    d = bpy.data.lights.new('l', kind); d.energy = power; d.color = lin(col)[:3]
    if kind == 'AREA':
        d.size = size
        if sy: d.shape = 'RECTANGLE'; d.size_y = sy
    elif kind == 'POINT': d.shadow_soft_size = size
    else: d.angle = size
    o = bpy.data.objects.new('l', d); S.collection.objects.link(o); o.location = loc
    if target is not None: o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
CREAM, LAV, DK, GOLD = '#fbf1e6', '#6b4aa8', '#2b2140', '#d9a24a'
COLS = ['#7c4dda', '#f1a63a', '#e2566c', '#fbf1e6', '#4aa39a', '#5b86d6']

# ---------- shared pieces ----------
def facades(y, ev, x0=-9, x1=9, h0=3.6, seed=0, shops=False):
    x = x0; i = seed; e = .9 if not ev else .10
    while x < x1:
        w = 1.6 + .5*math.sin(i*2.1); h = h0*(1 + .22*math.sin(i*1.7 + 1)); box((x + w/2, y, h/2 - .3), (w*.98, .6, h), M(('#f3c98b', '#e99a7c', '#f7e3bd', '#d98d8d', '#b9c7e6')[i % 5], .9, e), 0)
        for a in range(3):
            for b in range(int(h/.95)):
                lit = ev and (a*3 + b*5 + i*7) % 5 < 3; X = x + w*(a + .5)/3; Z = .4 + b*.95
                if shops and b == 0: continue
                box((X, y - .32, Z), (w*.15, .05, .55), M('#ffcf7a', .5, 2.2) if lit else M('#6f7fae' if not ev else '#2a2c55', .3, .5 if not ev else .15), 0); box((X, y - .38, Z - .3), (w*.2, .14, .05), DK, 0)
        if shops:
            c = COLS[i % 3]; box((x + w/2, y - .33, .55), (w*.8, .06, 1.1), M('#ffe3a8' if ev else '#8fb3d6', .3, 1.6 if ev else .5), .01); o = box((x + w/2, y - .62, 1.32), (w*.88, .62, .05), c, .01); o.rotation_euler = (.38, 0, 0)
            for q in range(4): p = box((x + w*(.17 + q*.22), y - .625, 1.325), (w*.10, .63, .052), CREAM, .005); p.rotation_euler = (.38, 0, 0)
        x += w; i += 1
def sky(y, ev, w=16): new_mesh('sky', [(-w, y, -2), (w, y, -2), (w, y, 12), (-w, y, 12)], [(0, 1, 2, 3)], M('#a9d8ff', 1, 2.2) if not ev else M('#2f2c66', 1, .9), smooth=False)
def tree(x, y, z, r, ev, seed=1, trunk=True):
    rg = np.random.default_rng(seed); ms = [M(c, .9, .35 if not ev else .04) for c in ('#4f8f3c', '#6cae4f', '#8cc665', '#5fa046')]
    for a, b, c in rg.normal(size=(40, 3))*r*.46: sph((x + a, y + b*.6, z + c), r*.36, ms[int(rg.integers(4))])
    if trunk: cyl((x, y, 0), r*.09, z, '#6b4630')
def plant(c, k, n, seed, pot='#c0603c'):
    rng = np.random.default_rng(seed); lathe(c, [(0, 0), (.11*k, 0), (.15*k, .24*k), (.165*k, .24*k), (.165*k, .28*k), (.14*k, .28*k), (.13*k, .25*k), (0, .25*k)], M(pot, .7))
    for i in range(n):
        a = i*2.4; L = k*rng.uniform(.45, .85); up = rng.uniform(.5, 1.25); t = np.linspace(0, 1, 16); r = L*t*math.cos(up); z = L*t*math.sin(up) - .55*L*t**2.4*math.cos(up); w = .062*k*np.sin(np.clip(t*.96 + .04, 0, 1)*math.pi)**.8
        d = np.array([math.cos(a), math.sin(a), 0]); sd = np.array([-d[1], d[0], 0]); mid = r[:, None]*d + z[:, None]*np.array([0, 0, 1]) + np.array([c[0], c[1], c[2] + .25*k])
        new_mesh('lf', np.stack([mid - w[:, None]*sd, mid - np.array([0, 0, 1])*w[:, None]*.35, mid + w[:, None]*sd], 1).reshape(-1, 3), grid_faces(16, 3, False), M('#3f8f4d' if i % 3 else '#6bb35a', .45))
def room(ev, wall='#e9b3a6', trim=LAV, floor=('#7a4a2c', '#b77b4c'), ceil=LAV, wx=(-2.7, -.35), wz=(.95, 2.55), wains=True, bars=1, out='street'):
    """Back wall at y 2.9 with a window onto a sunny (or evening) street."""
    y = 2.9; box((0, 1, -.05), (12, 9, .1), wood(*floor, (1, 7, 1)), 0); box((0, 1, 3.05), (12, 9, .1), ceil, 0); w = M(wall, .9)
    if wx:
        a, b = wx; m, W = (a + b)/2, b - a; box(((-6 + a)/2, y, 1.5), (a + 6, .2, 3), w, 0); box(((6 + b)/2, y, 1.5), (6 - b, .2, 3), w, 0); box((m, y, wz[0]/2), (W, .2, wz[0]), w, 0); box((m, y, (3 + wz[1])/2), (W, .2, 3 - wz[1]), w, 0)
        H = wz[1] - wz[0]; box((m, y - .16, wz[0] - .01), (W + .25, .3, .06), CREAM if not wains else wood())
        for i in range(bars + 2): box((a + W*i/(bars + 1), y - .06, wz[0] + H/2), (.07, .16, H), CREAM)
        for z in (wz[0] + .02, wz[1] - .4, wz[1]): box((m, y - .06, z), (W + .05, .14, .07), CREAM)
        sky(14, ev); facades(9, ev)
        for i, (tx, tz, r) in enumerate(((a - 2.4, 1.5, .7), (m - .6, 1.6, .55), (b - .3, 1.9, .5))): tree(tx, 7, tz, r, ev, i + 1)
    else: box((0, y, 1.5), (12, .2, 3), w, 0)
    if wains:
        for a, b in (((-6, wx[0]), (wx[1], 6)) if wx else ((-6, 6),)): box(((a + b)/2, y - .12, .55), (b - a, .06, 1.1), trim, .01); box(((a + b)/2, y - .14, 1.12), (b - a, .1, .05), wood())
def pendant(px, py, ev, shade='#5a3a98', z=2.12):
    lathe((px, py, z), [(.025, .23), (.035, .20), (.06, .17), (.19, .03), (.20, 0), (.19, .0), (.05, .15), (.0, .16)], M(shade, .35, 0, 0, .4)); sph((px, py, z + .05), .045, M('#ffd79a', .5, 14)); cyl((px, py, z + .23), .006, 1, DK); lamp('POINT', (px, py, z - .07), None, 16 if ev else 9, '#ffc074', .06)
def frame(x, z, w, h, c, y=2.77): box((x, y, z), (w, .04, h), CREAM, .01); box((x, y - .025, z), (w - .1, .02, h - .1), M(c, .8), 0); sph((x, y - .04, z + h*.1), min(w, h)*.22, CREAM, (1, .05, 1))
def books(x0, x1, y, z, seed, h=.24):
    rg = np.random.default_rng(seed); x = x0
    while x < x1 - .03: w = rg.uniform(.025, .055); H = h*rg.uniform(.7, 1); box((x + w/2, y, z + H/2), (w*.92, .16, H), COLS[int(rg.integers(6))], .004); x += w
def shelf(x, z, w, y=2.70, d=.24): box((x, y, z), (w, d, .04), wood(), .008)
def jars(x0, x1, y, z, seed):
    for i in range(int((x1 - x0)/.19)):
        m = M(COLS[(i*3 + seed) % 5], .25, 0, 0, .5); X = x0 + .09 + i*.19
        if (i + seed) % 3: lathe((X, y, z), [(0, 0), (.045, 0), (.05, .02), (.05, .13), (.042, .15), (.044, .17), (0, .17)], m, 24)
        else: lathe((X, y, z), [(0, 0), (.036, 0), (.04, .02), (.04, .16), (.014, .21), (.014, .27), (0, .27)], m, 24)
def table(tx, ty, chair='#e8a52f'):
    lathe((tx, ty, 0), [(0, 0), (.24, 0), (.24, .02), (.03, .05), (.03, .70), (.40, .72), (.40, .76), (0, .76)], wood()); lathe((tx + .1, ty - .1, .76), [(0, 0), (.03, 0), (.045, .06), (.04, .06), (.026, .01), (0, .01)], CREAM)
    for sx in (-1, 1): box((tx + sx*.62, ty, .46), (.40, .42, .07), chair, .03); box((tx + sx*.82, ty, .78), (.06, .42, .52), chair, .03); [box((tx + sx*.62 + a*.16, ty + b*.17, .22), (.03, .03, .44), DK, .005) for a in (-1, 1) for b in (-1, 1)]
def board(x, z, w, h, c, lines, y=2.77, ink='#f3ecff'):
    box((x, y, z), (w, .04, h), wood(), .01); box((x, y - .025, z), (w - .1, .02, h - .1), M(c, .9), 0)
    for i in range(lines): L = (w - .3)*(1 - .22*(i % 3)); box((x - (w - .3)/2 + L/2 + .02, y - .04, z + h/2 - .16 - i*(h - .25)/lines), (L, .005, .018), M(ink, .9, .3), 0)

# ---------- places ----------
def cafe(ev):
    room(ev); box((2.2, 2.0, .5), (2.7, .6, 1.0), LAV, .02); box((2.2, 1.98, 1.03), (2.85, .74, .06), wood(), .015); st = M('#c9c6d2', .22, 0, 1)
    for i in range(5): box((1.15 + i*.53, 1.69, .5), (.42, .02, .72), '#7d5cc0', .008)
    box((2.35, 2.05, 1.30), (.62, .42, .44), st, .04); box((2.35, 1.83, 1.40), (.5, .03, .14), DK); box((2.35, 1.80, 1.10), (.56, .24, .03), DK)
    lathe((1.28, 1.95, 1.06), [(0, 0), (.09, 0), (.02, .02), (.018, .10), (.19, .115), (.19, .13), (0, .13)], CREAM)
    for i in range(5): o = new_mesh('cro', *torus(.045, .024, 24, 12), M('#cf8a3e', .5, 0, 0, .3)); o.location = (1.28 + .09*math.cos(i*1.26), 1.95 + .09*math.sin(i*1.26), 1.215); o.rotation_euler = (.2, .2, i)
    for z in (1.78, 2.18): shelf(2.1, z, 2.3); jars(1.0, 3.2, 2.70, z + .02, int(z*10))
    board(.42, 1.86, .86, 1.02, '#2f2a44', 6)
    for px, py in ((-1.45, 1.7), (.10, 2.0), (1.35, 1.5), (2.5, 1.5)): pendant(px, py, ev)
    frame(-3.35, 1.95, .56, .74, '#f1a63a'); frame(-4.15, 1.75, .56, .74, '#7c4dda'); table(-1.75, 1.75); plant((-2.75, 2.35, 0), 1.5, 22, 1); plant((-.62, 2.66, .97), .55, 16, 2); plant((3.15, 1.95, 1.06), .7, 16, 3); plant((-2.35, 2.68, .97), .5, 14, 4)
def office(ev):
    room(ev, '#cfc6ea', '#8d7bd0', ('#9a8f86', '#b9afa6'), '#e9e4f5', (-3.3, .1), (.75, 2.6), False, 2)
    for x, c in ((-2.2, '#e8a52f'), (1.9, '#4aa39a')):
        box((x, 2.0, .73), (1.7, .75, .05), wood(), .01); [box((x + a*.78, 2.0, .36), (.05, .6, .72), CREAM) for a in (-1, 1)]
        for dx in (-.36, .36): box((x + dx, 2.1, 1.13), (.62, .035, .38), DK, .01); box((x + dx, 2.075, 1.13), (.57, .01, .33), M('#8fb8ff' if dx < 0 else '#fbf1e6', .4, .9), 0); box((x + dx, 2.1, .85), (.05, .05, .2), DK)
        box((x + .1, 1.45, .72), (.46, .1, .62), c, .05); cyl((x + .72, 1.85, .755), .04, .09, '#e2566c')
    for z in (1.55, 1.95, 2.35): shelf(2.35, z, 2.0); books(1.45, 2.4, 2.70, z + .02, int(z*7)); jars(2.55, 3.3, 2.70, z + .02, int(z*9))
    board(.78, 1.85, .95, .95, '#fdfcff', 4, ink='#7c4dda'); [box((.55 + i*.2, 2.72, 1.60), (.14, .01, .14), COLS[i], 0) for i in range(3)]
    for px in (-2.2, 0, 2.2): box((px, 1.8, 2.75), (1.1, .16, .06), M('#fff3dc', .5, 3 if not ev else 6), .01); lamp('AREA', (px, 1.8, 2.68), (px, 1.8, 0), 12, '#fff0dc', .8)
    plant((-.45, 2.35, 0), 1.7, 24, 3, CREAM); plant((3.2, 2.2, 0), 1.6, 22, 5, '#7c4dda'); plant((-2.85, 2.05, .76), .5, 14, 2, CREAM)
def home(ev):
    room(ev, '#f0cfa6', '#c98f6a', wx=(-2.9, -.7), wz=(.95, 2.5), wains=False)
    for x in (-3.05, -.55): [box((x + i*.07, 2.66 + .03*(i % 2), 1.6), (.08, .06, 2.3), '#e58a72', .02) for i in range(5)]
    sofa = '#4a8f8a'; box((-1.75, 2.1, .32), (2.1, .8, .34), sofa, .08); box((-1.75, 2.42, .66), (2.1, .24, .62), sofa, .09); [box((-1.75 + a*1.06, 2.1, .46), (.22, .8, .52), sofa, .08) for a in (-1, 1)]
    for x, c in ((-2.4, '#f1a63a'), (-1.1, '#e2566c'), (-1.95, CREAM)): o = box((x, 2.22, .68), (.40, .14, .38), c, .06); o.rotation_euler = (-.25, .1, .1)
    box((2.15, 2.66, 1.15), (1.9, .34, 2.2), wood('#8a5230', '#b57a48'), .01); W = wood('#c98f5a', '#e0b07a')
    for i in range(5): z = .28 + i*.42; box((2.15, 2.52, z + .17), (1.78, .10, .36), M('#5f3a26', .9), 0); box((2.15, 2.44, z - .02), (1.84, .22, .03), W); books(1.3, 2.05 + .2*(i % 2), 2.42, z, i + 3, .27); (jars(2.45, 3.0, 2.42, z, i) if i % 2 else plant((2.75, 2.42, z), .30, 10, i, CREAM))
    frame(.25, 1.95, .62, .8, '#7c4dda'); frame(.80, 1.72, .34, .44, '#4aa39a'); cyl((-.05, 2.3, 0), .14, .03, DK); cyl((-.05, 2.3, 0), .015, 1.4, DK); lathe((-.05, 2.3, 1.35), [(.24, 0), (.15, .28)], M('#ffe2b0', .8, 2.2 if not ev else 6)); lamp('POINT', (-.05, 2.2, 1.45), None, 10 if not ev else 24, '#ffc887', .12)
    pendant(1.6, 1.4, ev, '#e2566c', 2.25); plant((-3.35, 2.2, 0), 1.8, 24, 7, CREAM); plant((3.4, 2.1, 0), 1.3, 20, 9)
def kitchen(ev):
    room(ev, '#f6e6c8', '#f6e6c8', ('#a77b52', '#caa074'), CREAM, (-2.5, -.6), (1.25, 2.45), False)
    c = '#5a9c94'; box((0, 2.5, .45), (7.4, .62, .9), c, .01); box((0, 2.46, .93), (7.5, .74, .06), wood('#c08a55', '#e0b888'), .01)
    for i in range(11): box((-3.3 + i*.66, 2.18, .47), (.58, .02, .74), '#6fb3aa', .01); sph((-3.1 + i*.66, 2.15, .75), .018, GOLD)
    for i in range(24): [box((-3.6 + i*.3, 2.785, 1.03 + j*.15), (.285, .01, .135), M('#fff8ec' if (i + j) % 3 else '#f1b98a', .2, 0, 0, .5), .003) for j in range(2 if -2.6 < -3.6 + i*.3 < -.5 else 4)]
    for x in (.35, 1.05, 1.75): box((x, 2.68, 2.15), (.66, .36, .72), c, .01); sph((x + .24, 2.48, 1.86), .018, GOLD)
    box((3.05, 2.45, 1.05), (.85, .75, 2.1), M('#f3f0f6', .3, 0, 0, .4), .04); box((2.70, 2.05, 1.35), (.03, .04, .5), GOLD); box((.72, 2.45, .97), (.66, .55, .03), DK, .005); lathe((.58, 2.45, .985), [(0, 0), (.13, 0), (.14, .15), (0, .16)], M('#e2566c', .3, 0, 0, .5)); lathe((.90, 2.45, .985), [(0, 0), (.09, 0), (.10, .11), (0, .12)], M('#c9c6d2', .2, 0, 1))
    lathe((-.2, 2.3, .96), [(0, 0), (.08, 0), (.19, .10), (.18, .10), (.07, .01), (0, .01)], CREAM); [sph((-.2 + .08*math.cos(i*1.3), 2.3 + .08*math.sin(i*1.3), 1.07 + .03*(i % 2)), .055, ('#f1a63a', '#e2453c', '#8cc665')[i % 3]) for i in range(6)]
    shelf(2.35, 1.75, .55); jars(2.1, 2.62, 2.7, 1.77, 2); jars(1.35, 2.3, 2.6, .96, 1); jars(-3.3, -2.7, 2.6, .96, 3); shelf(-3.1, 1.75, .8); jars(-3.45, -2.75, 2.7, 1.77, 4); [pendant(x, 1.5, ev, '#e8a52f') for x in (-1.5, 0, 1.5)]; plant((-1.9, 2.66, .97 + .3), .45, 14, 4); plant((-1.0, 2.66, 1.27), .4, 12, 5, CREAM)
def shop(ev):
    room(ev, '#e9b3a6', wx=(-1.05, .55), wz=(.6, 2.5), wains=False, bars=0)
    for x0, x1 in ((-3.9, -1.25), (.75, 3.9)):
        w = x1 - x0; x = (x0 + x1)/2; box((x, 2.72, 1.25), (w, .1, 2.5), wood('#8a5230', '#b57a48'), 0); [box((q, 2.55, 1.25), (.05, .42, 2.5), wood()) for q in (x0, x1)]
        for i, z in enumerate((.95, 1.35, 1.75, 2.15)):
            shelf(x, z, w, 2.55, .36)
            if i % 2: jars(x0 + .05, x1 - .05, 2.5, z + .02, i + int(x0))
            else: [box((x0 + .17 + k*.215, 2.5, z + .02 + (.12 + .035*((k*7 + i) % 3))), (.17, .16, .24 + .07*((k*7 + i) % 3)), COLS[(k*2 + i) % 6], .008) for k in range(int((w - .1)/.215))]
        box((x, 2.62, 2.42), (w, .3, .16), LAV); lamp('AREA', (x, 2.2, 2.6), (x, 2.7, 1.2), 14, '#ffe2b8', 1.6, .2)
        for k in range(4):
            X = x0 + .4 + k*w/4.2; o = box((X, 2.05, .62), (.56, .42, .2), wood('#c98f5a', '#e6bd8a')); o.rotation_euler = (.3, 0, 0); fr = ('#e2453c', '#f1a63a', '#8cc665', '#f2d34a')[k]; [sph((X - .2 + .1*(j % 5), 1.93 + .1*(j//5), .73 + .035*(j//5)), .058, M(fr, .35, 0, 0, .3)) for j in range(15)]; box((X, 2.05, .26), (.54, .4, .52), wood('#8a5230', '#b57a48'))
    [pendant(x, 1.6, ev, '#e0703d') for x in (-2.2, 0, 2.2)]; plant((-.25, 2.5, 0), 1.3, 20, 2)
def school(ev):
    room(ev, '#f3d9a4', '#5aa08f', wx=(-3.6, -1.7), wz=(1.15, 2.5)); board(.35, 1.78, 2.7, 1.12, '#2f5f50', 5); box((.35, 2.7, 1.20), (2.7, .12, .04), wood())
    [box((-.1 + i*.3, 2.68, 1.235), (.09, .03, .03), COLS[(i + 2) % 6], .005) for i in range(4)]; frame(2.35, 1.95, .74, .95, '#8fc7ea'); [sph((2.2 + .28*(i % 2), 2.735, 1.8 + .13*i), .10, '#6cae4f', (1.2, .05, .7)) for i in range(4)]; frame(3.2, 1.85, .5, .7, '#e2566c')
    lathe((-1.45, 2.72, 2.40), [(0, 0), (.17, 0), (.17, .03), (0, .03)], CREAM).rotation_euler = (math.pi/2, 0, 0)
    for x in (-2.3, -.9, .5, 1.9, 3.2): box((x, 1.95, .72), (.95, .5, .04), wood('#c98f5a', '#e6bd8a')); [box((x + a*.42, 1.95, .36), (.04, .4, .7), M('#7c86a8', .4, 0, .6)) for a in (-1, 1)]; box((x, 1.55, .72), (.42, .05, .36), '#e2566c' if int(x*10) % 2 else '#5b86d6', .03)
    books(1.75, 2.1, 1.95, .74, 4, .2); sph((-.95, 1.95, .98), .15, M('#5b9ed6', .3, 0, 0, .4)); cyl((-.95, 1.95, .74), .08, .06, GOLD); books(-2.6, -2.2, 1.95, .74, 6, .2)
    [box((px, 1.6, 2.8), (1.2, .2, .05), M('#fff3dc', .5, 3.5), .01) for px in (-2, 0, 2)]; plant((2.9, 2.5, 0), 1.3, 20, 3)
def ground(c, y=8, w=26): box((0, y, -.05), (w, 26, .1), M(c, .9), 0)
def bench(x, y): [box((x, y + .02*i, .45 + .16*max(0, i - 2)), (1.5, .11 if i < 3 else .04, .035 if i < 3 else .12), wood()) if i > 2 else box((x, y - .3 + .13*i, .45), (1.5, .11, .035), wood()) for i in range(5)]; [box((x + a*.6, y - .15, .22), (.05, .4, .45), DK) for a in (-1, 1)]
def street(ev):
    ground('#c9b8ae' if not ev else '#6a6078'); box((0, 6.3, .0), (26, 2.6, .02), M('#7d7688' if not ev else '#3a3550', .8), 0); sky(24, ev, 30); facades(9.6, ev, -13, 13, 5.2, 0, True)
    for i, (x, r) in enumerate(((-5.2, 1.0), (-2.3, .85), (3.0, .95), (6., 1.))): tree(x, 7.6, 2.4, r, ev, i + 3)
    for x in (-3.6, .55, 4.4): cyl((x, 4.7, 0), .045, 2.7, DK); lathe((x, 4.7, 2.68), [(.0, 0), (.09, .02), (.14, .30), (.05, .40), (0, .42)], M('#ffe2a8', .5, 9 if ev else 1.2)); (lamp('POINT', (x, 4.5, 2.6), None, 60, '#ffc678', .15) if ev else None)
    c = '#e2453c' if not ev else '#8d2f3a'; box((-1.7, 6.4, .52), (1.9, .8, .46), M(c, .25, 0, 0, .8), .12); box((-1.75, 6.4, .94), (1.15, .72, .46), M(c, .25, 0, 0, .8), .14); [box((-1.75 + a*.27, 6.02, .96), (.44, .04, .26), M('#cfe4f5', .15, .4), .04) for a in (-1, 1)]; [sph((-1.7 + a*.92, 6.05, .56), .06, M('#fff0c0', .3, 1.5)) for a in (-1, 1)]; [cyl((-1.7 + a*.6, 6.0, .22), .22, .1, DK).__setattr__('rotation_euler', (math.pi/2, 0, 0)) for a in (-1, 1)]
    for x in (2.4, 3.8): table(x, 4.0, '#4aa39a'); cyl((x, 4.0, .7), .02, 1.5, CREAM); lathe((x, 4.0, 2.0), [(.95, 0), (.5, .22), (0, .36)], M('#f1a63a' if x < 3 else '#e2566c', .8))
    [plant((x, 4.6, 0), 1.6, 20, i, '#5a3a98') for i, x in enumerate((-4.4, -2.6, 1.4))]
def park(ev):
    ground('#7db35a' if not ev else '#3c5a48'); o = box((1.2, 6, .005), (2.0, 16, .02), M('#e2c79a' if not ev else '#7a6a66', .9), 0, .35); sky(28, ev, 34)
    for i in range(16): tree(-9.5 + i*1.25, 11 + 1.5*math.sin(i*2.3), 2.2 + .4*math.sin(i*1.3), 1.25, ev, i + 1)
    for i, (x, y, r) in enumerate(((-3.0, 6.0, 1.0), (4.0, 6.4, 1.1), (-5.6, 7.5, 1.2))): tree(x, y, 2.5, r, ev, i + 30)
    bench(-1.5, 4.4); bench(3.0, 4.8); sph((-6, 12, -.3), 3, M('#8fd0ea', .1, .3), (1.6, .8, .13)); rg = np.random.default_rng(5)
    for a, b in rg.uniform((-5, 3.4), (5, 6), (110, 2)):
        if abs(a - 1.2 + (b - 6)*.36) > 1.2: sph((a, b, .10 + .04*math.sin(a*9)), .04, COLS[int((a + 9)*7) % 4])
    for x in (.0, 4.6): cyl((x, 5.6, 0), .045, 2.7, DK); sph((x, 5.6, 2.8), .16, M('#ffe2a8', .5, 9 if ev else 1.2)); (lamp('POINT', (x, 5.3, 2.8), None, 70, '#ffc678', .15) if ev else None)
def plane(x, y, z, s=1.):
    w = M('#fbfaff', .3, .35, 0, .5); p = M('#7c4dda', .4, .3); sph((x, y, z), 1*s, w, (3.2, .42, .42)); sph((x + 1.2*s, y, z + .06*s), 1*s, w, (2.3, .34, .30))
    V = [(2.1, .38), (3.0, 1.35), (3.45, 1.35), (3.25, .15)]; q = [(x + a*s, y + d, z + b*s) for d in (-.04, .04) for a, b in V]; new_mesh('tail', q, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3)], p, smooth=False)
    box((x + .2*s, y - .435*s, z - .02*s), (4.6*s, .03, .07*s), p, 0); [box((x - 1.9*s + i*.32*s, y - .43*s, z + .12*s), (.12*s, .06, .14*s), M('#5b6fa8', .3, .3), .01) for i in range(13)]
    new_mesh('wing', [(x - .5*s, y - .3*s, z - .18*s), (x + .6*s, y - .3*s, z - .18*s), (x + 1.3*s, y - 2.2*s, z - .05*s), (x + .9*s, y - 2.2*s, z - .05*s)], [(0, 1, 2, 3)], M('#d9d6e6', .4, .2), smooth=False); sph((x + .1*s, y - 1.0*s, z - .36*s), .2*s, '#e2566c', (1.7, 1, 1)); [cyl((x + a*s, y, 0), .05*s, z - .3*s, DK) for a in (-1.9, .5)]
def hall(ev, wall, fl, y=3.6):
    box((0, 2, -.05), (16, 12, .1), M(fl, .25, 0, 0, .4), 0); box((0, 2, 3.6), (16, 12, .1), wall, 0); box((0, y, .3), (16, .1, .6), wall, 0); box((0, y, 3.1), (16, .2, .8), wall, 0); [box((-7 + i*1.75, y, 1.8), (.09, .16, 3.0), CREAM) for i in range(9)]; box((0, y, 1.55), (16, .1, .05), CREAM)
def screen(x, z, w, h, y=3.0, n=6):
    box((x, y, z), (w, .1, h), DK, .02)
    for i in range(n): Z = z + h/2 - .12 - i*(h - .12)/n; [box((x - w/2 + w*a, y - .06, Z), (w*b, .01, .045), M(c, .5, 2.4), 0) for a, b, c in ((.12, .12, '#ffd257'), (.42, .34, '#ffffff'), (.80, .20, '#7dffb0' if i % 3 else '#ff8a7a'))]
def airport(ev):
    hall(ev, '#d8d2ee', '#cfc8dc'); new_mesh('sky', [(-34, 26, -2), (34, 26, -2), (34, 26, 14), (-34, 26, 14)], [(0, 1, 2, 3)], M('#7fbdf5' if not ev else '#2f2c66', 1, 1.1), smooth=False); [sph((x, 24, z), r, M('#ffffff', 1, 1.2 if not ev else .15), (2.2, .4, .7)) for x, z, r in ((-6, 5, 1), (-4.6, 5.4, 1.1), (3, 6, 1), (4.5, 5.7, 1.3), (9, 4.6, 1))]; box((0, 14, -.4), (40, 22, .1), M('#9aa0ac' if not ev else '#45465e', .8), 0); plane(-2.6, 9, 1.55, 1.05); plane(5.2, 12, 1.7, 1.0); screen(1.55, 2.25, 1.8, .95)
    for x in (-2.6, .2, 3.0): [(box((x + i*.56, 2.7, .46), (.5, .46, .08), c, .03), box((x + i*.56, 2.92, .80), (.5, .07, .55), c, .03)) for i, c in enumerate(('#5b86d6', '#7c4dda', '#5b86d6', '#7c4dda'))]; box((x + .84, 2.7, .3), (2.1, .06, .06), M('#c9c6d2', .3, 0, 1))
    box((-1.6, 3.0, 2.55), (1.0, .08, .34), M('#f1c02a', .5, .6), .01); box((-1.85, 2.95, 2.55), (.2, .01, .2), DK, 0); box((-1.40, 2.95, 2.55), (.42, .01, .05), DK, 0); [box((-.7 + i*.3, 2.3, .36), (.26, .2, .62), ('#e2566c', '#4aa39a')[i], .04) for i in range(2)]; plant((3.4, 2.5, 0), 1.6, 22, 4, CREAM)
    [lamp('AREA', (x, 1.5, 3.4), (x, 1.5, 0), 22, '#fff4e6', 1.4) for x in (-2.4, 2.4)]
def station(ev):
    ground('#b9b0bd' if not ev else '#67607a', 3); sky(24, ev, 30); facades(15, ev, -14, 14, 4.6, 2); box((0, 3.3, .005), (24, .16, .02), M('#f1c02a', .7), 0); w = '#5a49b8'; box((0, 5.2, 1.35), (24, 1.3, 2.3), M('#f4f0fa', .3, .1, 0, .6), .12); box((0, 4.53, .68), (24, .04, .5), M(w, .3, 0, 0, .6), 0); box((0, 4.53, 2.32), (24, .04, .12), M('#f1a63a', .4), 0)
    for i in range(15):
        x = -9.8 + i*1.4
        if i % 4 == 2: box((x, 4.53, 1.35), (.95, .05, 1.8), M(w, .3, 0, 0, .6), .03); [box((x + a*.22, 4.49, 1.65), (.32, .04, .8), M('#ffe6b8' if ev else '#8fb3d6', .2, 1.8 if ev else .4), .03) for a in (-1, 1)]
        else: box((x, 4.53, 1.62), (1.05, .05, .74), M('#ffe6b8' if ev else '#8fb3d6', .2, 1.8 if ev else .4), .06)
    box((0, 3.4, 3.15), (24, 3.4, .12), '#8d7bd0', 0); [(cyl((x, 3.0, 0), .09, 3.1, LAV), box((x, 3.0, 2.95), (.9, .12, .12), LAV)) for x in (-3.0, .35, 3.4)]; screen(1.75, 2.45, 1.5, .62, 2.9, 4); lathe((-1.3, 2.9, 2.5), [(0, 0), (.26, 0), (.26, .06), (0, .06)], CREAM).rotation_euler = (math.pi/2, 0, 0); [box((-1.3 + a, 2.82, 2.5 + b), s, DK, 0) for a, b, s in ((0, .07, (.02, .01, .16)), (.05, 0, (.12, .01, .02)))]
    bench(-1.9, 3.3); bench(2.4, 3.3); [lamp('AREA', (x, 2.4, 3.0), (x, 2.4, 0), 18 if not ev else 40, '#fff0dc', 1.2) for x in (-2.4, 2.4)]; plant((-3.6, 3.2, 0), 1.4, 20, 2)

SETS = dict(cafe=cafe, office=office, home=home, kitchen=kitchen, shop=shop, school=school, street=street, park=park, airport=airport, station=station)
OUT = {'street', 'park'}
def build(env, ev):
    SETS[env](ev); w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); o = env in OUT
    bg.inputs[0].default_value = ((.62, .56, .80, 1) if not o else (.60, .74, 1, 1)) if not ev else (.30, .27, .62, 1); bg.inputs[1].default_value = (.42 if not o else .85) if not ev else (.34 if not o else .45)
    lamp('AREA', (-1.9, -2.3, 2.7), (0, 0, 1.45), 62 if not ev else 54, '#fff0dd' if not ev else '#ffdcb0', 1.5); lamp('AREA', (2.4, -1.9, 1.9), (0, 0, 1.4), 17, '#d9c8ff', 2.0)
    lamp('AREA', (-1.5, 2.5, 2.3), (0, 0, 1.4), 60 if not ev else 38, '#ffe6c2' if not ev else '#b9b0ff', 1.6, 1.2); lamp('AREA', (1.7, 1.2, 2.6), (.2, 0, 1.5), 42, '#ffb9c9', .8)
    if not ev: d = lamp('SUN', (0, 0, 5), None, 3.2 if not o else 2.6, '#ffe0b0', .03); d.rotation_euler = (Vector((.75, -1, -.72)) if not o else Vector((.55, .75, -.9))).to_track_quat('-Z', 'Y').to_euler()
