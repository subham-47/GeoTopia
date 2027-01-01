import bpy
import bmesh
import math
import os
import random
from mathutils import Vector, Matrix

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "public", "models"))
os.makedirs(OUT_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(42)


def make_vc_material(name, roughness=0.62):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness
    vc = nt.nodes.new("ShaderNodeVertexColor")
    vc.layer_name = "Col"
    nt.links.new(vc.outputs["Color"], bsdf.inputs["Base Color"])
    return mat


mat_flora = make_vc_material("FloraVCMat", roughness=0.58)
mat_pine = make_vc_material("PineVCMat", roughness=0.85)


def paint_faces(bm, faces, rgba):
    col_layer = bm.loops.layers.color.get("Col") or bm.loops.layers.color.new("Col")
    for f in faces:
        for loop in f.loops:
            loop[col_layer] = rgba


def add_curved_stem(bm, height, bend_x, bend_y, r_base, color):
    segs, sides = 6, 5
    rings = []
    for s in range(segs + 1):
        t = s / segs
        z = t * height
        cx, cy = bend_x * (t * t), bend_y * (t * t)
        r = r_base * (1.0 - 0.4 * t)
        ring = []
        for k in range(sides):
            a = 2.0 * math.pi * k / sides
            ring.append(bm.verts.new((cx + math.cos(a) * r, cy + math.sin(a) * r, z)))
        rings.append(ring)
    created = []
    for s in range(segs):
        for k in range(sides):
            kn = (k + 1) % sides
            created.append(bm.faces.new((rings[s][k], rings[s][kn], rings[s + 1][kn], rings[s + 1][k])))
    paint_faces(bm, created, color)
    return Vector((bend_x, bend_y, height))


def finalize_obj(name, bm, mat):
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


# 1. GRASS TUFT (7 arched blades with root-to-tip color gradient)
def build_grass_tuft():
    bm = bmesh.new()
    col_layer = bm.loops.layers.color.new("Col")
    configs = [
        (0.0, 0.0, 0.1, 0.42, 0.028, 0.14),
        (0.05, 0.02, 1.1, 0.36, 0.025, 0.17),
        (-0.05, 0.03, 2.2, 0.46, 0.027, 0.15),
        (0.03, -0.04, 3.3, 0.31, 0.024, 0.19),
        (-0.04, -0.03, 4.4, 0.39, 0.026, 0.15),
        (0.07, -0.01, 5.4, 0.28, 0.022, 0.16),
        (-0.02, 0.06, 0.6, 0.34, 0.024, 0.18),
    ]
    segs = 5
    for bx, by, ang, h, w, bend in configs:
        ca, sa = math.cos(ang), math.sin(ang)
        rings = []
        for s in range(segs + 1):
            t = s / segs
            z = t * h
            curve = bend * (t * t)
            wt = w * (1.0 - 0.88 * (t ** 1.25))
            cx, cy = bx + ca * curve, by + sa * curve
            px, py = -sa * wt, ca * wt
            rings.append((bm.verts.new((cx - px, cy - py, z)), bm.verts.new((cx + px, cy + py, z)), t))
        for s in range(segs):
            v0l, v0r, t0 = rings[s]
            v1l, v1r, t1 = rings[s + 1]
            f = bm.faces.new((v0l, v0r, v1r, v1l))
            for loop, t in zip(f.loops, [t0, t0, t1, t1]):
                loop[col_layer] = (0.08 + 0.24 * t, 0.20 + 0.34 * t, 0.07 + 0.10 * t, 1.0)
    return finalize_obj("GrassTuft", bm, mat_flora)


# 2. MEADOW FERN / BROAD-LEAF ROSETTE (Low lush groundcover)
def build_meadow_fern():
    bm = bmesh.new()
    col_layer = bm.loops.layers.color.new("Col")
    for i in range(6):
        ang = i * (2.0 * math.pi / 6.0) + random.uniform(-0.15, 0.15)
        ca, sa = math.cos(ang), math.sin(ang)
        length = random.uniform(0.24, 0.32)
        rings = []
        for s in range(5):
            t = s / 4.0
            rad = t * length
            z = 0.02 + 0.14 * math.sin(t * math.pi * 0.75)
            wt = 0.055 * math.sin(max(0.15, t * math.pi))
            cx, cy = ca * rad, sa * rad
            px, py = -sa * wt, ca * wt
            rings.append((bm.verts.new((cx - px, cy - py, z)), bm.verts.new((cx + px, cy + py, z)), t))
        for s in range(4):
            v0l, v0r, t0 = rings[s]
            v1l, v1r, t1 = rings[s + 1]
            f = bm.faces.new((v0l, v0r, v1r, v1l))
            for loop, t in zip(f.loops, [t0, t0, t1, t1]):
                loop[col_layer] = (0.07 + 0.14 * t, 0.24 + 0.22 * t, 0.09 + 0.06 * t, 1.0)
    return finalize_obj("MeadowFern", bm, mat_flora)


# 3. ALPINE ASTER (Periwinkle-blue cupped petals + bright golden center)
def build_flower_aster():
    bm = bmesh.new()
    top = add_curved_stem(bm, 0.42, 0.05, 0.02, 0.008, (0.10, 0.28, 0.10, 1.0))
    tilt = Matrix.Rotation(math.radians(24), 4, 'X') @ Matrix.Rotation(math.radians(8), 4, 'Y')

    ret = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.032)
    for v in ret["verts"]:
        v.co.z *= 0.55
        v.co = top + (tilt @ v.co)
    c_faces = [f for f in bm.faces if all(v in ret["verts"] for v in f.verts)]
    paint_faces(bm, c_faces, (0.98, 0.78, 0.18, 1.0))

    p_faces = []
    for i in range(10):
        rot_z = Matrix.Rotation(2.0 * math.pi * i / 10.0, 4, 'Z')
        rings = []
        for s in range(4):
            t = s / 3.0
            rad = 0.024 + t * 0.095
            z_off = 0.018 * math.sin(t * math.pi) - 0.010 * (t * t)
            wt = 0.026 * math.sin(max(0.2, t * math.pi * 0.92))
            rings.append((
                bm.verts.new(top + (tilt @ rot_z @ Vector((rad, -wt, z_off)))),
                bm.verts.new(top + (tilt @ rot_z @ Vector((rad, wt, z_off)))),
            ))
        for s in range(3):
            p_faces.append(bm.faces.new((rings[s][0], rings[s][1], rings[s + 1][1], rings[s + 1][0])))
    paint_faces(bm, p_faces, (0.44, 0.54, 0.98, 1.0))
    return finalize_obj("FlowerAster", bm, mat_flora)


