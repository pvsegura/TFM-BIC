"""Renders the frames of one lesson's 3D opening clip.
blender -b --factory-startup -P clip.py -- spec=clip.json out=dir            characters, transparent, FPS frames a second
blender -b --factory-startup -P clip.py -- plate=cafe-day out=dir             the empty set, once per camera"""
import sys, os, json, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from people import *
opt = dict(a.split('=', 1) for a in sys.argv[sys.argv.index('--')+1:])
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
import sets, cast
S = bpy.context.scene; R = S.render; v = Vector
E = lambda a, b, t: float(sm(a, b, t))
CAMS = dict(W=((-.02, -2.50, 1.52), (0, 0, 1.40), 50), L=((.66, -1.50, 1.55), (-.22, .10, 1.475), 52), R=((-.66, -1.50, 1.50), (.22, .10, 1.40), 52))
def aim(cam, shot, people=None):
    loc, tg, lens = CAMS[shot]; dz = 0
    if people and shot != 'W': dz = (people[shot].z - (1.44 if shot == 'L' else 1.345)) * 0
    cam.location = loc; cam.rotation_euler = (v(tg) - v(loc)).to_track_quat('-Z', 'Y').to_euler(); cam.data.lens = lens
    cam.data.dof.focus_distance = 2.3 if shot == 'W' else (v((-.47 if shot == 'L' else .47, 0, 1.6)) - v(loc)).length - .10

class Actor:
    """One speaker: s = +1 stands on the left and looks right, -1 the other way round."""
    def __init__(a, look, side, lines, seed): a.p = cast.person(look, side); a.side = side; a.s = 1 if side == 'L' else -1; a.lines = lines; a.rg = np.random.default_rng(seed); r = a.rg; a.ph = r.uniform(0, 6, 6); t = r.uniform(.4, 1.5); a.bl = []
    def prep(a, T):
        t = a.rg.uniform(.5, 1.6); a.bl = []
        while t < T: a.bl.append(t); t += a.rg.uniform(1.7, 3.6)
    def mouth(a, t):
        for l in a.lines:
            if l['side'] == a.side and l['start'] <= t < l['start'] + l['dur'] + .1:
                e = l['open']; i = (t - l['start']) * l['rate']; k = lambda z, j: z[min(max(int(j), 0), len(z)-1)]; f = i - int(i); return k(e, i)*(1-f) + k(e, i+1)*f, k(l['round'], i)*(1-f) + k(l['round'], i+1)*f
        return 0, 0
    def pose(a, t, shot, other):
        p, s, ph = a.p, a.s, a.ph; op, rd = a.mouth(t); mine = [l for l in a.lines if l['side'] == a.side]; theirs = [l for l in a.lines if l['side'] != a.side]
        on = max([E(l['start'] - .25, l['start'] + .1, t)*(1 - E(l['start'] + l['dur'], l['start'] + l['dur'] + .4, t)) for l in mine] + [0]); hear = max([E(l['start'], l['start'] + .5, t)*(1 - E(l['start'] + l['dur'], l['start'] + l['dur'] + .5, t)) for l in theirs] + [0])
        nod = 0
        for l in theirs:                                                      # the listener nods once or twice
            for c in ([l['start'] + l['dur']*.55] if l['dur'] > 1.6 else []) + [l['start'] + l['dur'] + .10]: nod = max(nod, .8*E(c - .18, c, t)*(1 - E(c + .05, c + .38, t)))
        brow = .2*math.sin(t*1.3 + ph[0]) + .25*on
        for l in mine:
            nod = max(nod, .7*E(l['start'] - .05, l['start'] + .15, t)*(1 - E(l['start'] + .2, l['start'] + .55, t)))
            if l.get('ask'): e = l['start'] + l['dur']; brow += .9*E(e - .8, e - .45, t)*(1 - E(e + .35, e + .8, t))
        beat = .5*on*math.sin(t*4.1 + ph[1])
        p.place((-s*.47, 0, p.z), s*math.radians(40), lean=.03 + .02*nod + .015*on, bob=.003*math.sin(t*2 + ph[2]), roll=.013*math.sin(t*1.15 + ph[3])); bpy.context.view_layer.update()
        p.pose_head(yaw=s*(.12 + .05*math.sin(t*.85 + ph[4]) - (.09*on if shot != 'W' else 0) + .03*beat), pitch=(.05 if p.z > 1.4 else -.05) + (.07 if p.z > other.p.z else -.02 if p.z < other.p.z else .0)*.5 + .10*nod + .02*math.sin(t*1.6 + ph[5]) + .025*beat, roll=s*(.05*math.sin(t*.8 + ph[1]) + .05*hear))
        p.head.update(dict(open=op, round=rd, smile=.78 + .15*hear - .35*rd - .12*op, blink=max([max(0, 1 - abs(t - b)/.10)**.7 for b in a.bl] + [0]), brow=brow, gaze=(s*(.34 - (.14*on if shot != 'W' else 0)), .02 if p.z >= other.p.z else .05), squint=.12*hear))
        p.arm('L', p.world((.235 if p.z > 1.4 else .205, -.03 + .004*math.sin(t*1.7), -.545)), ((s*.05, -.12, -1), (.8*s, -.5, 0)) if s > 0 else ((-.05, -.12, -1), (-.8, -.5, 0)), 'relax', (.3, .7, 0) if s > 0 else (.6, .3, 0))
        # right arm: rest → gesture → rest
        lo = np.array((-.235 if p.z > 1.4 else -.205, -.03 + .004*math.sin(t*1.7), -.545)); f0, t0, k0 = np.array((.0, -.12, -1)), np.array((.45, -.85, 0)), np.array((-1, .3, -.2)); g = None; w = 0
        for l in mine:
            b, e = l['start'], l['start'] + l['dur']; q = E(b - .15, b + .40, t)*(1 - E(max(e - .15, b + 1.3), max(e + .45, b + 1.9), t)); g, w = (l['do'], q) if q > w else (g, w)
        M3 = p.root.matrix_world.to_3x3(); hand = 'relax'
        if g == 'wave': x = .26*math.sin(t*2*math.pi*1.7); hi = (-.40, -.12, .07) if s > 0 else (-.216, -.233, .09); mid = (-.36, -.26, -.24); f1, t1, k1 = (x, -.12, 1), (.95, -.28, 0), (-.5, .1, -1) if s > 0 else (.4, .07, -1); hand = 'open'
        elif g == 'chest': hi = (-.080, -.168, -.215); mid = (-.27, -.26, -.36); f1, t1, k1 = (.93, .02, .36), (-.3, -.1, 1), (-1, .15, -.55); hand = 'chest'
        elif g == 'explain': hi = (-.20 + .015*math.sin(t*3.1 + ph[0]), -.285, -.215 + .022*math.sin(t*4.4 + ph[1])*on); mid = (-.27, -.24, -.42); f1, t1, k1 = (.12 + .12*math.sin(t*2.6), -.85, .42), (-.75, .05, .55), (-.9, .25, -.8); hand = 'open'
        if g in (None, "none") or w == 0: hi = mid = lo; f1, t1, k1 = f0, t0, k0
        hi, mid, f1, t1, k1 = (np.array(z, float) for z in (hi, mid, f1, t1, k1)); loc = (1-w)**2*lo + 2*w*(1-w)*mid + w*w*hi; fd = f0*(1-w) + f1*w + np.array([-.5, -.45, 0])*w*(1-w)*2; W = lambda z: np.array(M3 @ v(z))
        p.arm('R', p.world(loc), (W(fd), W(t0*(1-w) + t1*w)), hand if w > .15 else 'relax', W(k0*(1-w) + k1*w))

