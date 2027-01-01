import bpy
import bmesh
import math
import os
from mathutils import Vector, noise

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "public", "models"))
os.makedirs(OUT_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)


def clamp(v, lo=0.0, hi=1.0):
    return max(lo, min(hi, v))


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0))
    return t * t * (3.0 - 2.0 * t)


def fbm_ridged(p, octaves=4, lacunarity=2.15, gain=0.5):
    val = 0.0
    amp = 0.5
    freq = 1.0
    for _ in range(octaves):
        n = 1.0 - abs(noise.noise(p * freq))
        val += (n * n) * amp
        freq *= lacunarity
        amp *= gain
    return val


# 1. Start from a high-density 3D solid box (NOT a 2D heightmap)
bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
obj = bpy.context.active_object
obj.name = "iceberg_arch"
obj.scale = (4.8, 2.2, 3.2)
bpy.ops.object.transform_apply(scale=True)

sub = obj.modifiers.new("Subsurf", 'SUBSURF')
sub.subdivision_type = 'SIMPLE'
sub.levels = 5
sub.render_levels = 5
bpy.ops.object.modifier_apply(modifier="Subsurf")

# 2. Sculpt silhouette: tall jagged left spire + sloping right wing + smooth wave-cut waterline notch
bm = bmesh.new()
bm.from_mesh(obj.data)

for v in bm.verts:
    x, y, z = v.co.x, v.co.y, v.co.z
    # Shift bottom to z = -0.15 so waterline sits cleanly at z = 0.0
    z += 1.45

    # Horizontal profile: tall spire on left (x ~ -0.7), sloping right wing (x > 0.2)
    spire = 2.95 * math.exp(-((x + 0.65) ** 2) / 1.15)
    wing = 1.55 * smoothstep(2.45, 0.0, x) * smoothstep(-1.4, 0.1, x)
    left_shoulder = 1.25 * math.exp(-((x + 1.65) ** 2) / 0.55)
    max_h = max(spire, wing, left_shoulder)

    # Taper thickness in Y toward the top ridge so it reads as a sharp glacial fin
    h_frac = clamp(z / max(0.35, max_h))
    y_taper = 1.0 - 0.72 * (h_frac ** 1.2)
    y *= y_taper

    # Clamp top vertices to the asymmetric spire + wing silhouette
    if z > max_h:
        z = max_h - abs(noise.noise(Vector((x * 1.4, y * 1.4, 0.5)))) * 0.12

    # Smooth wave-cut waterline notch (z between 0.05 and 0.62) — iconic curved undercut
    notch_band = math.exp(-((z - 0.30) ** 2) / 0.038)
    notch_depth = 0.34 * notch_band
    if abs(y) > 0.05:
        y -= math.copysign(notch_depth, y)
    if abs(x) > 0.4:
        x -= math.copysign(notch_depth * 0.45, x)

    # Sharp vertical/diagonal glacial fractures strictly ABOVE the smooth waterline notch
    above_notch = smoothstep(0.52, 0.85, z)
    if above_notch > 0.001:
        p_frac = Vector((x * 1.35 + z * 0.25, y * 1.8, z * 0.65))
        fracture = (fbm_ridged(p_frac, octaves=4) - 0.48) * 0.52 * above_notch
        # Push along outward XY direction for crisp chiseled cliffs
        d_xy = math.hypot(x, y) + 1e-5
        x += (x / d_xy) * fracture * 0.45
        y += (y / d_xy) * fracture * 0.85
        z += fracture * 0.28

    # Flatten bottom cleanly below waterline
    if z < -0.12:
        z = -0.12

    v.co = Vector((x, y, z))

bm.to_mesh(obj.data)
bm.free()

# 3. Boolean-carve the sea arch right through the lower center (x ~ 0.18, z ~ 0.22)
bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.42, depth=5.0, location=(0.18, 0.0, 0.22), rotation=(math.radians(90), 0, 0))
cutter = bpy.context.active_object
cutter.scale = (1.15, 0.92, 1.0)
bpy.ops.object.transform_apply(scale=True)

# Slightly roughen arch ceiling so it looks naturally eroded
bm_c = bmesh.new()
bm_c.from_mesh(cutter.data)
for v in bm_c.verts:
    v.co.x += noise.noise(v.co * 2.5) * 0.06
    v.co.z += noise.noise(v.co * 2.5 + Vector((3.1, 0, 0))) * 0.06
bm_c.to_mesh(cutter.data)
bm_c.free()

bool_mod = obj.modifiers.new("ArchCut", 'BOOLEAN')
bool_mod.operation = 'DIFFERENCE'
bool_mod.solver = 'EXACT'
bool_mod.object = cutter
bpy.context.view_layer.objects.active = obj
bpy.ops.object.modifier_apply(modifier="ArchCut")
bpy.data.objects.remove(cutter, do_unlink=True)

# 4. Voxel remesh + clean decimate for watertight manifold geometry with crisp edges
remesh = obj.modifiers.new("Remesh", 'REMESH')
remesh.mode = 'VOXEL'
remesh.voxel_size = 0.045
bpy.ops.object.modifier_apply(modifier="Remesh")

dec = obj.modifiers.new("Decimate", 'DECIMATE')
dec.ratio = 0.45
bpy.ops.object.modifier_apply(modifier="Decimate")

bpy.ops.object.shade_smooth()

# 5. Export standalone Draco-compressed GLB
out_path = os.path.join(OUT_DIR, "iceberg_arch.glb")
obj.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=out_path,
    use_selection=True,
    export_format='GLB',
    export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=6,
)
print(f"Exported: {out_path}")