# 4. ALPINE LUPINE (Tall violet-indigo flower spire)
def build_flower_lupine():
    bm = bmesh.new()
    add_curved_stem(bm, 0.56, 0.04, -0.02, 0.010, (0.10, 0.27, 0.11, 1.0))
    for tier in range(6):
        t = tier / 5.0
        z_t = 0.26 + t * 0.30
        bx = 0.04 * ((z_t / 0.56) ** 2)
        by = -0.02 * ((z_t / 0.56) ** 2)
        rad = 0.048 * (1.0 - 0.55 * t)
        count = 5 if tier < 4 else 4
        for k in range(count):
            a = 2.0 * math.pi * k / count + tier * 0.6
            pos = Vector((bx + math.cos(a) * rad, by + math.sin(a) * rad, z_t))
            ret = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.026 * (1.0 - 0.35 * t))
            for v in ret["verts"]:
                v.co += pos
            b_faces = [f for f in bm.faces if all(v in ret["verts"] for v in f.verts)]
            # Deep violet at base -> bright lavender-white at tip
            paint_faces(bm, b_faces, (0.42 + 0.30 * t, 0.28 + 0.32 * t, 0.88 + 0.10 * t, 1.0))
    return finalize_obj("FlowerLupine", bm, mat_flora)


# 5. ALPINE POPPY / BUTTERCUP (Warm golden-yellow cupped bloom)
def build_flower_poppy():
    bm = bmesh.new()
    top = add_curved_stem(bm, 0.36, -0.04, 0.03, 0.007, (0.11, 0.29, 0.10, 1.0))
    tilt = Matrix.Rotation(math.radians(18), 4, 'X') @ Matrix.Rotation(math.radians(-12), 4, 'Y')

    ret = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.024)
    for v in ret["verts"]:
        v.co = top + (tilt @ v.co)
    c_faces = [f for f in bm.faces if all(v in ret["verts"] for v in f.verts)]
    paint_faces(bm, c_faces, (0.85, 0.42, 0.08, 1.0))

    p_faces = []
    for i in range(5):
        rot_z = Matrix.Rotation(2.0 * math.pi * i / 5.0, 4, 'Z')
        rings = []
        for s in range(4):
            t = s / 3.0
            rad = 0.015 + t * 0.085
            z_off = 0.042 * (t ** 1.4)  # Deep cup shape
            wt = 0.048 * math.sin(max(0.25, t * math.pi * 0.88))
            rings.append((
                bm.verts.new(top + (tilt @ rot_z @ Vector((rad, -wt, z_off)))),
                bm.verts.new(top + (tilt @ rot_z @ Vector((rad, wt, z_off)))),
            ))
        for s in range(3):
            p_faces.append(bm.faces.new((rings[s][0], rings[s][1], rings[s + 1][1], rings[s + 1][0])))
    paint_faces(bm, p_faces, (0.98, 0.78, 0.20, 1.0))
    return finalize_obj("FlowerPoppy", bm, mat_flora)


