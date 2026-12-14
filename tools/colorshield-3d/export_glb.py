import bpy,sys
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1])
for n in ('Cylinder','Cylinder.001'):
    bpy.data.objects.remove(bpy.data.objects[n],do_unlink=True)
ob=bpy.data.objects['Mercedes Benz GLS 580']
bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob
bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
me=ob.data
print('loop tris',sum(len(p.vertices)-2 for p in me.polygons))
# drop empty material slots
used={p.material_index for p in me.polygons}
bpy.ops.object.material_slot_remove_unused()
print('slots',[m.name for m in me.materials])
# strip images/texture refs: set simple principled
for m in me.materials:
    m.use_nodes=True
    for n in list(m.node_tree.nodes):
        if n.type=='TEX_IMAGE':m.node_tree.nodes.remove(n)
import os
bpy.ops.export_scene.gltf(filepath='/home/claude/cs/gls_full.glb',export_format='GLB',use_selection=True,export_apply=False,export_yup=True,export_materials='EXPORT',export_image_format='NONE',export_texcoords=False,export_normals=True,export_cameras=False,export_lights=False)
print('size',os.path.getsize('/home/claude/cs/gls_full.glb'))
