import bpy
import bmesh
import math
import os
from mathutils import Vector, noise

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "public", "models"))
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def setup_cycles_bake():
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 24
    scene.render.bake.use_selected_to_active = True
    scene.render.bake.cage_extrusion = 0.25
    scene.render.bake.margin = 8


def create_organic_grid(name, size=6.2, cuts=150):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=cuts, y_subdivisions=cuts, size=size)
    obj = bpy.context.active_object
    obj.name = name
    # Triangulate with beauty method to kill regular quad grid lines
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.triangulate(bm, faces=bm.faces[:], quad_method='BEAUTY', ngon_method='BEAUTY')
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def fbm_ridged(p, octaves=4, lacunarity=2.1, gain=0.5):
    val = 0.0
    amp = 0.5
    freq = 1.0
    for _ in range(octaves):
        n = 1.0 - abs(noise.noise(p * freq))
        val += (n * n) * amp
        freq *= lacunarity
        amp *= gain
    return val


def sculpt_mesh(obj, mode):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    for v in bm.verts:
        x, y = v.co.x, v.co.y
        # Subtle domain warp so ridges never align with X/Y axes
        wx = x + noise.noise(Vector((x * 0.7, y * 0.7, 1.1))) * 0.22
        wy = y + noise.noise(Vector((x * 0.7, y * 0.7, 4.3))) * 0.22
        r = math.hypot(wx, wy)
        theta = math.atan2(wy, wx)

        if mode == "iceberg":
            # Organic fractured glacial monolith with asymmetric spires & shelf
            env = max(0.0, 1.0 - (r / 2.65) ** 1.7)
            spire1 = 1.95 * math.exp(-math.hypot(wx + 0.3, wy - 0.1) * 0.95)
            spire2 = 1.25 * math.exp(-math.hypot(wx - 0.95, wy + 0.35) * 1.15)
            fracture = fbm_ridged(Vector((wx * 0.95, wy * 0.95, 2.3)), octaves=4)
            z = (spire1 + spire2) * (0.55 + 0.65 * fracture) * env - 0.25

        elif mode == "massif":
            # Dramatic Alpine/Fuji horn with carved glacial cirques & layered foothills
            r1 = math.hypot(wx + 0.25, wy)
            r2 = math.hypot(wx - 1.35, wy + 0.2)
            r3 = math.hypot(wx + 1.45, wy - 0.45)
            horn = 2.75 * math.exp(-r1 * 0.76)
            shoulder = 1.55 * math.exp(-r2 * 1.05) + 0.95 * math.exp(-r3 * 1.2)
            arete = fbm_ridged(Vector((wx * 0.85, wy * 0.85, 0.7)), octaves=5)
            erosion = noise.turbulence_vector(Vector((wx * 1.6, wy * 1.6, 0.0)), 4, False).x * 0.16
            z = (horn + shoulder) * (0.52 + 0.68 * arete) + erosion * math.exp(-r * 0.4)

        elif mode == "volcano":
            # Steep stratovolcano + clean fractured caldera + radial barrancos
            cone = 2.55 * math.exp(-r * 0.62)
            if r < 0.68:
                cone -= (1.0 - (r / 0.68) ** 2) * 0.72
            rim_band = math.exp(-((r - 0.68) ** 2) / 0.035)
            rim_jagged = (
                math.sin(theta * 3.0 + 0.6) * 0.13
                + noise.noise(Vector((math.cos(theta) * 2.2, math.sin(theta) * 2.2, 1.5))) * 0.14
            ) * rim_band
            barranco = fbm_ridged(Vector((theta * 3.2, r * 1.35, 0.4)), octaves=4) * 0.22 * min(1.0, r / 0.75)
            z = cone + rim_jagged - barranco

        edge_fade = max(0.0, min(1.0, (2.98 - r) / 0.65))
        v.co.z = z * edge_fade

    bm.to_mesh(obj.data)
    bm.free()
    bpy.ops.object.shade_smooth()


def bake_and_export(mode):
    clear_scene()
    setup_cycles_bake()

    hi = create_organic_grid(f"{mode}_hi", size=6.2, cuts=150)
    sculpt_mesh(hi, mode)

    lo = hi.copy()
    lo.data = hi.data.copy()
    lo.name = mode
    bpy.context.collection.objects.link(lo)

    dec = lo.modifiers.new("Decimate", 'DECIMATE')
    dec.ratio = 0.62
    bpy.context.view_layer.objects.active = lo
    bpy.ops.object.modifier_apply(modifier="Decimate")

    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=66.0, island_margin=0.02)
    bpy.ops.object.mode_set(mode='OBJECT')

    mat = bpy.data.materials.new(name=f"{mode}_mat")
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    lo.data.materials.append(mat)

    # 1. Bake 2K Normal Map
    norm_img = bpy.data.images.new(f"{mode}_normal", width=2048, height=2048)
    norm_img.colorspace_settings.name = 'Non-Color'
    norm_tex = nodes.new('ShaderNodeTexImage')
    norm_tex.image = norm_img
    nodes.active = norm_tex

    hi.select_set(True)
    lo.select_set(True)
    bpy.context.view_layer.objects.active = lo
    bpy.ops.object.bake(type='NORMAL')

    # 2. Bake 2K Ambient Occlusion (AO) Map for deep natural crevices
    ao_img = bpy.data.images.new(f"{mode}_ao", width=1024, height=1024)
    ao_img.colorspace_settings.name = 'Non-Color'
    ao_tex = nodes.new('ShaderNodeTexImage')
    ao_tex.image = ao_img
    nodes.active = ao_tex
    bpy.ops.object.bake(type='AO')

    # Wire Normal + AO into glTF-compatible Principled BSDF
    norm_map = nodes.new('ShaderNodeNormalMap')
    links.new(norm_tex.outputs['Color'], norm_map.inputs['Color'])
    links.new(norm_map.outputs['Normal'], bsdf.inputs['Normal'])

    # glTF exporter reads AO from a dedicated glTF Material Output or Base Color multiply
    gltf_out = nodes.new('ShaderNodeGroup')
    links.new(ao_tex.outputs['Color'], bsdf.inputs['Base Color'])

    norm_img.pack()
    ao_img.pack()
    hi.select_set(False)
    lo.select_set(True)

    out_path = os.path.join(OUT_DIR, f"{mode}.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        use_selection=True,
        export_format='GLB',
        export_image_format='WEBP',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"Exported: {out_path}")


for hero in ["iceberg", "massif", "volcano"]:
    bake_and_export(hero)