# 6. ALPINE ROSE BELLFLOWER (Arching stem + 2 nodding pink-rose blooms)
def build_flower_bell():
    bm = bmesh.new()
    add_curved_stem(bm, 0.46, 0.09, 0.02, 0.007, (0.10, 0.26, 0.11, 1.0))
    for bx, bz, sc in [(0.06, 0.36, 0.85), (0.09, 0.46, 1.0)]:
        ret = bmesh.ops.create_cone(
            bm, cap_ends=False, segments=8,
            radius1=0.045 * sc, radius2=0.010 * sc, depth=0.075 * sc,
            matrix=Matrix.Translation((bx, 0.02, bz - 0.02)) @ Matrix.Rotation(math.radians(32), 4, 'Y')
        )
        b_faces = [f for f in bm.faces if all(v in ret["verts"] for v in f.verts)]
        paint_faces(bm, b_faces, (0.92, 0.42, 0.66, 1.0))
    return finalize_obj("FlowerBell", bm, mat_flora)


def srgb_to_lin(c):
    return c ** 2.2


def hex_to_lin_rgba(h):
    h = h.lstrip('#')
    return (
        srgb_to_lin(int(h[0:2], 16) / 255.0),
        srgb_to_lin(int(h[2:4], 16) / 255.0),
        srgb_to_lin(int(h[4:6], 16) / 255.0),
        1.0,
    )


def lerp_rgba(a, b, t):
    t = max(0.0, min(1.0, t))
    return (
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
        1.0,
    )


