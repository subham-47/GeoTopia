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


def fbm_ridged(p, octaves=5, lacunarity=2.18, gain=0.52, sharpness=2.0):
    val = 0.0
    amp = 0.5
    freq = 1.0
    for _ in range(octaves):
        n = max(0.0, 1.0 - abs(noise.noise(p * freq)))
        val += (n ** sharpness) * amp
        freq *= lacunarity
        amp *= gain
    return val


def fbm_standard(p, octaves=4, lacunarity=2.05, gain=0.5):
    val = 0.0
    amp = 0.5
    freq = 1.0
    for _ in range(octaves):
        val += noise.noise(p * freq) * amp
        freq *= lacunarity
        amp *= gain
    return val


def smax(a, b, k=0.22):
    h = clamp(0.5 + 0.5 * (b - a) / k)
    return a * (1.0 - h) + b * h + k * h * (1.0 - h)


def compute_z(x, y, mode):
    r_raw = math.hypot(x, y)

    if mode == "iceberg":
        # Domain warp for natural glacial fracture lines
        wx = x + fbm_standard(Vector((x * 0.52, y * 0.52, 1.4)), octaves=3) * 0.26
        wy = y + fbm_standard(Vector((x * 0.52, y * 0.52, 5.1)), octaves=3) * 0.26

        # Primary jagged pinnacle + stepped right ice shelf + left buttress
        pinnacle = 2.70 * math.exp(-(((wx + 0.52) / 1.08) ** 2 + (wy / 0.92) ** 2))
        shelf_mask = smoothstep(-0.35, 0.30, wx) * smoothstep(2.50, 1.92, wx) * smoothstep(1.38, 0.52, abs(wy + 0.12))
        shelf_step = 1.42 - 0.24 * wx - 0.18 * smoothstep(0.55, 0.85, wx)
        shelf = max(0.0, shelf_step) * shelf_mask
        buttress = 1.62 * math.exp(-(((wx + 1.52) / 0.68) ** 2 + ((wy - 0.14) / 0.82) ** 2))

        base = max(pinnacle, shelf, buttress)

        # Larger blocky glacial fractures + crisp vertical erosion channels
        macro_fracture = fbm_ridged(Vector((wx * 0.95, wy * 0.95, 0.8)), octaves=5, sharpness=2.4)
        vertical_channels = fbm_ridged(Vector((wx * 3.1, wy * 1.6, 3.4)), octaves=4, sharpness=2.8) * 0.22
        terracing = math.sin(base * 5.2 + macro_fracture * 1.8) * 0.045 * smoothstep(0.3, 1.6, base)

        footprint = smoothstep(2.78, 1.82, math.hypot(wx * 0.78, wy * 1.12))
        z = (base * (0.62 + 0.50 * macro_fracture) + vertical_channels * base + terracing) * footprint - 0.10
        return max(-0.08, z)

    if mode == "massif":
        # Monumental, broad-shouldered multi-ridge alpine range (NO narrow needle spire)
        wx = x + fbm_standard(Vector((x * 0.44, y * 0.44, 2.3)), octaves=3) * 0.34
        wy = y + fbm_standard(Vector((x * 0.44, y * 0.44, 7.9)), octaves=3) * 0.34
        r = math.hypot(wx, wy)

        # 1. Low-frequency mass: broad pyramidal summit + 3 asymmetric secondary peaks + uneven connecting saddles
        p1_d = math.hypot((wx + 0.18) * 0.92, (wy + 0.06) * 1.08)
        summit_main = 2.28 * math.exp(-((p1_d / 1.48) ** 1.48))

        p2_d = math.hypot((wx - 1.24) * 0.98, (wy - 0.26) * 1.04)
        peak_east = 1.84 * math.exp(-((p2_d / 1.22) ** 1.52))

        p3_d = math.hypot((wx + 1.54) * 0.95, (wy + 0.34) * 1.08)
        peak_west = 1.56 * math.exp(-((p3_d / 1.18) ** 1.52))

        p4_d = math.hypot((wx - 1.85) * 0.94, (wy + 0.98) * 1.02)
        peak_rear = 1.34 * math.exp(-((p4_d / 1.28) ** 1.50))

        # Connecting saddles / cols so peaks form a cohesive range rather than isolated cones
        col_east = 1.08 * math.exp(-abs((wy - 0.08) - 0.22 * (wx - 0.55)) * 2.1) * smoothstep(1.35, 0.15, abs(wx - 0.52))
        col_west = 0.94 * math.exp(-abs((wy + 0.18) + 0.20 * (wx + 0.85)) * 2.2) * smoothstep(1.25, 0.15, abs(wx + 0.86))

        mass = smax(summit_main, peak_east, 0.28)
        mass = smax(mass, peak_west, 0.28)
        mass = smax(mass, peak_rear, 0.26)
        mass = smax(mass, max(col_east, col_west), 0.22)

        # Broaden upper shoulders slightly for monumental geological weight
        shoulder_broad = 0.22 * smoothstep(0.65, 1.55, mass) * (1.0 - smoothstep(1.95, 2.35, mass))
        mass += shoulder_broad

        # 2. Medium-frequency ridges: 4 radiating arêtes + 2 carved glacial cirques/bowls
        a1 = math.exp(-abs((wx + 0.18) * 0.72 + (wy + 0.06) * 0.69 - 0.16 * math.sin(wx * 1.2)) * 2.4) * math.exp(-p1_d * 0.42)
        a2 = math.exp(-abs((wx + 0.18) * 0.78 - (wy + 0.06) * 0.62 + 0.12 * math.cos(wy * 1.3)) * 2.6) * math.exp(-p1_d * 0.48)
        a3 = math.exp(-abs((wx - 1.24) * 0.55 + (wy - 0.26) * 0.83) * 2.5) * math.exp(-p2_d * 0.52)
        a4 = math.exp(-abs((wx + 1.54) * 0.84 - (wy + 0.34) * 0.54) * 2.7) * math.exp(-p3_d * 0.56)
        aretes = (a1 * 0.42 + a2 * 0.34 + a3 * 0.30 + a4 * 0.26) * smoothstep(0.28, 1.25, mass)

        cirque_a = 0.44 * math.exp(-(math.hypot(wx - 0.45, wy + 0.62) ** 2) / 0.42)
        cirque_b = 0.36 * math.exp(-(math.hypot(wx + 0.86, wy - 0.58) ** 2) / 0.38)

        # 3. High-frequency restrained escarpments + undulating rocky talus aprons
        ridged_macro = fbm_ridged(Vector((wx * 0.92, wy * 0.92, 4.2)), octaves=4, sharpness=2.0)
        fracture_detail = fbm_ridged(Vector((wx * 2.15, wy * 2.15, 8.7)), octaves=4, sharpness=2.2) * 0.15
        talus_var = 0.70 + 0.30 * fbm_standard(Vector((wx * 1.3, wy * 1.3, 11.4)), octaves=3)
        talus = 0.42 * smoothstep(3.05, 1.35, r) * smoothstep(0.60, 1.55, r) * talus_var
        lower_undul = 0.14 * fbm_standard(Vector((wx * 0.85, wy * 0.85, 6.1)), octaves=3) * smoothstep(2.95, 1.4, r)

        raw = mass + aretes - cirque_a - cirque_b
        z = max(0.0, raw) * (0.76 + 0.36 * ridged_macro) + fracture_detail * smoothstep(0.42, 1.75, raw) + talus + lower_undul

        # Asymmetric skirt fade so base edge never forms a flat circular ring
        edge_warp = fbm_standard(Vector((x * 0.7, y * 0.7, 9.2)), octaves=2) * 0.22
        edge_fade = smoothstep(3.18, 2.18, r_raw + edge_warp)
        return max(0.0, z * edge_fade)

    if mode == "volcano":
        # Asymmetric stratovolcano with flank warp
        wx = x + fbm_standard(Vector((x * 0.60, y * 0.60, 3.1)), octaves=3) * 0.24
        wy = y + fbm_standard(Vector((x * 0.60, y * 0.60, 6.4)), octaves=3) * 0.24
        r = math.hypot(wx, wy)
        theta = math.atan2(wy, wx)

        # Concave volcanic edifice + slight parasitic flank shoulder
        edifice = 2.68 / (1.0 + 0.40 * (r ** 1.62))
        parasitic = 0.62 * math.exp(-math.hypot(wx - 1.35, wy + 0.55) * 1.35)

        # Irregular jagged crater rim (not a perfect circle)
        rim_noise = 0.16 * fbm_standard(Vector((math.cos(theta) * 1.8, math.sin(theta) * 1.8, 1.2)), octaves=3)
        crater_r = 0.58 + rim_noise
        crater = (1.0 - (r / crater_r) ** 2) * 0.82 if r < crater_r else 0.0

        # Collapsed breach on front-right rim + main lava channel following topography
        d_theta_breach = math.atan2(math.sin(theta + 1.05), math.cos(theta + 1.05))
        breach_mask = math.exp(-(d_theta_breach * d_theta_breach) / 0.11) * smoothstep(0.22, 0.52, r) * smoothstep(2.45, 0.85, r)
        breach = 0.44 * breach_mask

        # Secondary radial lava/erosion channels + fractured basalt ridges
        radial_ridges = fbm_ridged(Vector((math.cos(theta) * 2.8, math.sin(theta) * 2.8, r * 0.72)), octaves=4, sharpness=2.5)
        lava_channels = (1.0 - radial_ridges) * 0.28 * smoothstep(0.48, 1.15, r) * smoothstep(2.90, 1.55, r)
        basalt_crag = fbm_ridged(Vector((wx * 1.8, wy * 1.8, 5.5)), octaves=4, sharpness=2.4) * 0.22 * smoothstep(0.25, 1.4, edifice)

        z = edifice + parasitic + basalt_crag - crater - breach - lava_channels
        edge_fade = smoothstep(3.18, 2.32, r_raw)
        return z * edge_fade


