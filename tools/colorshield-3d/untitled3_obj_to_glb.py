import bpy,os
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.obj_import(filepath='/home/claude/obj3/untitled3.obj')
for o in list(bpy.data.objects):
    if o.name=='Circle_Circle.001': bpy.data.objects.remove(o,do_unlink=True)   # 109 단위 크기 배경 돔
for m in bpy.data.materials:
    m.use_nodes=True
bpy.ops.export_scene.gltf(filepath='/home/claude/obj3/full.glb',export_format='GLB',export_yup=True,export_materials='EXPORT',export_image_format='NONE',export_texcoords=False,export_normals=True,export_cameras=False,export_lights=False)
print('size',os.path.getsize('/home/claude/obj3/full.glb'))
