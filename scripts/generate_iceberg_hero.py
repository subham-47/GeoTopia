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


def fbm_ridged(p, octaves=5, lacunarity=2.15, gain=0.52):
    val = 0.0
    amp = 0.5
    freq = 1.0
    for _ in range(octaves):
        n = 1.0 - abs(noise.noise(p * freq))
        val += (n * n) * amp
        freq *= lacunarity
        amp *= gain
    return val


bpy.ops.mesh.primitive_grid_add(x_subdivisions=150, y_subdivisions=150, size=6.8)
obj = bpy.context.active_object
obj.name = "iceberg_hero"

bm = bmesh.new()
bm.from_mesh(obj.data)
bmesh.ops.triangulate(bm, faces=bm.faces[:], quad_method='BEAUTY', ngon_method='BEAUTY')

for v in bm.verts:
    x, y = v.co.x, v.co.y
    wx = x + noise.noise(Vector((x * 0.55, y * 0.55, 1.4))) * 0.22
    wy = y + noise.noise(Vector((x * 0.55, y * 0.55, 5.1))) * 0.22

    # Broad, asymmetric iceberg mass (NOT a narrow cone):
    # 1. Tall sheared left-center pinnacle
    pinnacle = 2.65 * math.exp(-(((wx + 0.55) / 1.15) ** 2 + (wy / 0.95) ** 2))
    # 2. Stepped tabular right plateau/shelf ending in a steep cliff
    plateau_mask = smoothstep(-0.4, 0.35, wx) * smoothstep(2.45, 1.95, wx) * smoothstep(1.35, 0.55, abs(wy + 0.1))
    plateau = (1.45 - 0.25 * wx) * plateau_mask
    # 3. Craggy left buttress
    buttress = 1.55 * math.exp(-(((wx + 1.55) / 0.72) ** 2 + ((wy - 0.15) / 0.85) ** 2))

    # Quantize/step the upper profile slightly so it reads as fractured ice blocks, not soft hills
    base = max(pinnacle, plateau, buttress)
    cleavage = fbm_ridged(Vector((wx * 1.15, wy * 1.15, 0.8)), octaves=5)
    vertical_shear = fbm_ridged(Vector((wx * 2.8, wy * 2.2, 3.1)), octaves=3) * 0.18

    # Steep outer drop-off so the iceberg meets the ocean as a solid cliff, not a gentle beach
    footprint = smoothstep(2.75, 1.85, math.hypot(wx * 0.78, wy * 1.12))
    z = (base * (0.64 + 0.48 * cleavage) + vertical_shear * base) * footprint - 0.10

    if z < -0.08:
        z = -0.08

    v.co.z = z

bm.to_mesh(obj.data)
bm.free()

bpy.ops.object.shade_smooth()

out_path = os.path.join(OUT_DIR, "iceberg_hero.glb")
obj.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=out_path,
    use_selection=True,
    export_format='GLB',
    export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=6,
)
print(f"Exported: {out_path}")