def setup(cycles_spp, fg):
    c = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', c); S.collection.objects.link(cam); S.camera = cam; c.dof.use_dof = True; c.dof.aperture_fstop = 2.0; R.engine = 'CYCLES'; y = S.cycles
    w, h = map(int, opt.get('res', '1280x720').split('x')); R.resolution_x, R.resolution_y, R.resolution_percentage, R.film_transparent = w, h, 100, fg
    y.device = 'CPU'; y.samples = cycles_spp; y.use_adaptive_sampling = True; y.adaptive_threshold = .04; y.use_denoising = True; y.denoiser = 'OPENIMAGEDENOISE'; y.denoising_prefilter = 'FAST'; y.max_bounces = 3 if fg else 4; y.diffuse_bounces = y.glossy_bounces = y.transmission_bounces = 2
    y.caustics_reflective = y.caustics_refractive = False; y.sample_clamp_indirect = 4; y.use_light_tree = True; R.use_persistent_data = True; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = .45
    if hasattr(R, 'hair_type'): R.hair_type = 'STRIP'
    if opt.get('threads'): R.threads_mode = 'FIXED'; R.threads = int(opt['threads'])
    R.image_settings.file_format = 'PNG'; return cam
def shoot(path):
    t = time.time(); R.filepath = os.path.abspath(path) + '.part.png'; bpy.ops.render.render(write_still=True); os.replace(R.filepath, path); print('frame', os.path.basename(path), round(time.time() - t, 1), flush=True)

os.makedirs(opt['out'], exist_ok=True)
if 'plate' in opt:
    env, tm = opt['plate'].split('-'); sets.build(env, tm == 'evening'); cam = setup(int(opt.get('spp', 40)), False)
    for s in opt.get('cams', 'W,L,R').split(','):
        p = f"{opt['out']}/{opt['plate']}-{s}.png"
        if not os.path.exists(p): aim(cam, s); shoot(p)
else:
    J = json.load(open(opt['spec'], encoding='utf8')); sets.build(J['env'], J['time'] == 'evening')
    for o in bpy.data.objects: o.visible_camera = False
    A = {k: Actor(J['looks'][k], k, J['lines'], J['seed'] + i) for i, k in enumerate('LR')}; cam = setup(int(opt.get('spp', 9)), True)
    for a in A.values(): a.prep(J['duration'])
    n = math.ceil(J['duration']*J['fps']); fr = [int(x) for x in opt['f'].split(',')] if opt.get('f') else range(n)
    for f in fr:
        p = f"{opt['out']}/f{f:04d}.png"
        if os.path.exists(p): continue
        t = f/J['fps']; shot = next(s['cam'] for s in J['shots'] if t < s['end'] - 1e-6 or s is J['shots'][-1])
        for k, a in A.items():
            hid = shot not in ('W', k); a.pose(t, shot, A['R' if k == 'L' else 'L'])
            for o in a.p.objs:
                if o in a.p.hands.values(): o.hide_render = o.hide_render or hid
                else: o.hide_render = hid or o == a.p.head.low
        aim(cam, shot)
        if not opt.get('dry'): shoot(p)