# 7. FOUR DISTINCT ORGANIC ALPINE PINE VARIANTS + FRACTURED MOSSY ROCK
def build_organic_pine(name, tiers, trunk_h, trunk_r, lean_x=0.0, lean_y=0.0, asym_dir=0.0, asym_amt=0.0):
    bm = bmesh.new()
    col_layer = bm.loops.layers.color.get("Col") or bm.loops.layers.color.new("Col")

    c_bark = hex_to_lin_rgba('#2B1E15')
    c_inner = hex_to_lin_rgba('#102418')
    c_mid = hex_to_lin_rgba('#1E3D26')
    c_tip = hex_to_lin_rgba('#2D5231')

    # Lower trunk stub (slight lean matching crown)
    segs = 6
    trunk_ret = bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segs,
        radius1=trunk_r, radius2=trunk_r * 0.45, depth=trunk_h,
        matrix=Matrix.Translation((lean_x * 0.25, lean_y * 0.25, trunk_h * 0.5))
    )
    for v in trunk_ret["verts"]:
        zt = max(0.0, min(1.0, v.co.z / max(0.01, trunk_h)))
        v.co.x += lean_x * zt * 0.45
        v.co.y += lean_y * zt * 0.45
    t_faces = [f for f in bm.faces if all(v in trunk_ret["verts"] for v in f.verts)]
    paint_faces(bm, t_faces, c_bark)

    # Irregular drooping bough tiers (radial lobes + volumetric vertex color ramp)
    for idx, (z_base, rad, h, sides, droop) in enumerate(tiers):
        ox = lean_x * (z_base / max(0.1, trunk_h)) * 0.58 + math.cos(asym_dir) * asym_amt * (0.4 + 0.6 * (idx / max(1, len(tiers) - 1)))
        oy = lean_y * (z_base / max(0.1, trunk_h)) * 0.58 + math.sin(asym_dir) * asym_amt * (0.4 + 0.6 * (idx / max(1, len(tiers) - 1)))
        rot_z = idx * 0.72 + random.uniform(-0.22, 0.22)
        ret = bmesh.ops.create_cone(
            bm, cap_ends=True, cap_tris=True, segments=sides,
            radius1=rad, radius2=rad * 0.08, depth=h,
            matrix=Matrix.Translation((ox, oy, z_base + h * 0.48)) @ Matrix.Rotation(rot_z, 4, 'Z')
        )
        verts = ret["verts"]
        for v in verts:
            lx = v.co.x - ox
            ly = v.co.y - oy
            lr = math.hypot(lx, ly)
            ang = math.atan2(ly, lx)
            zt = (v.co.z - z_base) / max(0.01, h)
            # Radial branch-lobe modulation + drooping lower skirt
            lobe = 1.0 + 0.24 * math.sin(ang * (3 + (idx % 2)) + idx * 1.9) + random.uniform(-0.10, 0.12)
            # Asymmetric wind-sculpted distribution
            wind_bias = 1.0 + asym_amt * 2.2 * math.cos(ang - asym_dir)
            if zt < 0.35:
                v.co.x = ox + lx * lobe * wind_bias
                v.co.y = oy + ly * lobe * wind_bias
                v.co.z -= droop * (0.5 + 0.5 * math.sin(ang * 4.0 + idx)) + random.uniform(0.0, 0.04)
            else:
                v.co.x = ox + lx * (0.85 + 0.15 * lobe)
                v.co.y = oy + ly * (0.85 + 0.15 * lobe)

        b_faces = [f for f in bm.faces if all(v in verts for v in f.verts)]
        for f in b_faces:
            for loop in f.loops:
                vc = loop.vert.co
                lr = math.hypot(vc.x - ox, vc.y - oy) / max(0.05, rad)
                zt = max(0.0, min(1.0, (vc.z - z_base) / max(0.01, h)))
                # Volumetric shading: underside/inner #102418 -> mid #1E3D26 -> sunlit outer/upper tips #2D5231
                shade_t = max(0.0, min(1.0, lr * 0.58 + zt * 0.52 + (0.14 if f.normal.x * 0.6 + f.normal.z * 0.6 > 0 else -0.10)))
                if shade_t < 0.52:
                    loop[col_layer] = lerp_rgba(c_inner, c_mid, shade_t / 0.52)
                else:
                    loop[col_layer] = lerp_rgba(c_mid, c_tip, (shade_t - 0.52) / 0.48)

    return finalize_obj(name, bm, mat_pine)


def build_pine_tall():
    tiers = [
        (0.28, 0.44, 0.54, 9, 0.10),
        (0.62, 0.40, 0.52, 9, 0.09),
        (0.95, 0.34, 0.48, 8, 0.08),
        (1.26, 0.28, 0.46, 8, 0.06),
        (1.56, 0.21, 0.42, 7, 0.05),
        (1.84, 0.14, 0.38, 7, 0.04),
        (2.08, 0.08, 0.32, 6, 0.02),
    ]
    return build_organic_pine("AlpinePine_Tall", tiers, trunk_h=1.95, trunk_r=0.075, lean_x=0.03, lean_y=-0.02, asym_dir=0.9, asym_amt=0.04)


