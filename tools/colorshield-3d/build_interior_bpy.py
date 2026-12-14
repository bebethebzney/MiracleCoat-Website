# Range Rover Sport 2018 — 실내(인테리어) 모델링. 좌표는 뷰어(three.js) 기준: 전방 +z, 위 +y, 차량 중심 x=CX.
import bpy, bmesh, math, mathutils as mu, sys
CX = 0.33
M = mu.Matrix(((1,0,0),(0,0,-1),(0,1,0)))           # three -> blender
def P(x,y,z): return mu.Vector((x,-z,y))
def R3(rx=0,ry=0,rz=0):
    R = mu.Matrix.Rotation(math.radians(rx),3,'X') @ mu.Matrix.Rotation(math.radians(ry),3,'Y') @ mu.Matrix.Rotation(math.radians(rz),3,'Z')
    return M @ R @ M.inverted()
bpy.ops.wm.read_factory_settings(use_empty=True)
MATS = {}
def mat(name, col, rough, metal=0.0, clearcoat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    MATS[name] = m; return m
def hexc(h): return tuple(((int(h[i:i+2],16)/255.0)**2.2) for i in (1,3,5))
mat('Int_Seat',  hexc('#26262b'), 0.50)     # 시트 가죽(다크 그레이)
mat('Int_Dash',  hexc('#141416'), 0.62)     # 대시보드/도어 상부(블랙)
mat('Int_Trim',  hexc('#303034'), 0.45)     # 트림(다크 그레이)
mat('Int_Carpet',hexc('#101012'), 0.98)     # 바닥재/적재함
mat('Int_Metal', hexc('#3a3b40'), 0.35, 0.85)
mat('Int_Screen',hexc('#050507'), 0.12)
mat('Int_Liner', hexc('#08080a'), 0.95)     # 차폐/엔진룸/휠하우스 라이너
mat('Int_Head',  hexc('#35353a'), 0.9)      # 헤드라이너
OBJS = []
def finish(o, mname, bev=0.0, sub=0, seg=3):
    o.data.materials.append(MATS[mname])
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    if bev > 0:
        md = o.modifiers.new('b','BEVEL'); md.width = bev; md.segments = seg; md.limit_method = 'ANGLE'
        bpy.ops.object.modifier_apply(modifier=md.name)
    if sub:
        md = o.modifiers.new('s','SUBSURF'); md.levels = sub; md.render_levels = sub
        bpy.ops.object.modifier_apply(modifier=md.name)
    try: bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40))
    except Exception: bpy.ops.object.shade_smooth()
    o.select_set(False); OBJS.append(o); return o
def box(name, c, s, mname, bev=0.0, rot=(0,0,0), sub=0):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.active_object; o.name = name
    o.scale = (s[0], s[2], s[1]); bpy.ops.object.transform_apply(scale=True)
    o.rotation_euler = R3(*rot).to_euler(); o.location = P(*c)
    bpy.ops.object.transform_apply(rotation=True, location=False)
    return finish(o, mname, bev, sub)
def cyl(name, c, r, depth, axis, mname, rot=(0,0,0), seg=20, bev=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=seg, radius=r, depth=depth); o = bpy.context.active_object; o.name = name
    A = {'y':mu.Matrix.Identity(3), 'x':mu.Matrix.Rotation(math.radians(90),3,'Y'), 'z':mu.Matrix.Rotation(math.radians(90),3,'X')}[axis]
    o.rotation_euler = (R3(*rot) @ A).to_euler(); o.location = P(*c)
    bpy.ops.object.transform_apply(rotation=True, location=False)
    return finish(o, mname, bev)
