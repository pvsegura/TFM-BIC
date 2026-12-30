"""The looks of the lesson videos (`cast[].look` in the plans) as 3D people."""
from people import *

MALE = dict(k=1.03, jaw=.24, nose=.74, lash=.018, lipk=.55, brow=.10, cat=.4, lid=.90, strands=21000, style='short', z=1.44,
    hairline=([0, .5, .85, 1.1, 1.3, 1.45, 1.75, 2.2, 3.15], [.60, .60, .50, .20, -.08, -.05, -.10, -.42, -.52]),
    torso=[(.030, .058, .056, .004), (.012, .070, .062, .004), (-.012, .105, .070, .004), (-.040, .155, .082, .004), (-.075, .188, .094, .002), (-.13, .197, .108, -.004), (-.22, .188, .118, -.008), (-.32, .170, .112, -.006), (-.42, .160, .106, -.004), (-.52, .160, .108, 0), (-.60, .162, .110, 0), (-.63, .156, .106, 0)],
    neck=.058, shoulder=(.158, -.072), arm=(.265, .245), sleeve=(.060, .050, .033), handk=1.10)
FEMALE = dict(k=.98, jaw=.33, nose=.56, lash=.050, brow=.062, cat=1.2, earring=True, strands=17000, style='bun', z=1.345,
    hairline=([0, .5, .85, 1.1, 1.3, 1.45, 1.75, 2.2, 3.15], [.64, .61, .47, .20, .0, .0, -.05, -.40, -.50]),
    torso=[(.026, .050, .048, .004), (.010, .060, .054, .004), (-.012, .088, .062, .004), (-.040, .128, .072, .004), (-.075, .156, .082, .002), (-.13, .162, .100, -.008), (-.20, .156, .122, -.022), (-.28, .143, .108, -.012), (-.38, .128, .092, -.002), (-.48, .140, .100, 0), (-.58, .158, .112, .004), (-.61, .154, .108, .004)],
    neck=.049, shoulder=(.132, -.070), arm=(.245, .225), sleeve=(.053, .043, .029), handk=.97)
FAIR, TAN, DARK = ('#eeb592', '#cf7d6c', '#e0795f'), ('#d99a72', '#c4515a', '#d2654f'), ('#8f5a3c', '#8d3f42', '#a04a38')
# skin tone, iris, hair (dark, light), knit colour, trousers, extras
LOOKS = {
    'man-a': (MALE, FAIR, '#4c86b8', '#3a2114', '#7a4c2c', '#3f63c9', '#27304f', dict(seed=4)),
    'man-b': (MALE, ('#cf9268', '#b56a5a', '#c9694f'), '#5a3a22', '#120c0b', '#33231d', '#2f7f6e', '#39406b', dict(seed=6, beard=True, brow=.115, jaw=.22)),
    'man-c': (MALE, ('#f0bfa0', '#cf8072', '#e07f68'), '#6f8f8a', '#6f6a69', '#b3adab', '#d9973a', '#3a3f6e', dict(seed=8, glasses='#2b2b38', nose=.86, jaw=.18)),
    'woman-a': (FEMALE, ('#f0bd9b', '#cc5f66', '#e27c68'), '#5d7f4e', '#4a2616', '#8a5232', '#efdccd', '#2c2f5e', dict(seed=3, style='long', strands=24000)),
    'woman-b': (FEMALE, TAN, '#7a4524', '#120a0b', '#3b2220', '#d23a52', '#3b3566', dict(seed=9, glasses='#3a2030')),
    'woman-c': (FEMALE, ('#f0b996', '#cb5a58', '#e57a60'), '#4f8a78', '#a3491a', '#e08a45', '#f0a53b', '#6b3fa0', dict(seed=12, style='bob', strands=24000, jaw=.30)),
    'woman-d': (FEMALE, DARK, '#3f2616', '#0f0a09', '#38251c', '#b5cc4a', '#7a2c55', dict(seed=14, style='curly', nose=.66, jaw=.30)),
    'woman-e': (FEMALE, ('#f5c8ab', '#cf6a6e', '#e98a74'), '#4f8fc0', '#b98a3e', '#f0d48c', '#ea7a62', '#33406b', dict(seed=16, style='long', strands=24000, jaw=.35)),
    'barista-m': (MALE, TAN, '#5a3a22', '#1c1310', '#4a3226', '#f2ece2', '#2b2f3a', dict(seed=18, apron='#6a4bc0', brow=.09)),
    'barista-f': (FEMALE, TAN, '#5a3a22', '#1c1310', '#4a3226', '#f2ece2', '#2b2f3a', dict(seed=19, apron='#6a4bc0')),
    'shopkeeper-f': (FEMALE, FAIR, '#5f7f8a', '#5a3018', '#9a6236', '#f4eee6', '#3a3f58', dict(seed=21, apron='#e0703d')),
    'shopkeeper-m': (MALE, FAIR, '#5f7f8a', '#4a2a18', '#8a5a34', '#f4eee6', '#3a3f58', dict(seed=22, apron='#e0703d')),
}
def person(look, tag):
    base, sk, iris, h1, h2, top, bottom, extra = LOOKS[look]; P = dict(base, **extra); P.update(name=tag, hair_hex=h1, skin_mat=skin_mat('sk' + tag, *sk, h1), eye_mat=eye_mat('ey' + tag, iris), hair_mat=hair_mat('h' + tag, h1, h2),
        knit=knit_mat('k' + tag, top), knit_s=knit_mat('ks' + tag, top, 54, 80), rib=mat('r' + tag, tuple(c * .8 for c in lin(top)[:3]) + (1,), .85), trouser=mat('t' + tag, bottom, .8), hands=dict(R=('relax', 'open', 'chest'), L=('relax',)))
    before = set(bpy.data.objects); p = Person(P)
    if P.get('glasses'): glasses(p.head, P['glasses'])
    p.objs = [o for o in bpy.data.objects if o not in before]; p.z = P['z']; return p