def build_pine_wide():
    tiers = [
        (0.18, 0.68, 0.56, 10, 0.11),
        (0.56, 0.58, 0.54, 9, 0.09),
        (0.94, 0.46, 0.50, 9, 0.07),
        (1.28, 0.32, 0.44, 8, 0.05),
        (1.56, 0.17, 0.36, 7, 0.03),
    ]
    return build_organic_pine("AlpinePine_Wide", tiers, trunk_h=1.55, trunk_r=0.09, lean_x=-0.02, lean_y=0.02, asym_dir=2.4, asym_amt=0.05)


def build_pine_asym():
    tiers = [
        (0.42, 0.50, 0.48, 9, 0.12),
        (0.76, 0.42, 0.46, 8, 0.10),
        (1.08, 0.36, 0.42, 8, 0.08),
        (1.36, 0.26, 0.40, 7, 0.06),
        (1.62, 0.14, 0.36, 6, 0.04),
    ]
    return build_organic_pine("AlpinePine_Asym", tiers, trunk_h=1.65, trunk_r=0.08, lean_x=0.14, lean_y=0.04, asym_dir=0.35, asym_amt=0.12)


def build_pine_young():
    tiers = [
        (0.12, 0.36, 0.42, 8, 0.06),
        (0.40, 0.29, 0.38, 8, 0.05),
        (0.66, 0.21, 0.36, 7, 0.04),
        (0.90, 0.12, 0.34, 6, 0.02),
    ]
    return build_organic_pine("AlpinePine_Young", tiers, trunk_h=0.95, trunk_r=0.055, lean_x=-0.03, lean_y=0.02, asym_dir=4.2, asym_amt=0.06)


def build_alpine_rock():
    bm = bmesh.new()
    col_layer = bm.loops.layers.color.get("Col") or bm.loops.layers.color.new("Col")
    ret = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.45)
    for v in ret["verts"]:
        # Angular granite boulder silhouette (flat base, chiseled ridges)
        ang_n = math.sin(v.co.x * 7.2 + 0.5) * math.cos(v.co.y * 6.4 - 0.3) * 0.09
        ang_n += math.sin(v.co.z * 9.5 + v.co.x * 4.2) * 0.05
        v.co.x = v.co.x * 1.28 + ang_n
        v.co.y = v.co.y * 0.96 + ang_n * 0.7
        v.co.z = v.co.z * 0.62 + abs(ang_n) * 0.4
        if v.co.z < -0.14:
            v.co.z = -0.14 + (v.co.z + 0.14) * 0.25
    # Ground bottom to z=0
    min_z = min(v.co.z for v in bm.verts)
    for v in bm.verts:
        v.co.z -= min_z

    bm.faces.ensure_lookup_table()
    bm.normal_update()
    c_rock_dark = hex_to_lin_rgba('#3F4750')
    c_rock = hex_to_lin_rgba('#5C6570')
    c_moss = hex_to_lin_rgba('#394C33')
    for f in bm.faces:
        up = max(0.0, f.normal.z)
        for loop in f.loops:
            vc = loop.vert.co
            moss_n = 0.5 + 0.5 * math.sin(vc.x * 9.0 + vc.y * 7.5)
            base = lerp_rgba(c_rock_dark, c_rock, max(0.0, min(1.0, 0.35 + up * 0.55)))
            moss_mask = max(0.0, min(1.0, (up - 0.52) * 2.2 * moss_n))
            loop[col_layer] = lerp_rgba(base, c_moss, moss_mask * 0.65)

    mesh = bpy.data.meshes.new("AlpineRockMesh")
    bm.to_mesh(mesh)
    bm.free()
    # Keep slightly crisp angular rock facets
    for p in mesh.polygons:
        p.use_smooth = False
    obj = bpy.data.objects.new("AlpineRock", mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(make_vc_material("RockVCMat", roughness=0.92))
    return obj


build_grass_tuft()
build_meadow_fern()
build_flower_aster()
build_flower_lupine()
build_flower_poppy()
build_flower_bell()
build_pine_tall()
build_pine_wide()
build_pine_asym()
build_pine_young()
build_alpine_rock()

out_path = os.path.join(OUT_DIR, "alpine_flora.glb")
bpy.ops.export_scene.gltf(
    filepath=out_path,
    export_format='GLB',
    export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=6,
)
print(f"Exported: {out_path}")