def extrude_profile(name, pts_zy, x0, x1, mname, bev=0.0):
    bm = bmesh.new(); n = len(pts_zy)
    v0 = [bm.verts.new(P(x0,y,z)) for z,y in pts_zy]; v1 = [bm.verts.new(P(x1,y,z)) for z,y in pts_zy]
    bm.faces.new(v0); bm.faces.new(v1[::-1])
    for i in range(n): bm.faces.new((v0[i], v0[(i+1)%n], v1[(i+1)%n], v1[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    return finish(o, mname, bev)

# ---------------- 바닥·터널·화물칸 ----------------
box('floor_front', (CX, 0.395, 0.05), (1.60, 0.05, 2.10), 'Int_Carpet', 0.012)            # z -1.0..1.1 실내 바닥재
box('tunnel',      (CX, 0.47, 0.10),  (0.34, 0.12, 2.00), 'Int_Carpet', 0.05)             # 센터 터널
box('floor_rear_mid', (CX, 0.395, -1.05), (0.92, 0.05, 0.40), 'Int_Carpet', 0.01)
box('cargo_floor', (CX, 0.575, -1.55), (0.92, 0.05, 0.98), 'Int_Carpet', 0.012)            # 적재함 바닥(휠하우스 사이)
box('cargo_floor_tail', (CX, 0.575, -2.04), (1.56, 0.05, 0.22), 'Int_Carpet', 0.012)
box('cargo_edge', (CX, 0.60, -2.16), (1.50, 0.07, 0.08), 'Int_Trim', 0.015)
box('tailgate_trim', (CX, 0.90, -2.17), (1.46, 0.60, 0.04), 'Int_Dash', 0.02)             # 테일게이트 하부 트림
# ---------------- 휠하우스 라이너 (차체 도장 면을 가리는 어두운 내장) ----------------
for sgn in (-1, 1):
    xin = CX + sgn*0.438
    box(f'rear_arch_in_{sgn}', (xin, 0.64, -1.41), (0.055, 0.44, 0.90), 'Int_Liner', 0.01)
    box(f'rear_quarter_trim_{sgn}', (CX+sgn*0.815, 1.04, -1.50), (0.045, 0.34, 1.10), 'Int_Dash', 0.015)

# 후륜 휠하우스 상부(원통형 아치, 반경 약 .45, 중심 z -1.33): 도장 면을 가리는 어두운 아치 라이너(반원 쉘)
def arch_shell(name, zc, x0, x1, yc=0.43, r_in=0.462, r_out=0.488):
    pts = [(zc + r_out*math.cos(math.radians(a)), yc + r_out*math.sin(math.radians(a))) for a in range(0, 181, 12)]
    pts += [(zc + r_in*math.cos(math.radians(a)), yc + r_in*math.sin(math.radians(a))) for a in range(180, -1, -12)]
    return extrude_profile(name, pts, x0, x1, 'Int_Liner', 0.0)
for sgn in (-1, 1):
    xa, xb = (CX+0.47, CX+0.885) if sgn > 0 else (CX-0.885, CX-0.47)
    arch_shell(f'rear_arch_shell_{sgn}', -1.33, xa, xb)
# 도어 하단 쪽 차체 안쪽(전륜 휠하우스 뒤)
for sgn in (-1, 1):
    box(f'front_arch_back_{sgn}', (CX+sgn*0.66, 0.60, 1.14), (0.42, 0.40, 0.05), 'Int_Liner', 0.01)
# ---------------- 도어 패널 ----------------
for sgn in (-1, 1):
    xo = CX + sgn*0.815
    for nm, zc, L in (('f', 0.42, 1.08), ('r', -0.66, 0.64)):
        box(f'door_{nm}_{sgn}', (xo, 0.80, zc), (0.05, 0.72, L), 'Int_Dash', 0.02)         # 도어 패널
        box(f'door_{nm}_low_{sgn}', (xo-sgn*0.012, 0.56, zc), (0.06, 0.20, L-0.04), 'Int_Trim', 0.02)
        box(f'door_{nm}_cap_{sgn}', (xo, 1.19, zc), (0.075, 0.045, L), 'Int_Trim', 0.02)    # 윈도 벨트 트림
        box(f'door_{nm}_arm_{sgn}', (xo-sgn*0.055, 0.96, zc+(0.0 if nm=='r' else 0.05)), (0.10, 0.07, L*0.62), 'Int_Seat', 0.03)  # 팔걸이
        box(f'door_{nm}_handle_{sgn}', (xo-sgn*0.04, 1.06, zc-(0.22 if nm=='f' else 0.18)), (0.05, 0.04, 0.20), 'Int_Metal', 0.015)
        cyl(f'door_{nm}_spk_{sgn}', (xo-sgn*0.032, 0.62, zc+0.1), 0.065, 0.02, 'x', 'Int_Liner')
# 기둥 트림 (A / B / C) — 창 유리면이 위로 갈수록 안쪽으로 기울어(약 16°) 같은 기울기로 세워 외부로 튀어나오지 않게 함
def xs(y):  # 유리/루프 레일 안쪽면의 중심 기준 거리 - 여유
    return 0.84 - (y-1.30)*0.285 - 0.045
for sgn in (-1, 1):
    tilt = 16.0*sgn
    for nm, zc, w in (('B', -0.25, 0.17), ('C', -1.15, 0.13)):
        yc = 1.45; xo = CX + sgn*(xs(yc) - 0.03)
        box(f'pillar{nm}_up_{sgn}', (xo, yc, zc), (0.06, 0.52, w), 'Int_Dash', 0.012, rot=(0,0,tilt))
    box(f'pillarB_low_{sgn}', (CX+sgn*0.815, 0.82, -0.25), (0.05, 0.74, 0.17), 'Int_Dash', 0.012)
    box(f'pillarA_{sgn}', (CX+sgn*0.655, 1.435, 0.655), (0.045, 0.045, 0.54), 'Int_Dash', 0.008, rot=(37.5,0,9.0*sgn))
    box(f'sill_{sgn}', (CX+sgn*0.78, 0.45, 0.0), (0.12, 0.07, 2.00), 'Int_Trim', 0.015)       # 도어 실
# ---------------- 헤드라이너·선바이저 ----------------
box('headliner', (CX, 1.655, -0.78), (1.24, 0.03, 2.35), 'Int_Head', 0.012)
box('headliner_front', (CX, 1.62, 0.33), (1.36, 0.06, 0.12), 'Int_Dash', 0.02)
for sgn in (-1, 1):
    box(f'visor_{sgn}', (CX+sgn*0.40, 1.60, 0.30), (0.34, 0.03, 0.20), 'Int_Trim', 0.012, rot=(-8,0,0))
box('mirror_in', (CX, 1.54, 0.50), (0.22, 0.07, 0.045), 'Int_Dash', 0.02)
cyl('mirror_stem', (CX, 1.60, 0.52), 0.008, 0.12, 'y', 'Int_Metal', seg=8)
# ---------------- 대시보드(입체 프로파일) ----------------
dash = [(0.98,0.42),(1.10,0.42),(1.10,1.22),(0.98,1.225),(0.80,1.185),(0.66,1.12),(0.615,1.04),(0.66,0.95),(0.80,0.82),(0.90,0.62),(0.94,0.42)]
extrude_profile('dashboard', dash, CX-0.80, CX+0.80, 'Int_Dash', 0.015)
box('dash_pad_top', (CX, 1.205, 0.86), (1.50, 0.03, 0.45), 'Int_Trim', 0.015, rot=(-4,0,0))   # 상단 스티치 패드 느낌의 트림
box('cluster_hood', (CX+0.40, 1.225, 0.76), (0.40, 0.10, 0.17), 'Int_Dash', 0.03)           # 계기판 후드
box('cluster_screen', (CX+0.40, 1.185, 0.675), (0.31, 0.10, 0.012), 'Int_Screen', 0.004, rot=(-30,0,0))
box('center_screen', (CX, 1.275, 0.90), (0.40, 0.19, 0.03), 'Int_Screen', 0.012, rot=(-14,0,0))
box('center_screen_frame', (CX, 1.275, 0.905), (0.44, 0.22, 0.02), 'Int_Dash', 0.015, rot=(-14,0,0))
for i,xx in enumerate((-0.60,-0.37,0.37,0.60)):
    box(f'vent_{i}', (CX+xx, 1.08, 0.62), (0.15, 0.04, 0.025), 'Int_Metal', 0.008)
box('vent_center', (CX, 1.10, 0.66), (0.30, 0.04, 0.03), 'Int_Metal', 0.008)
box('center_stack', (CX, 0.84, 0.70), (0.28, 0.46, 0.16), 'Int_Trim', 0.035)                # 센터 스택(공조)
for i in range(3): cyl(f'knob_{i}', (CX-0.08+i*0.08, 0.90, 0.615), 0.022, 0.03, 'z', 'Int_Metal', seg=16)
box('glovebox', (CX-0.40, 0.88, 0.625), (0.52, 0.20, 0.04), 'Int_Trim', 0.02)
# ---------------- 센터 콘솔 ----------------
box('console', (CX, 0.64, 0.18), (0.21, 0.34, 1.10), 'Int_Trim', 0.04)                       # z -0.37..0.73
box('console_top', (CX, 0.815, 0.12), (0.19, 0.02, 0.70), 'Int_Dash', 0.01)
box('armrest', (CX, 0.865, -0.17), (0.22, 0.085, 0.32), 'Int_Seat', 0.035)                    # 팔걸이/수납
box('shifter_base', (CX, 0.83, 0.43), (0.12, 0.04, 0.16), 'Int_Metal', 0.015)
cyl('shifter_knob', (CX, 0.90, 0.43), 0.032, 0.09, 'y', 'Int_Seat', seg=16)
for i, zc in enumerate((0.02, -0.08)): cyl(f'cup_{i}', (CX, 0.822, zc), 0.036, 0.012, 'y', 'Int_Liner', seg=18)
# ---------------- 스티어링 휠 + 컬럼 (운전석 = 차량 좌측 +x) ----------------
SX, SY, SZ = CX+0.42, 1.00, 0.86
phi = math.radians(26); n3 = mu.Vector((0, math.sin(phi), -math.cos(phi)))
nb = M @ n3
rotq = mu.Vector((0,0,1)).rotation_difference(nb)
def align(o): o.rotation_mode='QUATERNION'; o.rotation_quaternion = rotq
bpy.ops.mesh.primitive_torus_add(major_radius=0.175, minor_radius=0.021, major_segments=44, minor_segments=14, location=P(SX,SY,SZ))
sw = bpy.context.active_object; sw.name='steering_rim'; align(sw); bpy.ops.object.transform_apply(rotation=True, location=False); finish(sw,'Int_Seat')
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.058, depth=0.05, location=P(SX,SY,SZ))
hub = bpy.context.active_object; hub.name='steering_hub'; align(hub); bpy.ops.object.transform_apply(rotation=True, location=False); finish(hub,'Int_Dash',0.01)
for k, ang in enumerate((0, 140, 220)):                                                     # 스포크 3개
    a = math.radians(ang); d3 = mu.Vector((math.cos(a), 0, 0)); 
    # 휠 평면 안의 방향: x축과 (n×x)
    u = mu.Vector((1,0,0)); v = n3.cross(u).normalized()
    dirv = u*math.cos(a) + v*math.sin(a)
    c = mu.Vector((SX,SY,SZ)) + dirv*0.115
    bpy.ops.mesh.primitive_cube_add(size=1); sp = bpy.context.active_object; sp.name=f'spoke_{k}'
    sp.scale = (0.12, 0.03, 0.04); bpy.ops.object.transform_apply(scale=True)
    # bl 좌표계에서 X축을 dir 로 정렬 후 면 법선 정렬
    db = M @ dirv; q1 = mu.Vector((1,0,0)).rotation_difference(db)
    sp.rotation_mode='QUATERNION'; sp.rotation_quaternion = q1
    sp.location = P(*c); bpy.ops.object.transform_apply(rotation=True, location=False); finish(sp,'Int_Dash',0.008)
col_c = mu.Vector((SX, SY-0.07, SZ+0.17))
cyl('steering_column', tuple(col_c), 0.035, 0.34, 'y', 'Int_Dash', rot=(-64,0,0), seg=14)   # 컬럼(대시 쪽으로 기울어짐)
box('column_cover', (SX, 0.86, 0.86), (0.18, 0.18, 0.18), 'Int_Dash', 0.03)
for i, (xx, w) in enumerate(((0.40,0.09),(0.52,0.07),(0.28,0.05))):                         # 페달
    box(f'pedal_{i}', (CX+xx+0.0, 0.52, 0.93), (w, 0.012, 0.11), 'Int_Metal', 0.004, rot=(-30,0,0))
# ---------------- 시트 ----------------
def seat(tag, x, z0, front=True):
    w = 0.52
    box(f'{tag}_base', (x, 0.475, z0), (0.40, 0.11, 0.44), 'Int_Liner', 0.02)
    box(f'{tag}_cushion', (x, 0.60, z0), (w, 0.15, 0.58), 'Int_Seat', 0.05, sub=1)
    for s in (-1,1): box(f'{tag}_cush_bol{s}', (x+s*0.255, 0.645, z0-0.02), (0.075, 0.12, 0.52), 'Int_Seat', 0.04, sub=1)
    th = -12.0
    base_y, base_z = 0.64, z0-0.27
    L = 0.70
    cy = base_y + L/2*math.cos(math.radians(abs(th))); cz = base_z - L/2*math.sin(math.radians(abs(th)))
    box(f'{tag}_back', (x, cy, cz), (w, L, 0.13), 'Int_Seat', 0.05, rot=(th,0,0), sub=1)
    for s in (-1,1): box(f'{tag}_back_bol{s}', (x+s*0.265, cy-0.01, cz+0.03), (0.07, L-0.06, 0.15), 'Int_Seat', 0.04, rot=(th,0,0), sub=1)
    ty = base_y + (L+0.12)*math.cos(math.radians(12)); tz = base_z - (L+0.12)*math.sin(math.radians(12))
    box(f'{tag}_head', (x, ty, tz), (0.27, 0.17, 0.11), 'Int_Seat', 0.05, rot=(th,0,0), sub=1)
    for s in (-1,1): cyl(f'{tag}_post{s}', (x+s*0.07, ty-0.12, tz+0.012), 0.011, 0.10, 'y', 'Int_Metal', rot=(th,0,0), seg=8)
seat('seatL', CX+0.42, 0.24); seat('seatR', CX-0.42, 0.24)
# 뒷좌석 벤치(3인) — 쿠션은 휠하우스(z -0.94) 앞에 두고 등받이는 그 위로
box('rear_base', (CX, 0.47, -0.68), (1.30, 0.10, 0.44), 'Int_Liner', 0.02)
box('rear_cushion', (CX, 0.60, -0.69), (1.36, 0.14, 0.48), 'Int_Seat', 0.05, sub=1)
th=-10.0; bz=-0.875; by=0.64; L=0.66
box('rear_back', (CX, by+L/2*math.cos(math.radians(10)), bz-L/2*math.sin(math.radians(10))), (1.36, L, 0.12), 'Int_Seat', 0.05, rot=(th,0,0), sub=1)
for k, xx in enumerate((-0.45, 0.0, 0.45)):
    box(f'rear_head{k}', (CX+xx, by+(L+0.11)*math.cos(math.radians(10)), bz-(L+0.11)*math.sin(math.radians(10))), (0.24, 0.15, 0.10), 'Int_Seat', 0.04, rot=(th,0,0), sub=1)
box('rear_arm_div', (CX+0.23, 0.78, -0.69), (0.012, 0.10, 0.40), 'Int_Trim', 0.004)
# ---------------- 엔진룸 차폐 ----------------
box('firewall', (CX, 0.72, 1.14), (0.88, 0.60, 0.04), 'Int_Liner', 0.01)                    # 격벽(대시 뒤)
box('engine_block', (CX, 0.72, 1.70), (0.74, 0.42, 0.90), 'Int_Metal', 0.05)                 # 엔진
box('engine_cover', (CX, 0.98, 1.70), (0.62, 0.06, 0.72), 'Int_Liner', 0.03)
for s in (-1,1):
    box(f'engine_side_{s}', (CX+s*0.30, 0.76, 1.72), (0.12, 0.34, 0.80), 'Int_Liner', 0.03)
    cyl(f'strut_{s}', (CX+s*0.37, 0.96, 1.40), 0.05, 0.12, 'y', 'Int_Metal', seg=14)
box('radiator', (CX, 0.76, 2.16), (0.92, 0.46, 0.07), 'Int_Liner', 0.01)
box('baffle', (CX, 1.015, 1.68), (0.86, 0.02, 1.08), 'Int_Carpet', 0.008)                     # 후드 아래 차폐 패널
box('engine_floor', (CX, 0.50, 1.68), (0.88, 0.05, 1.10), 'Int_Liner', 0.01)
bpy.ops.object.select_all(action='DESELECT')
for o in OBJS: o.select_set(True)
bpy.context.view_layer.objects.active = OBJS[0]
tris = 0
for o in OBJS:
    me = o.data; me.calc_loop_triangles(); tris += len(me.loop_triangles)
print('INTERIOR objects', len(OBJS), 'tris', tris)
bpy.ops.export_scene.gltf(filepath='/home/claude/int/interior.glb', export_format='GLB', export_yup=True, export_apply=False,
    export_materials='EXPORT', export_image_format='NONE', export_texcoords=False, export_normals=True, export_cameras=False, export_lights=False, use_selection=True)