# Single shared 160x160 triangulated grid for all 3 morph targets
bpy.ops.mesh.primitive_grid_add(x_subdivisions=160, y_subdivisions=160, size=6.6)
obj = bpy.context.active_object
obj.name = "geotopia_hero"

bm = bmesh.new()
bm.from_mesh(obj.data)
bmesh.ops.triangulate(bm, faces=bm.faces[:], quad_method='BEAUTY', ngon_method='BEAUTY')
bm.to_mesh(obj.data)
bm.free()

bpy.ops.object.shade_smooth()

sk_basis = obj.shape_key_add(name="Basis", from_mix=False)
sk_massif = obj.shape_key_add(name="massif", from_mix=False)
sk_volcano = obj.shape_key_add(name="volcano", from_mix=False)

for i, v in enumerate(obj.data.vertices):
    x, y = v.co.x, v.co.y
    sk_basis.data[i].co.z = compute_z(x, y, "iceberg")
    sk_massif.data[i].co.z = compute_z(x, y, "massif")
    sk_volcano.data[i].co.z = compute_z(x, y, "volcano")

obj.data.update()

out_path = os.path.join(OUT_DIR, "geotopia_hero.glb")
bpy.ops.export_scene.gltf(
    filepath=out_path,
    use_selection=True,
    export_format='GLB',
    export_morph=True,
    export_morph_normal=True,
    export_draco_mesh_compression_enable=False,
)
print(f"Exported upgraded 160x160 morph hero: {out_path}")
