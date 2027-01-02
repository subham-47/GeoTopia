import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import {
  EffectComposer,
  RenderPass,
  EffectPass,
  BloomEffect,
  NoiseEffect,
  VignetteEffect,
  ToneMappingEffect,
  BlendFunction,
  ToneMappingMode,
} from 'postprocessing';

gsap.registerPlugin(ScrollTrigger);

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function isMobilePortrait(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 || window.innerWidth / Math.max(1, window.innerHeight) < 0.85;
}

function getCappedDpr(): number {
  const raw = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  return isMobilePortrait() ? 1 : Math.min(raw, 1.5);
}

// --- Shared GLSL Simplex Noise ---
const noise = `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0);
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0))
             + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3  ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
`;

// --- Main Terrain Shader (Phase 1 Iceberg + Phase 2 Alpine Geology + Phase 3 Volcano) ---
const vertexShader = `
  ${noise}
  uniform float uTime;
  uniform float uPhase; // 0: Ice, 1: Mountain, 2: Volcano
  uniform float uIceWeight;
  uniform float uKeelUplift;
  uniform float uVolcanoWeight;
  varying vec3 vPosition;
  varying vec3 vMtnLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;
  varying float vIceRidge;
  varying float vElevation;
  varying float vRidge;
  varying float vArete;
  varying float vCirque;

  void main() {
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);

    float n = snoise(position * 1.5 + uTime * 0.1);
    vNoise = n;

    // Phase 1 Iceberg: monumental asymmetric fractured slabs + deep flared submerged keel
    float broad1 = snoise(position * 0.78 + vec3(1.1, -0.4, 0.8));
    float broad2 = snoise(position * 1.38 + vec3(-2.3, 0.9, -1.5));
    float planeRaw = clamp(broad1 * 0.66 + broad2 * 0.34, -1.0, 1.0);
    float slab = floor((planeRaw + 1.0) * 2.5) / 2.5 - 1.0;
    float terrace = mix(planeRaw, slab, 0.38);
    vIceRidge = clamp(terrace * 0.5 + 0.5, 0.0, 1.0);

    float sideBias = smoothstep(-1.1, 1.1, position.x);
    float waterline = 0.55;
    vec3 icePos = position;

    if (position.y > -0.10) {
      float aboveT = smoothstep(-0.10, 1.40, position.y);
      float pinnacleLift = mix(0.32, 1.08, sideBias);
      float widthScale = mix(1.18, 0.58, aboveT * mix(0.62, 1.0, sideBias));
      icePos.xz *= widthScale * (0.94 + terrace * 0.16);
      icePos.y = waterline + aboveT * (0.65 + pinnacleLift + terrace * 0.32);
      icePos.x += aboveT * sideBias * 0.18;
    } else {
      float keelT = smoothstep(-0.10, -1.48, position.y);
      float flare = mix(1.16, 1.28, smoothstep(0.0, 0.28, keelT));
      float deepTaper = mix(1.0, 0.22, smoothstep(0.28, 1.0, keelT));
      float shoulderAsym = 1.0 + smoothstep(-1.0, 1.0, position.x) * 0.14 - smoothstep(0.25, 1.0, keelT) * 0.08;
      float keelJagged = 0.92 + (broad1 * 0.24 + broad2 * 0.14);
      icePos.xz *= flare * deepTaper * shoulderAsym * keelJagged;
      float deepY = waterline - keelT * (1.72 + abs(broad1) * 0.28);
      icePos.y = deepY + uKeelUplift * keelT * 0.85;
      icePos.x -= keelT * 0.08 * (1.0 - uKeelUplift);
    }

    vec3 origIcePos = position;
    float iceHeight = snoise(position * 2.0) * 0.2;
    if (position.y > 0.1) {
      origIcePos *= (0.8 + iceHeight);
    } else {
      origIcePos *= (1.2 - iceHeight);
    }
    vec3 blendedIcePos = mix(origIcePos, icePos, uIceWeight);

    // Phase 2 Asymmetric Himalayan Twin-Peak Massif (horn at -0.6, secondary right at 2.1 * 0.74x)
    float mtnT = clamp((position.y + 1.0) / 2.0, 0.0, 1.0);
    vec2 xz = vec2(position.x * 3.05, position.z * 1.55);

    float rOct1 = pow(max(0.0, 1.0 - abs(snoise(vec3(xz * 0.44, 0.35)))), 2.3);
    float rOct2 = 0.32 * pow(max(0.0, 1.0 - abs(snoise(vec3(xz * 1.15, 1.75)))), 1.9);
    float ridgeVal = rOct1 + rOct2;

    float dMain = length(xz - vec2(-0.6, 0.0));
    float dSec = length(xz - vec2(2.1, -0.4));
    float dFlankL = length(xz - vec2(-3.2, -0.9));
    float dFlankR = length(xz - vec2(3.6, -1.0));

    float hornBase = 2.48;
    float lobeMain = exp(-dMain * 0.48) * hornBase * 1.42;
    float lobeSec = exp(-dSec * 0.56) * hornBase * 1.42 * 0.74;
    float lobeFL = exp(-dFlankL * 0.62) * hornBase * 0.56;
    float lobeFR = exp(-dFlankR * 0.60) * hornBase * 0.54;

    float massBase = max(max(lobeMain, lobeSec), max(lobeFL, lobeFR));
    float gullyCarve = (1.0 - clamp(rOct1, 0.0, 1.0)) * 0.34 * smoothstep(0.45, 2.4, massBase);
    float massH = massBase * (0.82 + ridgeVal * 0.24) - gullyCarve;

    float topMask = smoothstep(-0.95, 0.15, position.y);
    float mtnY = mix(-1.28, massH - 0.88, topMask);
    vec3 mtnPos = vec3(
      xz.x + snoise(vec3(xz * 0.7, 2.1)) * 0.12,
      mtnY,
      xz.y + snoise(vec3(xz * 0.7, -1.4)) * 0.10
    );

    vRidge = clamp(ridgeVal, 0.0, 1.0);
    vArete = clamp(rOct1, 0.0, 1.0);
    vCirque = clamp((1.0 - clamp(rOct1, 0.0, 1.0)) * smoothstep(0.28, 0.88, mtnT), 0.0, 1.0);
    vMtnLocalPos = mtnPos;

    // Phase 3 Clean Stratovolcano: steep cone + recessed summit caldera + radial barrancos
    vec2 vxz = vec2(position.x * 2.30, position.z * 1.95);
    float vR = length(vxz);
    float vTheta = atan(vxz.y, vxz.x);

    float coneH = exp(-max(0.0, vR - 0.62) * 0.52) * 2.72;
    float craterDepress = -0.45 * (1.0 - smoothstep(0.0, 0.72, vR));
    float barranco = pow(max(0.0, 1.0 - abs(snoise(vec3(vTheta * 9.0, vR * 1.6, 0.5)))), 1.8) * 0.14 * smoothstep(0.6, 2.2, vR);
    // Asymmetric craggy caldera rim (±0.28 units, eliminates flat tabletop line) + 2 breach notches
    float rimBandMask = smoothstep(0.65, 0.80, vR) * (1.0 - smoothstep(0.95, 1.15, vR));
    float rimJagged = (sin(vTheta * 3.0 + 0.6) * 0.20 + snoise(vec3(vTheta * 5.2, 1.2, 0.4)) * 0.28) * rimBandMask;
    float notch1 = (1.0 - smoothstep(0.02, 0.22, abs(sin((vTheta - 1.15) * 0.5)))) * rimBandMask;
    float notch2 = (1.0 - smoothstep(0.02, 0.20, abs(sin((vTheta - 1.85) * 0.5)))) * rimBandMask;
    float breachDip = -0.14 * clamp(notch1 + notch2, 0.0, 1.0);

    float vTopMask = smoothstep(-0.95, 0.15, position.y);
    float volY = mix(-1.28, coneH + craterDepress - barranco + rimJagged + breachDip - 0.68, vTopMask);
    vec3 volPos = vec3(vxz.x, volY, vxz.y);

    vec3 finalPos;
    if (uPhase <= 1.0) {
      float m1 = smoothstep(0.0, 1.0, uPhase);
      finalPos = mix(blendedIcePos, mtnPos, m1);
    } else {
      finalPos = mix(mtnPos, volPos, uVolcanoWeight);
    }

    vElevation = finalPos.y;
    vec4 worldPos = modelMatrix * vec4(finalPos, 1.0);
    vWorldPos = worldPos.xyz;
    vec4 mvPos = viewMatrix * worldPos;
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const fragmentShader = `
  ${noise}
  uniform float uTime;
  uniform float uPhase;
  uniform float uScroll;
  uniform float uIceWeight;
  uniform float uKeelWeight;
  uniform float uPeaksWeight;
  uniform float uMeltProgress;
  uniform float uWaterfallWeight;
  uniform float uVolcanoWeight;
  uniform float uLavaWeight;
  uniform float uSubjectX;
  uniform vec3 uSunDir;
  uniform float uSunWarmth;
  varying vec3 vPosition;
  varying vec3 vMtnLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;
  varying float vIceRidge;
  varying float vElevation;
  varying float vRidge;
  varying float vArete;
  varying float vCirque;

  void main() {
    // --- Phase 3 Volcano shading (preserved) ---
    vec3 lightDir = normalize(vec3(5.0, 5.0, 5.0));
    float diff = max(0.0, dot(vNormal, lightDir));
    float fresnel = pow(max(0.0, 1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0)))), 3.0);

    vec3 iceColorOld = mix(vec3(0.1, 0.4, 0.8), vec3(0.8, 0.95, 1.0), smoothstep(-1.0, 1.5, vElevation));
    vec3 mtnColor = mix(vec3(0.1, 0.3, 0.1), vec3(0.4, 0.6, 0.3), smoothstep(-0.5, 1.5, vElevation));
    if (vElevation > 1.8) mtnColor = mix(mtnColor, vec3(0.9, 0.9, 0.9), (vElevation - 1.8) * 2.0);
    // Ensure zero green terrain moss lingers past progress = 0.50 into Volcano phase
    float earlyRockFade = smoothstep(0.42, 0.50, uScroll);
    mtnColor = mix(mtnColor, vec3(0.10, 0.075, 0.065), earlyRockFade);

    vec3 volColor = mix(vec3(0.1, 0.05, 0.02), vec3(0.3, 0.2, 0.15), smoothstep(-0.5, 2.0, vElevation));
    if (vElevation > 1.2) {
      float flow = sin(vPosition.x * 8.0 + uTime * 2.5) * 0.5 + 0.5;
      flow *= sin(vPosition.z * 8.0 + uTime * 2.0) * 0.5 + 0.5;
      float cracks = smoothstep(1.2, 2.2, vElevation);
      float lavaMask = flow * cracks;
      vec3 lavaColor = vec3(1.5, 0.4, 0.0) * lavaMask;
      lavaColor *= (0.6 + 0.4 * sin(uTime * 4.0));
      volColor = mix(volColor, lavaColor, lavaMask * 0.8);
    }

    vec3 origColor;
    if (uPhase <= 1.0) {
      origColor = mix(iceColorOld, mtnColor, uPhase);
    } else {
      origColor = mix(mtnColor, volColor, uPhase - 1.0);
    }
    origColor += fresnel * 0.6;
    origColor *= (diff * 0.8 + 0.2);
    if (uPhase > 1.5 && uScroll > 0.51) {
      origColor += vec3(0.8, 0.2, 0.0) * smoothstep(1.2, 2.2, vElevation) * 0.6 * smoothstep(0.51, 0.56, uScroll);
    }

    // --- Shared Faceted Screen-Space Normal (safe against degenerate pole triangles) ---
    vec3 V = normalize(vViewPos);
    vec3 rawFlat = cross(dFdx(-vViewPos), dFdy(-vViewPos));
    float flatLen = length(rawFlat);
    vec3 flatN = flatLen > 1e-5 ? (rawFlat / flatLen) : vNormal;
    if (dot(flatN, V) < 0.0) flatN = -flatN;

    // --- Phase 1 Faceted Glacial Iceberg Pass ---
    vec3 iceN = flatN;
    vec3 keyDir = normalize(vec3(0.58, 0.70, 0.42));
    vec3 fillDir = normalize(vec3(-0.68, 0.18, 0.50));
    float iceKey = max(0.0, dot(iceN, keyDir));
    float iceFill = max(0.0, dot(iceN, fillDir));
    float iceFresnel = pow(max(0.0, 1.0 - max(0.0, dot(iceN, V))), 2.8);

    vec3 frostWhite = vec3(0.941, 0.973, 1.000);   // #F0F8FF
    vec3 shadowSlate = vec3(0.110, 0.245, 0.395);
    vec3 brightCyan = vec3(0.220, 0.741, 0.973);   // #38BDF8
    vec3 surfaceCyan = vec3(0.055, 0.647, 0.914);  // #0EA5E9
    vec3 midTeal = vec3(0.012, 0.412, 0.631);      // #0369A1
    vec3 abyssBg = vec3(0.027, 0.102, 0.169);      // #071A2B

    float waterline = 0.55;
    float aboveWater = smoothstep(waterline - 0.08, waterline + 0.08, vElevation);
    float heightFactor = smoothstep(waterline, waterline + 1.55, vElevation);
    float ridgeSnow = smoothstep(0.45, 0.85, vIceRidge);
    vec3 topAlbedo = mix(mix(brightCyan * 0.78, shadowSlate, 0.32), frostWhite, clamp(heightFactor * 0.72 + ridgeSnow * 0.36, 0.0, 1.0));
    vec3 aboveLit = mix(shadowSlate * 0.62, topAlbedo, 0.22 + iceKey * 0.78) + brightCyan * (iceFill * 0.20 + iceFresnel * 0.72);

    float depthT = smoothstep(waterline, waterline - 1.72, vElevation);
    vec3 keelGrad = depthT < 0.48
      ? mix(surfaceCyan * 1.18, midTeal * 1.12, depthT / 0.48)
      : mix(midTeal * 1.05, abyssBg, (depthT - 0.48) / 0.52);
    vec3 underLit = keelGrad * (0.58 + iceKey * 0.54) + surfaceCyan * (1.0 - depthT) * (0.22 + iceFresnel * 0.45);
    underLit = mix(mix(abyssBg, midTeal * 0.45, 0.35), underLit, uKeelWeight);

    float wlRim = exp(-pow((vElevation - waterline) * 12.0, 2.0)) * uKeelWeight;
    vec3 iceLit = mix(underLit, aboveLit, aboveWater) + mix(brightCyan, frostWhite, 0.45) * wlRim * 0.48;

    // --- Phase 2 Spring Mount Fuji / Living Peaks (per-pixel bump map + 3-zone biome + analytical valley mist) ---
    float rockH = snoise(vWorldPos * 3.8) * 0.65 + snoise(vWorldPos * 9.5) * 0.35;
    vec3 dPosX = dFdx(vWorldPos);
    vec3 dPosY = dFdy(vWorldPos);
    float dHx = dFdx(rockH);
    float dHy = dFdy(rockH);
    vec3 rawFace = cross(dPosX, dPosY);
    float faceLen = length(rawFace);
    vec3 faceNorm = faceLen > 1e-5 ? (rawFace / faceLen) : normalize(vNormal);
    vec3 camDirAlp = normalize(cameraPosition - vWorldPos);
    if (dot(faceNorm, camDirAlp) < 0.0) faceNorm = -faceNorm;
    vec3 surfNorm = normalize(mix(normalize(vNormal), faceNorm, 0.35));
    vec3 bRaw = surfNorm - (dPosX * dHx + dPosY * dHy) * 0.42;
    float bLen = length(bRaw);
    vec3 bumpedNorm = bLen > 1e-5 ? (bRaw / bLen) : surfNorm;

    vec3 sunDir = normalize(uSunDir);
    float sunFacing = max(0.0, dot(bumpedNorm, sunDir));
    float slopeVal = clamp(1.0 - bumpedNorm.y, 0.0, 1.0);
    float rockMask = smoothstep(0.32, 0.60, slopeVal + snoise(vec3(vWorldPos.xz * 2.4, 0.6)) * 0.14);

    // Subtle geological strata & crevice micro-detail along world Y
    float strata = sin(vWorldPos.y * 5.2 + snoise(vec3(vWorldPos.xz * 1.8, 0.9)) * 1.6) * 0.055;
    float strataMod = 1.0 + strata;
    float elevJitter = snoise(vec3(vWorldPos.xz * 1.9, 0.4)) * 0.26;
    float gullyReach = vCirque * 0.22;

    // Fractured basalt/granite ribs (#1E293B -> #334155)
    vec3 ribDark = vec3(0.118, 0.161, 0.231) * strataMod;  // #1E293B
    vec3 ribLight = vec3(0.200, 0.255, 0.333) * strataMod; // #334155
    vec3 graniteCol = mix(ribDark, ribLight, clamp(sunFacing * 0.85 + 0.12, 0.0, 1.0));

    // Packed snow couloirs (#F8FAFC sunlit <= 0.94 / #94A3B8 cool periwinkle shadow)
    vec3 snowSun = vec3(0.973, 0.980, 0.988) * 0.94; // #F8FAFC capped <= 0.94
    vec3 snowPeri = vec3(0.580, 0.639, 0.722);       // #94A3B8
    vec3 snowBase = mix(snowPeri, snowSun, clamp(sunFacing * 0.92 + 0.14, 0.0, 1.0));
    vec3 zone1Snow = mix(snowBase, graniteCol, rockMask * 0.90);

    // Middle zone: exposed slate scree -> textured spring cedar/moss (#1B4332 -> #3F6F52)
    vec3 cedarShadow = vec3(0.106, 0.263, 0.196) * strataMod; // #1B4332
    vec3 cedarSun = vec3(0.247, 0.435, 0.322) * strataMod;    // #3F6F52
    vec3 mossCol = mix(cedarShadow, cedarSun, clamp(sunFacing * 0.88 + 0.12, 0.0, 1.0));
    float mossMix = (1.0 - smoothstep(0.18, 1.02, vWorldPos.y + elevJitter * 0.75)) * (1.0 - rockMask * 0.66);
    vec3 zone2Mid = mix(graniteCol, mossCol, clamp(mossMix, 0.0, 1.0));

    // Lower foothills: deep cedar-slate dissolving smoothly into pale-blue analytical valley mist
    vec3 pineFoothill = vec3(0.067, 0.153, 0.133) * (1.0 + strata * 0.5);
    float foothillMask = 1.0 - smoothstep(-0.78, 0.25, vWorldPos.y + elevJitter * 0.55);
    vec3 lowerCol = mix(zone2Mid, pineFoothill, clamp(foothillMask, 0.0, 1.0));

    // Upper snowcap blending cleanly across ridges and concave couloir tongues
    float snowCapMask = smoothstep(1.04, 1.40, vWorldPos.y + elevJitter + gullyReach);
    vec3 peaksLit = mix(lowerCol, zone1Snow, clamp(snowCapMask, 0.0, 1.0));

    // Tight warm-gold directional sun-rim light matching off-center upper-right Mie sun
    float rimFresnel = pow(max(0.0, 1.0 - max(0.0, dot(bumpedNorm, camDirAlp))), 2.4);
    float rightSunAlign = max(0.0, dot(bumpedNorm, sunDir));
    float rimAmt = pow(rightSunAlign, 1.35) * (0.45 + 0.55 * rimFresnel) * smoothstep(0.15, 1.75, vWorldPos.y) * 0.52;
    vec3 rimDay = mix(vec3(0.992, 0.729, 0.455), vec3(0.992, 0.902, 0.541), clamp(sunFacing, 0.0, 1.0));
    vec3 rimSet = vec3(0.984, 0.573, 0.235);
    vec3 rimCol = mix(rimDay, rimSet, uSunWarmth * 0.72);
    peaksLit = mix(peaksLit, rimCol, clamp(rimAmt, 0.0, 0.52));

    // Analytical height-based drifting valley mist (strictly below vWorldPos.y < 0.2, peak stays razor-sharp)
    float mistNoise = snoise(vec3(vWorldPos.x * 0.25 + uTime * 0.08, vWorldPos.z * 0.25, 0.0)) * 0.45;
    float mistHeightCap = 1.0 - smoothstep(0.02, 0.20, vWorldPos.y);
    float valleyMist = (1.0 - smoothstep(-1.6, 0.2, vWorldPos.y + mistNoise)) * mistHeightCap * uPeaksWeight * 0.65;
    peaksLit = mix(peaksLit, vec3(0.86, 0.92, 0.97), clamp(valleyMist, 0.0, 0.65));

    // --- Phase 3 Volcanic Dusk Stratovolcano (clean silhouette, barrancos, vent-only glow) ---
    vec3 rawWFlat = cross(dFdx(vWorldPos), dFdy(vWorldPos));
    float wFlatLen = length(rawWFlat);
    vec3 wFlatN = wFlatLen > 1e-5 ? (rawWFlat / wFlatLen) : normalize(vNormal);
    vec3 camDirW = normalize(cameraPosition - vWorldPos);
    if (dot(wFlatN, camDirW) < 0.0) wFlatN = -wFlatN;
    vec3 volcN = normalize(mix(normalize(vNormal), wFlatN, 0.55));

    // Base twilight basalt (#141A29 shadow -> #262335 midtone -> #12263F cool indigo base)
    vec3 basaltShadow = vec3(0.078, 0.102, 0.161); // #141A29
    vec3 basaltMid = vec3(0.149, 0.137, 0.208);    // #262335
    vec3 baseIndigo = vec3(0.071, 0.149, 0.247);   // #12263F
    float duskKey = max(0.0, dot(volcN, normalize(vec3(0.35, 0.65, 0.55))));
    vec3 basaltLit = mix(basaltShadow, basaltMid, clamp(duskKey * 0.78 + 0.12, 0.0, 1.0));
    basaltLit = mix(baseIndigo, basaltLit, smoothstep(-1.2, 0.30, vWorldPos.y));

    // Warm upper-left coral-orange grazing bounce light onto summit ridges & barrancos
    float upperLeftBounce = max(0.0, dot(volcN, normalize(vec3(-0.75, 0.55, 0.35))))
      * smoothstep(-0.4, 1.8, vWorldPos.y)
      * 0.55;
    vec3 bounceCol = mix(vec3(0.878, 0.353, 0.278), vec3(0.949, 0.549, 0.322), smoothstep(0.6, 1.9, vWorldPos.y)); // #E05A47 -> #F28C52
    basaltLit += bounceCol * upperLeftBounce * (0.65 + 0.35 * uLavaWeight);

    // Subtle cool twilight rim separation from peach/violet dusk sky
    float volcRim = pow(max(0.0, 1.0 - max(0.0, dot(volcN, camDirW))), 3.0);
    basaltLit += vec3(0.32, 0.24, 0.42) * volcRim * 0.22;

    // Faint molten rim glow strictly inside summit caldera vent (centered on uSubjectX)
    vec2 volcLocalXZ = vWorldPos.xz - vec2(uSubjectX, 0.0);
    float volcR = length(volcLocalXZ);
    float summitY = 2.04;
    float innerVent = (1.0 - smoothstep(0.18, 0.78, volcR))
      * smoothstep(summitY - 0.55, summitY - 0.08, vWorldPos.y)
      * uLavaWeight;
    float ventPulse = 0.88 + 0.12 * sin(uTime * 1.8);
    vec3 ventGlowCol = mix(vec3(0.918, 0.345, 0.047), vec3(0.992, 0.729, 0.455), innerVent); // #EA580C -> #FDBA74
    vec3 lavaEmission = ventGlowCol * innerVent * 1.32 * ventPulse;

    // 2 narrow lava channels (reduced warp 0.09 for smooth flow, rich orange-crimson #EA580C -> #991B1B)
    float vTheta = atan(volcLocalXZ.y, volcLocalXZ.x);
    float warp = snoise(vec3(vWorldPos.y * 1.1, vTheta * 1.8, 0.5)) * 0.09;
    float edgePerturb = snoise(vWorldPos * 10.0) * 0.015;
    float d1 = abs(sin((vTheta + warp - 1.15) * 0.5)) + edgePerturb;
    float d2 = abs(sin((vTheta + warp - 1.85) * 0.5)) + edgePerturb;
    float distToChannel = min(d1, d2);
    float lavaChannel = 1.0 - smoothstep(0.010, 0.045, distToChannel);
    float lavaLength = smoothstep(0.32, summitY - 0.05, vWorldPos.y + snoise(vec3(volcLocalXZ * 2.4, 1.1)) * 0.25);
    float streamMask = lavaChannel * lavaLength * smoothstep(0.45, 0.76, volcR) * uLavaWeight;

    // Two-speed downward advection (+ uTime on Y scrolls surges downward along the slope)
    float surge = snoise(vec3(vTheta * 14.0, vWorldPos.y * 4.8 + uTime * 1.45, 0.7)) * 0.5 + 0.5;
    float crust = snoise(vec3(vTheta * 8.0, vWorldPos.y * 2.6 + uTime * 0.65, 2.3)) * 0.5 + 0.5;
    float flowHeat = clamp(streamMask * (0.72 + 0.38 * surge - 0.25 * smoothstep(0.15, 0.65, crust)), 0.0, 1.0);

    // Rich molten orange-crimson blackbody ramp: #450A0A -> #991B1B -> #EA580C -> #FEF08A
    vec3 lCrust = vec3(0.271, 0.039, 0.039);   // #450A0A
    vec3 lRed = vec3(0.600, 0.106, 0.106);     // #991B1B rich crimson
    vec3 lOrange = vec3(0.918, 0.345, 0.047);  // #EA580C molten orange
    vec3 lYellow = vec3(0.996, 0.941, 0.541);  // #FEF08A
    vec3 flowCol = flowHeat < 0.30
      ? mix(lCrust * 0.4, lCrust, flowHeat / 0.30)
      : flowHeat < 0.62
        ? mix(lCrust, lRed, (flowHeat - 0.30) / 0.32)
        : flowHeat < 0.85
          ? mix(lRed, lOrange, (flowHeat - 0.62) / 0.23)
          : mix(lOrange, lYellow, (flowHeat - 0.85) / 0.15);

    // Warm crater-lip spill bloom right where each channel breaches the rim
    float lipBloom1 = (1.0 - smoothstep(0.02, 0.16, abs(sin((vTheta - 1.15) * 0.5))));
    float lipBloom2 = (1.0 - smoothstep(0.02, 0.14, abs(sin((vTheta - 1.85) * 0.5))));
    float lipRing = smoothstep(0.62, 0.80, volcR) * (1.0 - smoothstep(0.86, 1.12, volcR)) * smoothstep(summitY - 0.45, summitY - 0.05, vWorldPos.y);
    float lipSpill = clamp(lipBloom1 + lipBloom2, 0.0, 1.0) * lipRing * uLavaWeight;

    vec3 flowEmission = flowCol * smoothstep(0.04, 0.22, flowHeat) * (1.42 * ventPulse)
      + mix(lOrange, lYellow, 0.45) * lipSpill * 1.28 * ventPulse;

    vec3 volcanoLit = basaltLit + lavaEmission + flowEmission;

    // Clean bridge between Phase 2 and Phase 3 using sculpted basalt (no brown clay, no flank stripes)
    vec3 nonIceColor = mix(origColor, peaksLit, uPeaksWeight);
    float facetBridge = smoothstep(0.42, 0.50, uScroll);
    nonIceColor = mix(nonIceColor, basaltLit, facetBridge * (1.0 - uPeaksWeight));
    nonIceColor = mix(nonIceColor, volcanoLit, uVolcanoWeight);
    vec3 finalColor = mix(nonIceColor, iceLit, uIceWeight);
    gl_FragColor = vec4(finalColor, 1.0);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Dynamic Sky Dome Shader (Arctic Navy -> Crisp Alpine Day -> Volcanic Night #071A2B) ---
const skyVertexShader = `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragmentShader = `
  ${noise}
  uniform float uTime;
  uniform vec3 uZenithColor;
  uniform vec3 uMidSkyColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uGlowColor;
  uniform float uGlowStrength;
  uniform float uValleyMistWeight;
  uniform float uEmberGlowStrength;
  uniform float uVolcanoSkyWeight;
  uniform float uPeachDim;
  uniform float uStarWeight;
  uniform float uProgress;
  uniform float uAlpineProgress;
  varying vec3 vDir;

  float starHash(vec3 p) {
    p = fract(p * vec3(443.897, 441.423, 437.195));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  float mwFbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * (snoise(p) * 0.5 + 0.5);
      p = p * 2.07 + vec3(1.7, -2.3, 1.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float h = clamp(vDir.y, -0.35, 1.0);
    float tLow = smoothstep(-0.08, 0.26, h);
    float tHigh = smoothstep(0.22, 0.72, h);
    vec3 col = mix(uHorizonColor, uMidSkyColor, tLow);
    col = mix(col, uZenithColor, tHigh);

    // Soft misty horizon glow band (Phase 2 alpine day)
    float band = exp(-pow((h - 0.03) * 6.0, 2.0));
    col += uGlowColor * band * uGlowStrength;

    // Phase 3 Volcanic Night Sky: warm amber-orange concentrated right/behind volcano, dark plum-slate lower-left for Act 3 text
    float radialLift = exp(-abs(vDir.x - 0.18) * 1.6) * 0.10;
    float hLift = h - radialLift * 0.55;
    float rightVolcMask = smoothstep(-0.32, 0.42, vDir.x);
    vec3 duskZenith = mix(vec3(0.027, 0.102, 0.169), vec3(0.043, 0.062, 0.125), smoothstep(0.35, 0.90, h));
    vec3 duskViolet = vec3(0.184, 0.130, 0.235);
    vec3 rightAmberLow = mix(vec3(0.760, 0.340, 0.180), vec3(0.953, 0.490, 0.260), exp(-pow((hLift - 0.05) * 5.6, 2.0)));
    vec3 leftPlumLow = mix(vec3(0.212, 0.145, 0.188), vec3(0.114, 0.094, 0.157), smoothstep(0.02, 0.24, h)); // #362530 -> #1D1828
    vec3 horizTarget = mix(leftPlumLow, rightAmberLow, rightVolcMask);
    vec3 duskHoriz = mix(vec3(0.027, 0.102, 0.169), horizTarget, uPeachDim);

    vec3 duskCol = mix(duskHoriz, duskViolet, smoothstep(0.02, 0.30, hLift));
    duskCol = mix(duskCol, duskZenith, smoothstep(0.24, 0.68, hLift));
    // Smooth dark basalt-plum below horizon (zero brown fog wash)
    vec3 duskUnder = mix(vec3(0.027, 0.102, 0.169), vec3(0.075, 0.070, 0.095), uPeachDim);
    float belowHorz = 1.0 - smoothstep(-0.20, 0.02, h);
    duskCol = mix(duskCol, duskUnder, belowHorz);
    duskCol = mix(vec3(0.027, 0.102, 0.169), duskCol, smoothstep(-0.24, -0.05, h));

    // Square grid stars replaced by dedicated circular THREE.Points starfield shader

    // Phase 2 Crisp Alpine Daylight Sky: #0E3A6B cobalt -> #3478AE alpine blue -> #B8E4FA cyan -> #E0F2FE behind left text
    vec3 alpineZenith = vec3(0.055, 0.227, 0.420);  // #0E3A6B
    vec3 alpineMid    = vec3(0.204, 0.471, 0.682);  // #3478AE
    vec3 alpineLower  = vec3(0.722, 0.894, 0.980);  // #B8E4FA
    vec3 alpineHoriz  = vec3(0.878, 0.949, 0.996);  // #E0F2FE

    vec3 dawnCol = mix(alpineLower, alpineMid, smoothstep(0.06, 0.34, h));
    dawnCol = mix(dawnCol, alpineZenith, smoothstep(0.32, 0.78, h));

    // Keep lower-left band behind Act 2 text bright (#B8E4FA -> #E0F2FE)
    float leftTextZone = (1.0 - smoothstep(-0.32, 0.24, vDir.x)) * (1.0 - smoothstep(0.06, 0.32, h)) * smoothstep(-0.04, 0.05, h);
    dawnCol = mix(dawnCol, mix(alpineHoriz, alpineLower, smoothstep(0.08, 0.28, h)), leftTextZone * 0.82);

    // Subtle off-frame upper-right directional sun warmth (no harsh lens flare)
    vec3 alpineSunDir = normalize(vec3(0.68, 0.44, -0.58));
    float aSunGlow = pow(max(dot(normalize(vDir), alpineSunDir), 0.0), 9.0) * 0.14;
    dawnCol += vec3(0.98, 0.95, 0.88) * aSunGlow;

    // Soft irregular layered white clouds drifting gently across upper sky
    float cloudBandMask = smoothstep(0.16, 0.30, h) * (1.0 - smoothstep(0.58, 0.80, h)) * smoothstep(0.2, -0.2, vDir.z);
    if (cloudBandMask > 0.004) {
      vec3 cp = vec3(vDir.x * 2.6 + uTime * 0.009, h * 7.8, vDir.z * 2.0);
      float c1 = mwFbm(cp);
      float c2 = mwFbm(cp * 2.35 + vec3(-uTime * 0.006, 1.4, 2.1));
      float c3 = mwFbm(cp * 4.1 + vec3(uTime * 0.004, -0.9, 1.3));
      float cloudDens = smoothstep(0.48, 0.82, c1 * 0.56 + c2 * 0.30 + c3 * 0.14) * cloudBandMask;
      vec3 cloudCol = mix(vec3(0.84, 0.91, 0.97), vec3(0.98, 0.99, 1.00), smoothstep(0.20, 0.48, h));
      dawnCol = mix(dawnCol, cloudCol, cloudDens * 0.52);
    }

    // uZenith/Mid/Horizon/Glow come from THREE.Color (already linear); dawn/dusk/valley literals are sRGB
    vec3 dawnColLin = pow(max(dawnCol, vec3(0.0)), vec3(2.2));
    vec3 duskColLin = pow(max(duskCol, vec3(0.0)), vec3(2.2));
    vec3 valleyColLin = pow(vec3(0.878, 0.949, 0.996), vec3(2.2)); // #E0F2FE alpine horizon

    col = mix(col, dawnColLin, uValleyMistWeight);
    col = mix(col, duskColLin, uVolcanoSkyWeight);

    // Subtle haze floor below horizon during Phase 2 dawn
    float valleyMask = 1.0 - smoothstep(-0.08, 0.08, vDir.y);
    col = mix(col, valleyColLin, valleyMask * uValleyMistWeight * 0.55);

    // Scene 1: Deep Midnight-Navy Sky (#020917 -> #061E34) + Accurate Astrophotography Milky Way
    float phase1Sky = 1.0 - smoothstep(0.18, 0.26, uProgress);
    if (phase1Sky > 0.002) {
      vec3 nd = normalize(vDir);
      float hAbs = max(0.0, nd.y);
      vec3 p1Zenith = vec3(0.008, 0.035, 0.090); // #020917 deep midnight-navy zenith
      vec3 p1Horiz  = vec3(0.024, 0.118, 0.204); // #061E34 dark polar horizon
      vec3 p1Sky = mix(p1Horiz, p1Zenith, smoothstep(-0.02, 0.48, hAbs));

      // Diagonal Milky Way arching across the upper sky (low-contrast, complements teal aurora)
      float fwdMask = smoothstep(0.18, -0.28, nd.z);
      float upperMask = smoothstep(0.08, 0.24, nd.y);
      float leftQuiet = 0.42 + 0.58 * smoothstep(-0.55, 0.10, nd.x);
      float mwAcross = nd.x * 0.56 + nd.y * 0.83 - 0.36;
      float mwAlong  = nd.x * 0.83 - nd.y * 0.56;
      float warp = (mwFbm(nd * 3.8 + vec3(0.6, -0.5, 1.1)) - 0.5) * 0.15;
      float mwDist = mwAcross + warp;

      float outerEnv = exp(-mwDist * mwDist * 13.0);
      float coreFocusT = (mwAlong - 0.14) * 1.85;
      float coreFocus = exp(-(coreFocusT * coreFocusT));
      float coreEnv  = exp(-mwDist * mwDist * 42.0) * (0.42 + 0.58 * coreFocus);

      float cloudB = mwFbm(nd * 5.2 + vec3(1.8, 0.4, -1.1));
      float cloudF = mwFbm(nd * 11.8 + vec3(-1.2, 2.8, 0.7));
      float neb = smoothstep(0.26, 0.84, cloudB * 0.58 + cloudF * 0.42);
      float hAlphaPocket = smoothstep(0.58, 0.84, mwFbm(nd * 9.6 + vec3(-2.4, 1.1, 3.2))) * exp(-mwDist * mwDist * 28.0);

      // High-contrast FBM dark dust rifts (#040914) cutting diagonally through the center of the band
      float riftN1 = mwFbm(nd * 10.2 + vec3(0.2, 1.3, -1.9));
      float riftN2 = mwFbm(nd * 16.5 + vec3(2.9, -0.8, 1.4));
      float riftT1 = (mwDist - 0.012) * 26.0;
      float riftT2 = (mwDist + 0.026) * 34.0;
      float rift1 = exp(-(riftT1 * riftT1)) * smoothstep(0.38, 0.72, riftN1);
      float rift2 = exp(-(riftT2 * riftT2)) * smoothstep(0.42, 0.76, riftN2);
      float dustRift = max(rift1, rift2 * 0.78);

      // Astrophotography palette (sRGB literals converted to linear below)
      vec3 cOuterDeep  = vec3(0.169, 0.298, 0.494); // #2B4C7E cool deep steel-blue
      vec3 cOuterLight = vec3(0.290, 0.435, 0.647); // #4A6FA5 cobalt star-cloud halo
      vec3 cCoreGold   = vec3(0.831, 0.639, 0.451); // #D4A373 warm pale gold
      vec3 cCoreCream  = vec3(0.910, 0.788, 0.627); // #E8C9A0 dusty amber-cream
      vec3 cHAlpha     = vec3(0.620, 0.420, 0.518); // #9E6B84 faint dusty rose-magenta
      vec3 cDustLane   = vec3(0.016, 0.035, 0.078); // #040914 dark dust rift

      vec3 mwCol = mix(cOuterDeep, cOuterLight, cloudB) * outerEnv * (0.42 + 0.58 * neb) * 0.34;
      mwCol += mix(cCoreGold, cCoreCream, coreFocus) * coreEnv * (0.45 + 0.55 * cloudF) * 0.28;
      mwCol += cHAlpha * hAlphaPocket * 0.14;
      mwCol = mix(mwCol, cDustLane, clamp(dustRift * 0.88, 0.0, 0.88) * outerEnv);
      p1Sky += mwCol * fwdMask * upperMask * leftQuiet;

      // Subtle cool teal horizon glow behind the low aurora (atmosphere only, zero purple/pink)
      float lowTealT = (nd.y - 0.05) * 8.5;
      float lowTealH = exp(-(lowTealT * lowTealT));
      float rightBias = smoothstep(-0.35, 0.45, nd.x);
      p1Sky += vec3(0.035, 0.20, 0.22) * lowTealH * rightBias * fwdMask * 0.26;

      // Soft cold-teal atmospheric airglow hugging the horizon (#0A243A @ ~0.22)
      float horzAirglowMask = 1.0 - smoothstep(0.0, 0.14, abs(nd.y));
      p1Sky += vec3(0.039, 0.141, 0.227) * horzAirglowMask * 0.22;

      // Convert sRGB Scene 1 sky to linear before blending into linear EffectComposer buffer
      vec3 p1SkyLin = pow(max(p1Sky, vec3(0.0)), vec3(2.2));
      col = mix(col, p1SkyLin, phase1Sky);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

// --- Infinite Dark Polar Sea Shader (non-striped diagonal waves + keel translucency) ---
const waterVertexShader = `
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const waterFragmentShader = `
  ${noise}
  uniform float uTime;
  uniform float uOpacity;
  uniform float uIceCenterX;
  uniform float uIceScale;
  varying vec3 vWorldPos;

  void main() {
    vec2 p = vWorldPos.xz;
    vec2 iceRel = p - vec2(uIceCenterX, 0.0);
    float dist = length(p);
    float iceDist = length(iceRel);

    float radialAlpha = 1.0 - smoothstep(6.0, 28.0, dist);
    if (radialAlpha <= 0.002) discard;

    // Layer slow large swells + fine wind ripples (zero concentric bullseye rings)
    float t1 = uTime * 0.18;
    float t2 = uTime * 0.26;
    float largeSwell = snoise(vec3(p.x * 0.34 + t1 * 0.55, p.y * 0.68 - t1 * 0.28, t1 * 0.3)) * 0.60;
    float midWave    = snoise(vec3(p.x * 1.15 - t1 * 0.72, p.y * 1.75 + t1 * 0.42, 2.3 + t1 * 0.35)) * 0.28;
    float fineRipple = snoise(vec3(p.x * 3.8 + t2 * 0.65, p.y * 4.4 - t2 * 0.40, 5.1)) * 0.12;
    float swellH = largeSwell + midWave + fineRipple;

    float gx = dFdx(swellH);
    float gy = dFdy(swellH);
    vec3 N = normalize(vec3(-gx * 1.65, 1.0, -gy * 1.65));

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 keyDir = normalize(vec3(0.42, 0.50, -0.75));
    vec3 H = normalize(keyDir + V);
    float spec = pow(max(0.0, dot(N, H)), 96.0) * (0.45 + 0.55 * (midWave + 0.5));
    float fresnel = pow(max(0.0, 1.0 - max(0.0, dot(N, V))), 3.4);

    vec3 deepSea = vec3(0.010, 0.044, 0.086);
    vec3 horizonBg = vec3(0.027, 0.102, 0.169); // #071A2B seamless horizon blend
    vec3 tealSub = vec3(0.055, 0.520, 0.640);   // subtle glacial teal

    // Soft distorted vertical aurora reflection column (25-35% opacity) + aurora specular glints
    vec3 R = reflect(-V, N);
    float aurVertMask = smoothstep(0.02, 0.26, R.y) * (1.0 - smoothstep(0.32, 0.80, R.y));
    float aurHorizBias = smoothstep(-0.32, 0.18, R.x);
    float aurDistort = snoise(vec3(p.x * 0.68 + swellH * 2.8, p.y * 0.18 - uTime * 0.12, 1.1)) * 0.5 + 0.5;
    vec3 aurMint = vec3(0.16, 0.78, 0.66);
    vec3 aurViolet = vec3(0.36, 0.38, 0.86);
    vec3 aurReflCol = mix(aurMint, aurViolet, clamp(R.y * 1.15, 0.0, 1.0));
    float aurReflAmt = aurVertMask * aurHorizBias * (0.42 + 0.58 * aurDistort) * (0.22 + 0.18 * fresnel);

    vec3 aurSpecH = normalize(normalize(vec3(0.28, 0.42, -0.86)) + V);
    float aurGlint = pow(max(0.0, dot(N, aurSpecH)), 48.0) * aurHorizBias * 0.28;

    // Thin, slightly lighter horizon line
    float horizonLine = smoothstep(14.0, 23.0, dist) * (1.0 - smoothstep(23.0, 28.0, dist)) * 0.14;
    // Gentle darkening toward the camera only
    float nearDarken = 0.62 + 0.38 * smoothstep(2.0, 10.5, dist);

    // Subtle crisp foam ring hugging the scaled iceberg waterline
    float ringR = 1.68 * uIceScale;
    float foamNoise = snoise(vec3(iceRel * 3.1, uTime * 0.24)) * 0.5 + 0.5;
    float foamDist = iceDist - (ringR + (foamNoise - 0.5) * 0.24);
    float foamRing = exp(-(foamDist * foamDist) * 18.0) * (0.35 + 0.65 * foamNoise);
    float baseTeal = exp(-max(0.0, iceDist - ringR * 0.78) * 1.45) * 0.095;

    vec3 col = mix(deepSea, horizonBg, smoothstep(5.5, 22.0, dist)) * nearDarken;
    col += vec3(0.24, 0.42, 0.56) * horizonLine;
    col += tealSub * baseTeal;
    col += aurReflCol * aurReflAmt * radialAlpha;
    col += aurMint * aurGlint * radialAlpha;
    col += vec3(0.78, 0.88, 0.94) * foamRing * 0.24;
    col += vec3(0.68, 0.90, 1.0) * (spec * 0.56 + fresnel * 0.16);

    float alpha = clamp(radialAlpha * 0.95 + foamRing * 0.12, 0.0, 1.0) * uOpacity;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Folded 3D Polar Aurora Curtains (curved sweeping base, varied ray heights, capped mint/teal) ---
const auroraVertexShader = `
  uniform float uTime;
  uniform float uPhaseOffset;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    // Gentle S-curve folded curtain in depth + slow sweeping sine arch in Y
    pos.z += sin(uv.x * 4.8 + uTime * 0.18 + uPhaseOffset) * 2.2
           + cos(uv.x * 2.4 - uTime * 0.12 + uPhaseOffset * 0.75) * 1.4;
    pos.y += sin(uv.x * 3.8 + uTime * 0.14 + uPhaseOffset) * 0.72
           + cos(uv.x * 2.1 - uTime * 0.09 + uPhaseOffset * 1.2) * 0.36;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const auroraFragmentShader = `
  ${noise}
  uniform float uTime;
  uniform float uOpacity;
  uniform float uIntensity;
  uniform float uPhaseOffset;
  varying vec2 vUv;

  void main() {
    // Organic curved base line so aurora never forms a straight horizontal stripe
    float baseCurve = 0.08 + sin(vUv.x * 5.2 + uTime * 0.15 + uPhaseOffset) * 0.06
      + snoise(vec3(vUv.x * 3.2 - uTime * 0.05, 0.4, uPhaseOffset)) * 0.05;
    float localY = vUv.y - baseCurve;

    // Varying ray heights (50% - 100% of remaining curtain height)
    float rayHeight = 0.50 + 0.50 * (snoise(vec3(vUv.x * 10.5 + uTime * 0.05, 1.7, uPhaseOffset)) * 0.5 + 0.5);
    float normY = localY / max(0.28, rayHeight * 0.85);

    // Tall, narrow vertical rays stretched along X
    float rayA = snoise(vec3(vUv.x * 30.0 + uTime * 0.08, vUv.y * 1.2, uPhaseOffset)) * 0.5 + 0.5;
    float rayB = snoise(vec3(vUv.x * 58.0 - uTime * 0.06, vUv.y * 1.6, uPhaseOffset + 3.1)) * 0.5 + 0.5;
    float rayMask = smoothstep(0.26, 0.88, rayA * 0.65 + rayB * 0.35);

    // Sharp crisp lower edge fading softly upward; lower behind left headline, weighted center/right
    float bottomEdge = smoothstep(-0.02, 0.10, localY);
    float topFade = pow(max(0.0, 1.0 - clamp(normY, 0.0, 1.0)), 1.9);
    float horizFade = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));
    float leftSubdue = 0.22 + 0.78 * smoothstep(0.08, 0.56, vUv.x);
    float pulse = 0.86 + 0.14 * sin(vUv.x * 6.0 - uTime * 0.28 + uPhaseOffset);
    float env = bottomEdge * topFade * horizFade * leftSubdue * pulse;

    // Capped mint/teal emission (never blows out to white under HDR Bloom)
    vec3 magentaCol = vec3(0.88, 0.42, 0.66); // subtle N2 fringe near lowest base
    vec3 mintCol    = vec3(0.16, 0.78, 0.64); // crisp mint/teal
    vec3 tealCol    = vec3(0.12, 0.68, 0.66);
    vec3 violetCol  = vec3(0.36, 0.38, 0.86);

    vec3 lowCol = mix(magentaCol, mintCol, smoothstep(0.0, 0.10, localY));
    vec3 col = mix(lowCol, mix(tealCol, violetCol, smoothstep(0.28, 0.85, normY)), smoothstep(0.08, 0.42, normY));
    col = min(col, vec3(0.86)); // stay crisp teal/mint, never blow out to white

    float alpha = clamp(rayMask * env * uIntensity * 1.32, 0.0, 0.92) * uOpacity;
    if (alpha <= 0.002) discard;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Background Ridge Shader (fades lower skirt smoothly into pale alpine mist #CFE6F5) ---
const ridgeVertexShader = `
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = viewMatrix * worldPos;
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ridgeFragmentShader = `
  ${noise}
  uniform vec3 uBaseColor;
  uniform vec3 uMistColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uAlpineWeight;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec3 V = normalize(vViewPos);
    vec3 rawFlat = cross(dFdx(-vViewPos), dFdy(-vViewPos));
    float flatLen = length(rawFlat);
    vec3 N = flatLen > 1e-5 ? (rawFlat / flatLen) : normalize(vNormal);
    if (dot(N, V) < 0.0) N = -N;

    vec3 sunDir = normalize(vec3(0.76, 0.56, 0.34));
    float diff = max(0.0, dot(N, sunDir));
    // Soft cloud-shadow mottling across distant ridged silhouettes
    float rCloud = snoise(vec3(vWorldPos.x * 0.16 + uTime * 0.018, vWorldPos.z * 0.12, 1.7)) * 0.5 + 0.5;
    float rShade = mix(0.82, 1.08, smoothstep(0.25, 0.78, rCloud));
    vec3 rockLit = uBaseColor * (0.76 + diff * 0.34) * rShade;
    // Distance-based aerial perspective: subtle detail on Layer 1 -> soft low-contrast atmospheric haze on Layer 3
    float hazeFactor = clamp((abs(vWorldPos.z) - 9.5) / 14.0, 0.0, 0.72);
    vec3 horizonHaze = pow(vec3(0.682, 0.804, 0.898), vec3(2.2)); // #AECDE5
    vec3 ridgeColor = mix(rockLit, horizonHaze, hazeFactor * 0.62);

    float mistMix = 1.0 - smoothstep(-0.75, 0.40, vWorldPos.y);
    vec3 col = mix(ridgeColor, uMistColor, mistMix * 0.32);
    float mistNoise = snoise(vec3(vWorldPos.x * 0.25 + uTime * 0.08, vWorldPos.z * 0.25, 0.0)) * 0.35;
    float mistHeightCap = 1.0 - smoothstep(-0.05, 0.16, vWorldPos.y);
    float valleyMist = (1.0 - smoothstep(-1.4, 0.14, vWorldPos.y + mistNoise)) * mistHeightCap * uAlpineWeight * 0.12;
    col = mix(col, pow(vec3(0.494, 0.584, 0.671), vec3(2.2)), clamp(valleyMist, 0.0, 0.12));

    float alphaFade = smoothstep(-3.2, 0.25, vWorldPos.y);
    float alpha = uOpacity * alphaFade;
    if (alpha <= 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// --- Mist-Blended Organic Pine Treeline Shader (bottom 40% dissolves into #CFE6F5) ---
const treelineVertexShader = `
  varying float vLocalY;
  void main() {
    vLocalY = position.y;
    vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const treelineFragmentShader = `
  uniform vec3 uColor;
  uniform vec3 uMistColor;
  uniform float uOpacity;
  varying float vLocalY;
  void main() {
    float mistBlend = 1.0 - smoothstep(0.0, 0.40, vLocalY);
    vec3 col = mix(uColor, uMistColor, mistBlend * 0.62);
    float alphaFade = smoothstep(0.0, 0.20, vLocalY);
    float alpha = uOpacity * (0.64 + 0.36 * alphaFade);
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// --- Cascading Alpine Waterfall Foam Shader (#E0F2FE / #B9E8F5, never neon) ---
const waterfallVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const waterfallFragmentShader = `
  ${noise}
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float flow1 = snoise(vec3(vUv.x * 8.5, vUv.y * 4.8 + uTime * 2.8, 0.4)) * 0.5 + 0.5;
    float flow2 = snoise(vec3(vUv.x * 16.0, vUv.y * 9.5 + uTime * 4.3, 1.9)) * 0.5 + 0.5;
    float streaks = smoothstep(0.28, 0.88, flow1 * 0.62 + flow2 * 0.38);

    float edgeX = smoothstep(0.0, 0.28, vUv.x) * (1.0 - smoothstep(0.72, 1.0, vUv.x));
    float edgeY = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.84, 1.0, vUv.y));
    float plungeFoam = (1.0 - smoothstep(0.0, 0.28, vUv.y)) * 0.40;

    vec3 waterCyan = vec3(0.725, 0.910, 0.961); // #B9E8F5
    vec3 foamWhite = vec3(0.878, 0.949, 0.996); // #E0F2FE
    vec3 col = mix(waterCyan, foamWhite, clamp(streaks * 0.85 + plungeFoam, 0.0, 1.0));

    float alpha = edgeX * edgeY * (0.68 + streaks * 0.24 + plungeFoam * 0.18) * uOpacity;
    if (alpha <= 0.002) discard;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Diagonal Valley Cloud-Inversion River Shader (#F0F6FC sunlit tops -> #7B96B4 slate undersides) ---
const cloudRiverVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec2 scale = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
    mvCenter.xy += (uv - 0.5) * scale;
    gl_Position = projectionMatrix * mvCenter;
  }
`;

const cloudRiverFragmentShader = `
  ${noise}
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uSeed;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    float texA = texture2D(uMap, vUv).a;
    float f = snoise(vec3(vUv * 3.2 + vec2(uSeed * 7.0 + uTime * 0.05, 0.0), uSeed * 3.0)) * 0.5 + 0.5;
    float mask = texA * smoothstep(0.18, 0.82, f * 0.55 + texA * 0.55);
    vec3 bottomCol = vec3(0.482, 0.588, 0.706); // #7B96B4
    vec3 topCol = vec3(0.941, 0.965, 0.988);    // #F0F6FC
    vec3 col = mix(bottomCol, topCol, smoothstep(0.15, 0.85, vUv.y));
    float alpha = mask * uOpacity;
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Crisp Hard-Edged Bottom-Left Pine-Slate Ridge Shader (#0F1F22 -> #1A3133, conifer crest) ---
const fgDawnRidgeVertexShader = `
  varying vec3 vWorldPos;
  varying float vCrest;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vCrest = uv.y;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const fgDawnRidgeFragmentShader = `
  ${noise}
  uniform float uOpacity;
  varying vec3 vWorldPos;
  varying float vCrest;
  void main() {
    vec3 rawFlat = cross(dFdx(vWorldPos), dFdy(vWorldPos));
    float fl = length(rawFlat);
    vec3 N = fl > 1e-5 ? normalize(rawFlat) : vec3(0.0, 1.0, 0.0);
    float diff = max(0.0, dot(N, normalize(vec3(0.85, 0.32, 0.42))));
    vec3 pineDeep = vec3(0.051, 0.114, 0.133); // #0D1D22
    vec3 pineMid = vec3(0.090, 0.173, 0.192);  // subtle sunlit crest facet
    // Subtle dark conifer canopy texture near upper ridge crest (NO blurry alpha edge)
    float coniferTex = snoise(vec3(vWorldPos.x * 9.5, vWorldPos.y * 4.5, 0.4)) * 0.5 + 0.5;
    float crestBand = smoothstep(0.74, 0.98, vCrest);
    vec3 col = mix(pineDeep, pineMid, clamp(diff * 0.58 + 0.08, 0.0, 1.0));
    col *= mix(1.0, 0.78 + coniferTex * 0.26, crestBand);
    gl_FragColor = vec4(col, uOpacity);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Single GPU-Animated InstancedMesh Shader for 3D Tumbling Sakura Petals (1 Draw Call, 0 CPU Loop) ---
const sakuraInstVertexShader = `
  attribute vec3 aOffset;
  attribute vec4 aSeed; // x=speed, y=phase, z=scale, w=colorMix
  uniform float uTime;
  uniform float uProgress;
  varying float vColorMix;
  varying float vTip;
  varying float vBacklight;
  varying vec2 vPetalUv;
  varying float vIsNear;

  void main() {
    float speed = aSeed.x;
    float phase = aSeed.y;
    float sc = aSeed.z;
    vColorMix = aSeed.w;
    vTip = clamp((position.y + 0.05) / 0.10, 0.0, 1.0);
    vPetalUv = vec2(position.x / 0.028, position.y / 0.050);
    vIsNear = step(1.9, aOffset.z);

    // Continuous diagonal right-to-left wind drift + smooth wrap inside frustum
    float sweepOut = smoothstep(0.45, 0.51, uProgress);
    float windX = aOffset.x - uTime * (0.42 + speed * 0.24) - sweepOut * 5.2;
    float windY = aOffset.y - uTime * (0.16 + speed * 0.10) + sin(uTime * speed + phase) * 0.22;
    float wrapX = mix(mod(windX + 6.4, 12.8) - 6.4, windX, step(0.10, sweepOut));
    float wrapY = mod(windY + 1.6, 6.2) - 1.6;
    float driftZ = aOffset.z + cos(uTime * (speed * 0.7) + phase * 1.3) * 0.18;

    // 3D sinusoidal pitch / roll / yaw tumble
    float rx = uTime * (speed * 1.15) + phase;
    float ry = uTime * (speed * 0.85) + phase * 1.7;
    float rz = sin(uTime * speed + phase) * 1.1 + phase;

    vec3 p = position * sc;
    float cx = cos(rx), sx = sin(rx);
    float cy = cos(ry), sy = sin(ry);
    float cz = cos(rz), sz = sin(rz);

    // Rotate X -> Y -> Z
    p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
    p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
    p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);

    vec3 n = normal;
    n = vec3(n.x, n.y * cx - n.z * sx, n.y * sx + n.z * cx);
    n = vec3(n.x * cy + n.z * sy, n.y, -n.x * sy + n.z * cy);
    n = vec3(n.x * cz - n.y * sz, n.x * sz + n.y * cz, n.z);

    vec3 sunDir = normalize(vec3(0.58, 0.30, -0.72));
    vBacklight = pow(max(0.0, abs(dot(normalize(n), sunDir))), 1.6);

    vec3 worldPos = p + vec3(wrapX, wrapY, driftZ);
    gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
  }
`;

const sakuraInstFragmentShader = `
  uniform float uOpacity;
  varying float vColorMix;
  varying float vTip;
  varying float vBacklight;
  varying vec2 vPetalUv;
  varying float vIsNear;

  void main() {
    // Soft rounded teardrop/oval petal mask (eliminates sharp shard corners)
    float tipW = mix(0.55, 1.02, smoothstep(-0.9, 0.55, vPetalUv.y));
    float rx = vPetalUv.x * 2.4;
    float notch = 0.14 * exp(-rx * rx) * smoothstep(0.35, 0.85, vPetalUv.y);
    vec2 q = vec2(vPetalUv.x / max(0.35, tipW), (vPetalUv.y + notch) * 0.92);
    float petalMask = 1.0 - smoothstep(0.58, 0.98, length(q));

    vec3 cWhitePink = vec3(1.000, 0.945, 0.949); // #FFF1F2
    vec3 cSoftPink  = vec3(0.984, 0.812, 0.910); // #FBCFE8
    vec3 cRosePink  = vec3(0.976, 0.659, 0.831); // #F9A8D4
    vec3 baseCol = vColorMix < 0.5
      ? mix(cWhitePink, cSoftPink, vColorMix * 2.0)
      : mix(cSoftPink, cRosePink, (vColorMix - 0.5) * 2.0);
    // Subtle tip blush & warm sun backlighting
    vec3 col = mix(baseCol * 0.94, baseCol * 1.05, vTip) + vec3(1.0, 0.90, 0.78) * vBacklight * 0.22;
    float layerAlpha = mix(1.0, 0.72, vIsNear);
    float alpha = petalMask * layerAlpha * uOpacity;
    if (alpha <= 0.008) discard;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Procedural Crescent Moon Shader (upper-left counterbalance, FBM lunar maria + halo) ---
const moonVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const moonFragmentShader = `
  ${noise}
  uniform float uOpacity;
  varying vec2 vUv;

  float fbmMoon(vec2 p) {
    float v = 0.0;
    v += 0.54 * (snoise(vec3(p, 0.5)) * 0.5 + 0.5);
    v += 0.30 * (snoise(vec3(p * 2.1, 1.7)) * 0.5 + 0.5);
    v += 0.16 * (snoise(vec3(p * 4.3, 3.1)) * 0.5 + 0.5);
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float dMain = length(p);
    float dShadow = length(p - vec2(0.24, 0.14));
    // Soft dreamy outer crescent edge + gently feathered inner terminator
    float crescent = (1.0 - smoothstep(0.585, 0.62, dMain)) * smoothstep(0.54, 0.61, dShadow);

    // Low-frequency subtle lunar maria (~8% variation, eliminates crumpled-metal look)
    float maria = fbmMoon(p * 2.4);
    vec3 moonCol = mix(vec3(0.84, 0.88, 0.94), vec3(0.96, 0.97, 0.99), smoothstep(0.25, 0.80, maria));

    float dQuad = length(vUv - 0.5);
    float edgeFade = 1.0 - smoothstep(0.28, 0.49, dQuad);
    float halo = exp(-dMain * 2.4) * 0.18 * edgeFade;
    vec3 haloCol = vec3(0.796, 0.835, 0.882); // #CBD5E1 lavender-silver

    vec3 col = mix(haloCol, moonCol, crescent);
    float alpha = clamp(crescent + halo, 0.0, 1.0) * edgeFade * uOpacity;
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Circular Soft Pinpoint Starfield Shader (eliminates blocky square stars) ---
const starVertexShader = `
  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aColor;
  uniform float uTime;
  varying float vTwinkle;
  varying vec3 vColor;
  varying float vDirY;
  void main() {
    vColor = aColor;
    vDirY = normalize(position).y;
    vTwinkle = 0.78 + 0.22 * sin(uTime * (0.65 + aSeed * 1.05) + aSeed * 21.0); // fixed stars, subtle twinkle
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const starFragmentShader = `
  uniform float uOpacity;
  varying float vTwinkle;
  varying vec3 vColor;
  varying float vDirY;
  void main() {
    float horizonFade = smoothstep(0.02, 0.10, vDirY);
    if (horizonFade <= 0.002) discard;
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float starAlpha = pow(max(0.0, 1.0 - dist * 2.0), 2.5) * vTwinkle * horizonFade * uOpacity;
    if (starAlpha <= 0.004) discard;
    gl_FragColor = vec4(pow(max(vColor, vec3(0.0)), vec3(2.2)) * 1.25, starAlpha);
  }
`;

// --- Luminous Backlit Dusk Plume Shader (golden-apricot -> coral-peach/violet-rose -> crimson) ---
const ashPlumeVertexShader = `
  uniform float uRot;
  varying vec2 vUv;
  varying float vPlumeWorldY;
  void main() {
    vUv = uv;
    float c = cos(uRot);
    float s = sin(uRot);
    vec2 local = uv - 0.5;
    vec2 rotLocal = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
    vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec2 scale = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
    mvCenter.xy += rotLocal * scale;
    vPlumeWorldY = modelMatrix[3].y + rotLocal.y * scale.y;
    gl_Position = projectionMatrix * mvCenter;
  }
`;

const ashPlumeFragmentShader = `
  ${noise}
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uAge;
  uniform float uSeed;
  uniform float uTime;
  varying vec2 vUv;
  varying float vPlumeWorldY;
  void main() {
    // Soft Gaussian envelope eroded by domain-warped curl/fBM noise (eliminates visible stacked-ball puff spheres)
    vec2 p = vUv - 0.5;
    float dist = length(p) * 2.0;
    vec2 curl = vec2(
      snoise(vec3(vUv * 2.8 - vec2(0.0, uTime * 0.45), uSeed * 4.3)),
      snoise(vec3(vUv * 2.8 + vec2(3.1, -uTime * 0.38), uSeed * 8.1))
    ) * 0.19;
    vec2 wUv = vUv + curl;
    float f1 = snoise(vec3(wUv * 3.8 - vec2(0.0, uTime * 0.48), uSeed * 3.1)) * 0.5 + 0.5;
    float f2 = snoise(vec3(wUv * 8.2 - vec2(uTime * 0.10, uTime * 0.72), uSeed * 7.3)) * 0.5 + 0.5;
    float f3 = snoise(vec3(wUv * 16.5 - vec2(0.0, uTime * 0.90), uSeed * 11.2)) * 0.5 + 0.5;
    float billow = pow(max(0.0, f1 * 0.48 + f2 * 0.34 + f3 * 0.18), 1.2);
    float softEnv = exp(-dist * dist * 2.95) * (1.0 - smoothstep(0.62, 0.98, dist));
    float eroded = smoothstep(0.18, 0.76, billow * 0.82 + softEnv * 0.48);
    float mask = softEnv * eroded;

    // Dense dark charcoal upper ash (#14121A core -> #23202E ridges) occluding stars behind smoke column
    vec3 ashDark = vec3(0.078, 0.071, 0.102); // #14121A
    vec3 ashMid  = vec3(0.137, 0.125, 0.180); // #23202E
    vec3 ashCol = mix(ashDark, ashMid, clamp(billow * 0.85 + (vUv.x - 0.3) * 0.24, 0.0, 1.0));

    // Faint cool moonlight rim (#4D6B94) catching the upper-left billowing ash silhouette
    float moonLeft = 1.0 - smoothstep(0.14, 0.58, vUv.x);
    float moonEdgeBand = smoothstep(0.10, 0.42, softEnv) * (1.0 - smoothstep(0.45, 0.86, softEnv));
    float moonHigh = smoothstep(0.24, 0.82, uAge);
    vec3 moonTint = vec3(0.302, 0.420, 0.580); // #4D6B94
    ashCol = mix(ashCol, moonTint, moonLeft * moonEdgeBand * moonHigh * (0.22 + 0.16 * billow));

    // Warm fiery amber-orange under-scattering (#FF6E1F) tightly centered inside central crater vent throat
    float lowerMask = 1.0 - smoothstep(0.04, 0.32, uAge);
    float ix = (vUv.x - 0.5) / 0.26;
    float interiorX = exp(-(ix * ix));
    float undersideY = 1.0 - smoothstep(0.16, 0.78, vUv.y);
    float pulse = 0.88 + 0.12 * sin(uTime * 1.9 + uSeed * 4.0);
    float underGlow = lowerMask * interiorX * undersideY * (0.58 + 0.42 * billow) * pulse;
    vec3 ventAmber = vec3(1.000, 0.431, 0.122); // #FF6E1F
    vec3 ventCore  = vec3(1.000, 0.625, 0.210);
    vec3 col = mix(ashCol, mix(ventAmber, ventCore, clamp(underGlow * 0.65, 0.0, 1.0)), clamp(underGlow * 0.94, 0.0, 0.94));

    // Smoothly fade upper ash column to opacity 0 BEFORE the top 8% of viewport (no hard clipping on browser bar)
    float topSafeFade = 1.0 - smoothstep(3.65, 4.44, vPlumeWorldY);
    float alpha = clamp(mask * uOpacity * 1.38, 0.0, 0.86) * topSafeFade;
    if (alpha <= 0.005) discard;
    vec3 colLin = pow(max(col, vec3(0.0)), vec3(2.2));
    colLin += vec3(1.000, 0.270, 0.032) * pow(max(0.0, underGlow), 1.5) * 0.48 * topSafeFade;
    gl_FragColor = vec4(colLin, alpha);
  }
`;

// --- Restrained Throat Embers Shader (#FEF08A -> #F97316, tiny 1.2–2.2px golden-amber sparks) ---
const emberVertexShader = `
  attribute float aLife;
  attribute float aSize;
  varying float vLife;
  void main() {
    vLife = aLife;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const emberFragmentShader = `
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vLife;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (d > 1.0) discard;
    float core = 1.0 - smoothstep(0.25, 1.0, d);
    vec3 cHot = vec3(1.000, 0.604, 0.180);  // #FF9A2E
    vec3 cMid = vec3(1.000, 0.302, 0.071);  // #FF4D12
    vec3 cCool = vec3(0.420, 0.098, 0.031); // #6B1908
    vec3 col = vLife < 0.35
      ? cHot
      : vLife < 0.72
        ? mix(cHot, cMid, (vLife - 0.35) / 0.37)
        : mix(cMid, cCool, (vLife - 0.72) / 0.28);
    col *= (1.0 + core * 0.42); // Restrained HDR ember spark cores
    float fadeIn = smoothstep(0.0, 0.05, vLife);
    float fadeOut = 1.0 - smoothstep(0.68, 1.0, vLife);
    float alpha = core * fadeIn * fadeOut * uOpacity;
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Secondary Discovery Rainbow Spectral Arc Shader (soft Gaussian band falloff) ---
const rainbowVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const rainbowFragmentShader = `
  uniform float uOpacity;
  varying vec2 vUv;

  vec3 spectral(float t) {
    // Natural, clearly legible alpine atmospheric spectrum
    vec3 c0 = vec3(0.98, 0.36, 0.32); // warm red
    vec3 c1 = vec3(1.00, 0.76, 0.28); // golden amber
    vec3 c2 = vec3(0.46, 0.92, 0.50); // clear green
    vec3 c3 = vec3(0.30, 0.76, 1.00); // sky cyan
    vec3 c4 = vec3(0.58, 0.44, 0.98); // soft violet
    if (t < 0.25) return mix(c0, c1, t / 0.25);
    if (t < 0.50) return mix(c1, c2, (t - 0.25) / 0.25);
    if (t < 0.75) return mix(c2, c3, (t - 0.50) / 0.25);
    return mix(c3, c4, (t - 0.75) / 0.25);
  }

  void main() {
    vec2 p = (vUv - vec2(0.5, 0.0)) * vec2(2.0, 1.0);
    float r = length(p);
    // Delicate off-center partial arc (~45% tighter radial band width)
    float bandT = (r - 0.82) / 0.12;
    if (bandT < -0.5 || bandT > 1.5) discard;
    float gauss = exp(-pow((r - 0.88) / 0.040, 2.0));
    float angleNorm = atan(p.y, p.x) / 3.14159265;
    float arcFade = smoothstep(0.15, 0.45, angleNorm) * (1.0 - smoothstep(0.58, 0.92, angleNorm));
    float alpha = gauss * arcFade * 0.24 * uOpacity;
    if (alpha <= 0.001) discard;
    vec3 col = spectral(clamp(bandT, 0.0, 1.0));
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Cloud-Coupled Volumetric God Ray Shader ---
const godRayVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const godRayFragmentShader = `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float across = smoothstep(0.0, 0.42, vUv.x) * (1.0 - smoothstep(0.58, 1.0, vUv.x));
    float along = smoothstep(0.0, 0.30, vUv.y) * (1.0 - smoothstep(0.68, 1.0, vUv.y));
    float beam = across * across * along;
    vec3 col = vec3(1.0, 0.969, 0.902); // #FFF7E6
    float alpha = beam * uOpacity;
    if (alpha <= 0.001) discard;
    gl_FragColor = vec4(col, alpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Existing Phase 2/3 Weather Particles Shader (rain -> volcanic ash/embers) ---
const particleVertexShader = `
  uniform float uTime;
  uniform float uPhase;
  attribute vec3 aRandom;
  varying float vRandom;
  varying float vGlow;

  void main() {
    vRandom = aRandom.x;
    vec3 pos = position;

    float fallSpeed = mix(0.8, 4.5, smoothstep(0.0, 1.0, uPhase));
    if (uPhase > 1.0) {
      fallSpeed = mix(4.5, 1.2, smoothstep(1.0, 2.0, uPhase));
    }
    float drift = mix(0.6, 0.05, smoothstep(0.0, 1.0, uPhase));
    if (uPhase > 1.0) {
      drift = mix(0.05, 1.5, smoothstep(1.0, 2.0, uPhase));
    }

    float individualSpeed = fallSpeed * (0.3 + aRandom.y * 1.4);
    float heatRise = 0.0;
    if (uPhase > 1.25) {
      heatRise = (uPhase - 1.25) * 2.0 * (0.5 + aRandom.z);
      pos.y += uTime * heatRise;
    }

    pos.y -= uTime * individualSpeed;
    pos.x += sin(uTime * 0.5 + aRandom.z * 20.0) * drift;
    pos.z += cos(uTime * 0.3 + aRandom.x * 20.0) * drift;

    pos.y = mod(pos.y + 10.0, 20.0) - 10.0;
    pos.x = mod(pos.x + 10.0, 20.0) - 10.0;
    pos.z = mod(pos.z + 10.0, 20.0) - 10.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float baseSize = mix(0.08, 0.04, smoothstep(0.0, 1.0, uPhase));
    if (uPhase > 1.0) {
      baseSize = mix(0.04, 0.12, smoothstep(1.0, 2.0, uPhase));
    }

    float size = baseSize * (0.5 + aRandom.x * 1.5);
    vGlow = 0.0;
    if (uPhase > 1.25) {
      vGlow = step(0.8, aRandom.y) * (uPhase - 1.25) * 2.0;
    }

    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const particleFragmentShader = `
  uniform float uTime;
  uniform float uPhase;
  uniform float uWeatherOpacity;
  varying float vRandom;
  varying float vGlow;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;

    vec3 snowColor = vec3(0.9, 0.95, 1.0);
    vec3 rainColor = vec3(0.4, 0.6, 0.9);
    vec3 ashBase = vec3(0.25, 0.2, 0.18);
    vec3 emberColor = vec3(1.0, 0.3, 0.0);
    vec3 ashColor = mix(ashBase, emberColor, vGlow * (sin(uTime * 5.0 + vRandom * 10.0) * 0.5 + 0.5));

    vec3 color;
    if (uPhase <= 1.0) {
      color = mix(snowColor, rainColor, uPhase);
    } else {
      color = mix(rainColor, ashColor, uPhase - 1.0);
    }

    float alpha = mix(0.7, 0.4, smoothstep(0.0, 1.0, uPhase));
    if (uPhase > 1.0) {
      alpha = mix(0.4, 0.9, smoothstep(1.0, 2.0, uPhase));
    }

    float finalAlpha = alpha * (1.0 - d * 2.0) * uWeatherOpacity;
    if (vGlow > 0.1) {
      finalAlpha *= (0.7 + 0.3 * sin(uTime * 10.0 + vRandom * 20.0));
    }

    gl_FragColor = vec4(color, finalAlpha);
    gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
  }
`;

// --- Offscreen Canvas Texture Helpers (no external image assets) ---
function createSoftSnowTexture(): THREE.CanvasTexture {
  const size = 64;
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0.0, 'rgba(240, 248, 255, 1.0)');
    grad.addColorStop(0.32, 'rgba(224, 242, 254, 0.65)');
    grad.addColorStop(0.7, 'rgba(186, 230, 253, 0.16)');
    grad.addColorStop(1.0, 'rgba(186, 230, 253, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(cvs);
  tex.needsUpdate = true;
  return tex;
}

function createValleyFogTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 96;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    const puffs = [
      [0.24, 0.56, 0.22],
      [0.44, 0.50, 0.28],
      [0.64, 0.54, 0.25],
      [0.78, 0.58, 0.18],
    ];
    for (const [px, py, pr] of puffs) {
      const cx = px * w;
      const cy = py * h;
      const r = pr * w;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1.0, 0.42);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      grad.addColorStop(0.0, 'rgba(216, 238, 248, 0.72)');
      grad.addColorStop(0.5, 'rgba(216, 238, 248, 0.28)');
      grad.addColorStop(1.0, 'rgba(216, 238, 248, 0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  const tex = new THREE.CanvasTexture(cvs);
  tex.needsUpdate = true;
  return tex;
}

function createCloudTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    // Wispy multi-puff cloud: sunlit #F8FAFC tops, soft #B8D0E4 undersides
    const puffs = [
      [0.26, 0.62, 34, 0.42],
      [0.41, 0.48, 44, 0.55],
      [0.56, 0.45, 42, 0.52],
      [0.71, 0.58, 34, 0.40],
      [0.49, 0.62, 48, 0.34],
    ];
    for (const [px, py, r, alpha] of puffs) {
      const cx = px * w;
      const cy = py * h;
      const grad = ctx.createRadialGradient(cx, cy - r * 0.24, r * 0.08, cx, cy, r * 1.15);
      grad.addColorStop(0.0, `rgba(248, 250, 252, ${alpha})`);
      grad.addColorStop(0.45, `rgba(220, 235, 248, ${alpha * 0.72})`);
      grad.addColorStop(0.8, `rgba(184, 208, 228, ${alpha * 0.24})`);
      grad.addColorStop(1.0, 'rgba(184, 208, 228, 0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(cvs);
  tex.needsUpdate = true;
  return tex;
}

// --- Jagged Multi-Peak Faceted Alpine Ridge Builder (grounded deep skirt to y = -18) ---
function createRidgeGeometry(width: number, height: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 36, 12);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = x / width + 0.5; // 0..1
    const v = y / height + 0.5; // 0..1 (bottom to top)

    // Irregular ridged-noise alpine skyline spanning full width cleanly
    const flankMask = 0.62 + 0.38 * Math.sin(u * Math.PI);
    const r1 = Math.pow(1.0 - Math.abs(Math.sin(u * 11.2 + seed * 1.7)), 1.6);
    const r2 = Math.pow(1.0 - Math.abs(Math.sin(u * 23.5 + seed * 3.1 + r1 * 1.4)), 1.8);
    const r3 = Math.pow(1.0 - Math.abs(Math.sin(u * 6.4 + seed * 0.9)), 1.3);
    const r4 = 0.5 + 0.5 * Math.sin(u * 38.0 + seed * 4.7);
    const crest = (r1 * 0.42 + r2 * 0.26 + r3 * 0.24 + r4 * 0.08) * flankMask;

    const topY = height * (0.22 + crest * 0.82);
    const baseY = -1.2;
    let sculptedY: number;
    let zT: number;
    if (v < 0.05) {
      // Extend bottom skirt deep downward to y = -18 so no floating edge is ever visible
      sculptedY = -18.0;
      zT = 0.0;
    } else {
      zT = (v - 0.05) / 0.95;
      sculptedY = baseY + zT * (topY - baseY);
    }
    const sculptedZ = (1.0 - zT) * 0.9 + Math.sin(u * 15.0 + zT * 6.0 + seed) * 0.32;

    pos.setY(i, sculptedY);
    pos.setZ(i, sculptedZ);
  }
  geo.computeVertexNormals();
  return geo;
}

export type HeroCapturePhase = 'glacier' | 'alpine' | 'volcano';

declare global {
  interface Window {
    __captureHeroPhase?: (phase: HeroCapturePhase) => Promise<void>;
    __releaseHeroPhase?: () => void;
  }
}

interface GlacierSceneProps {
  onPhaseUpdate: (phase: number) => void;
}

interface SnowLayer {
  points: THREE.Points;
  geo: THREE.BufferGeometry;
  mat: THREE.PointsMaterial;
  seeds: Float32Array;
  speeds: Float32Array;
  baseOpacity: number;
  windScale: number;
  yMin: number;
  yMax: number;
  xSpread: number;
}

export const GlacierScene: React.FC<GlacierSceneProps> = ({ onPhaseUpdate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const onPhaseUpdateRef = useRef(onPhaseUpdate);
  useEffect(() => {
    onPhaseUpdateRef.current = onPhaseUpdate;
  }, [onPhaseUpdate]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const initMobile = isMobilePortrait();
    let isMobileMode = initMobile;
    let currentProgress = 0;
    let targetProgress = 0;
    let targetFountainTime = 0;
    let currentFountainTime = 0;
    let iceWeight = 1.0;
    let peaksWeight = 0.0;
    let waterWeight = 1.0;
    let snowWeight = 1.0;
    let auroraWeight = 1.0;
    let fogLayerWeight = 0.0;
    let cloudWeight = 0.0;
    let godRayWeight = 0.0;
    let rainbowWeight = 0.0;
    let waterfallWeight = 0.0;
    let snowDustWeight = 0.0;
    let birdsWeight = 0.0;

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: !initMobile,
      stencil: !initMobile,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: import.meta.env.DEV,
      alpha: true,
    });

    renderer.shadowMap.enabled = !initMobile;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = initMobile ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(getCappedDpr());
    const glCtx = renderer.getContext();
    glCtx.pixelStorei(glCtx.UNPACK_FLIP_Y_WEBGL, false);
    glCtx.pixelStorei(glCtx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#071A2B', 0.042);

    // --- Procedural PMREM Environment Map (#38BDF8 zenith -> #071A2B horizon -> #F5C563 warm bounce) ---
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(8, 24, 16);
    const envMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vEnvDir;
        void main() {
          vEnvDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vEnvDir;
        void main() {
          float y = clamp(vEnvDir.y, -1.0, 1.0);
          vec3 zenith = vec3(0.220, 0.741, 0.973);   // #38BDF8 cool-cyan
          vec3 horizon = vec3(0.027, 0.102, 0.169);  // #071A2B deep navy
          vec3 bounce = vec3(0.961, 0.773, 0.388);   // #F5C563 warm bounce
          vec3 col = y >= 0.0
            ? mix(horizon, zenith, pow(max(0.0, y), 0.75))
            : mix(horizon, bounce * 0.42, pow(max(0.0, -y), 0.85));
          gl_FragColor = vec4(col * 0.35, 1.0);
          gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const envMesh = new THREE.Mesh(envGeo, envMat);
    envScene.add(envMesh);
    glCtx.pixelStorei(glCtx.UNPACK_FLIP_Y_WEBGL, false);
    glCtx.pixelStorei(glCtx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    const envRenderTarget = pmremGenerator.fromScene(envScene, 0.04);
    envRenderTarget.texture.flipY = false;
    envRenderTarget.texture.premultiplyAlpha = false;
    scene.environment = envRenderTarget.texture;
    if ('environmentIntensity' in scene) {
      (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = 0.24;
    }
    envGeo.dispose();
    envMat.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(initMobile ? 55 : 45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, initMobile ? 1.05 : 0.65, initMobile ? 10.6 : 7.6);
    camera.rotation.set(initMobile ? 0.135 : 0.125, 0, 0);

    // Pre-compile ALL phase shaders up front so switching 01 -> 02 -> 03 never freezes mid-scroll
    const precompileAllShaders = () => {
      const saved: Array<{ obj: THREE.Object3D; vis: boolean }> = [];
      scene.traverse((obj) => {
        if (!obj.visible) {
          saved.push({ obj, vis: obj.visible });
          obj.visible = true;
        }
      });
      try {
        renderer.compile(scene, camera);
      } finally {
        for (let i = 0; i < saved.length; i++) {
          saved[i].obj.visible = saved[i].vis;
        }
      }
    };

    // --- Single-Pass Cinema Post-Processing Stack (HDR Bloom + Film Grain + Vignette + ACES) ---
    const isWebGL2 = renderer.capabilities.isWebGL2;
    const composer = new EffectComposer(renderer, {
      frameBufferType: THREE.HalfFloatType,
      multisampling: !initMobile && isWebGL2 ? 4 : 0,
    });
    composer.setSize(window.innerWidth, window.innerHeight);
    composer.addPass(new RenderPass(scene, camera));

    const bloomEffect = new BloomEffect({
      luminanceThreshold: 1.15,
      mipmapBlur: true,
      intensity: 0.32,
      radius: 0.65,
    });
    const noiseEffect = new NoiseEffect({
      blendFunction: BlendFunction.SOFT_LIGHT,
    });
    noiseEffect.blendMode.opacity.value = 0.025;
    const vignetteEffect = new VignetteEffect({
      eskil: false,
      offset: 0.35,
      darkness: 0.42,
    });
    const toneMappingEffect = new ToneMappingEffect({
      mode: ToneMappingMode.ACES_FILMIC,
    });
    const cinemaPass = new EffectPass(
      camera,
      bloomEffect,
      noiseEffect,
      vignetteEffect,
      toneMappingEffect
    );
    composer.addPass(cinemaPass);

    // --- 0. Dynamic Sky Dome ---
    const skyGeo = new THREE.SphereGeometry(52, 24, 16);
    const skyMat = new THREE.ShaderMaterial({
      vertexShader: skyVertexShader,
      fragmentShader: skyFragmentShader,
      uniforms: {
        uTime: { value: 0.0 },
        uZenithColor: { value: new THREE.Color('#071A2B') },
        uMidSkyColor: { value: new THREE.Color('#071A2B') },
        uHorizonColor: { value: new THREE.Color('#071A2B') },
        uGlowColor: { value: new THREE.Color('#E0F2FE') },
        uGlowStrength: { value: 0.0 },
        uValleyMistWeight: { value: 0.0 },
        uEmberGlowStrength: { value: 0.0 },
        uVolcanoSkyWeight: { value: 0.0 },
        uPeachDim: { value: 1.0 },
        uStarWeight: { value: 0.0 },
        uProgress: { value: 0.0 },
        uAlpineProgress: { value: 0.0 },
      },
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    skyDome.renderOrder = -10;
    scene.add(skyDome);

    // --- 1. Main Terrain Mesh (Iceberg -> Living Peaks -> Volcano) ---
    const geometry = new THREE.SphereGeometry(1.5, 72, 48);
    geometry.computeVertexNormals();
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPhase: { value: 0 },
        uScroll: { value: 0 },
        uIceWeight: { value: 1.0 },
        uKeelWeight: { value: 1.0 },
        uKeelUplift: { value: 0.0 },
        uPeaksWeight: { value: 0.0 },
        uMeltProgress: { value: 0.0 },
        uWaterfallWeight: { value: 0.0 },
        uVolcanoWeight: { value: 0.0 },
        uLavaWeight: { value: 0.0 },
        uSubjectX: { value: 0.0 },
        uSunDir: { value: new THREE.Vector3(0.85, 0.35, 0.40).normalize() },
        uSunWarmth: { value: 0.0 },
      },
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false; // strictly hidden unless geotopia_hero.glb fails to load (prevents pop-in)
    mesh.renderOrder = 1;
    scene.add(mesh);

    const getIceDesktopOffsetX = () => {
      if (isMobilePortrait()) return 0;
      const w = window.innerWidth;
      if (w >= 1100) return 1.78; // fits cleanly with >= 6% right margin clear of 01/02/03 rail & left 45% open
      if (w <= 768) return 0;
      return ((w - 768) / (1100 - 768)) * 1.78;
    };
    const getPhase23OffsetX = () => {
      if (isMobilePortrait()) return 0;
      const w = window.innerWidth;
      if (w >= 1100) return 1.8;
      if (w <= 768) return 0;
      return ((w - 768) / (1100 - 768)) * 1.8;
    };
    let desktopOffsetX = getIceDesktopOffsetX();
    let phase23OffsetX = getPhase23OffsetX();

    // --- 1b. Single Morph-Target Hero GLB (Basis=Iceberg, target 0=massif, target 1=volcano) ---
    interface MorphHeroMesh {
      mesh: THREE.Mesh;
      massifIdx: number;
      volcanoIdx: number;
    }
    const heroUniforms = {
      uTime: { value: 0 },
      uProgress: { value: currentProgress },
      uMassifWeight: { value: 0.0 },
      uVolcanoWeight: { value: 0.0 },
      uSunDir: { value: material.uniforms.uSunDir.value.clone() },
      uLavaWeight: { value: 0 },
      uReveal: { value: 0.0 },
      uIsMobile: { value: initMobile ? 1.0 : 0.0 },
    };
    let heroLoadTime: number | null = null;
    const heroDisposables = {
      geometries: [] as THREE.BufferGeometry[],
      materials: [] as THREE.Material[],
      textures: [] as THREE.Texture[],
    };
    let heroGroup: THREE.Group | null = null;
    const heroMeshes: MorphHeroMesh[] = [];
    const getHeroScale = () => {
      const w = window.innerWidth;
      if (w >= 1100) return 1.85;
      if (w <= 768) return 1.35;
      return 1.35 + ((w - 768) / (1100 - 768)) * 0.50;
    };
    const HERO_BASE_Y = -0.95;
    let currentHeroScale = getHeroScale();

    let fallbackDisposed = false;
    const disposeFallback = () => {
      if (fallbackDisposed) return;
      fallbackDisposed = true;
      mesh.visible = false;
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
    };

    const createUnifiedHeroMaterial = (
      normalMap: THREE.Texture | null,
      aoMap: THREE.Texture | null
    ): THREE.MeshStandardMaterial => {
      const matParams: THREE.MeshStandardMaterialParameters = {
        color: 0xffffff,
        flatShading: false,
        roughness: 1.0, // roughnessFactor set per-pixel in #include <roughnessmap_fragment>
        metalness: 0.0,
        transparent: true,
        depthWrite: true,
        side: THREE.DoubleSide,
      };
      if (normalMap) {
        matParams.normalMap = normalMap;
        matParams.normalScale = new THREE.Vector2(1.15, 1.15);
      }
      if (aoMap) {
        matParams.aoMap = aoMap;
        matParams.aoMapIntensity = 0.78;
      }
      const mat = new THREE.MeshStandardMaterial(matParams);

      mat.customProgramCacheKey = () => 'geotopia-hero-morph-unified-v18';

      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = heroUniforms.uTime;
        shader.uniforms.uProgress = heroUniforms.uProgress;
        shader.uniforms.uMassifWeight = heroUniforms.uMassifWeight;
        shader.uniforms.uVolcanoWeight = heroUniforms.uVolcanoWeight;
        shader.uniforms.uSunDir = heroUniforms.uSunDir;
        shader.uniforms.uLavaWeight = heroUniforms.uLavaWeight;
        shader.uniforms.uReveal = heroUniforms.uReveal;
        shader.uniforms.uIsMobile = heroUniforms.uIsMobile;

        // Scene 1 Lambertian matte + deep glacial cyan-blue sheared ice (zero neon emissive)
        shader.uniforms.cIceLit = { value: new THREE.Color('#DCECF8') };
        shader.uniforms.cIceMid = { value: new THREE.Color('#1B5A84') };
        shader.uniforms.cIceDeep = { value: new THREE.Color('#0E3350') };
        shader.uniforms.cIceSSS = { value: new THREE.Color('#1B6B8A') };

        // Five-Zone Geological Mountain palette (balanced rock vs. snow, zero crushed black)
        shader.uniforms.cSnow = { value: new THREE.Color('#EEF3F8') };
        shader.uniforms.cSnowShadow = { value: new THREE.Color('#B4CCE6') };
        shader.uniforms.cRockLit = { value: new THREE.Color('#6A7480') };
        shader.uniforms.cRockDark = { value: new THREE.Color('#3B4B5E') };
        shader.uniforms.cScree = { value: new THREE.Color('#4E5863') };
        shader.uniforms.cPineDark = { value: new THREE.Color('#1E3D24') };
        shader.uniforms.cPineLight = { value: new THREE.Color('#325A2E') };
        shader.uniforms.cMist = { value: new THREE.Color('#82A9CC') };
        shader.uniforms.cGoldenRim = { value: new THREE.Color('#FFF8ED') };

        // Stratovolcano basalt + thermal crust lava palette
        shader.uniforms.cBasalt = { value: new THREE.Color('#1C1E24') };
        shader.uniforms.cBasaltMid = { value: new THREE.Color('#323036') };
        shader.uniforms.cBounceLow = { value: new THREE.Color('#C44A18') };
        shader.uniforms.cBounceHigh = { value: new THREE.Color('#FF6B1A') };
        shader.uniforms.cLavaRed = { value: new THREE.Color('#8A1C0A') };
        shader.uniforms.cLavaOrange = { value: new THREE.Color('#E84514') };
        shader.uniforms.cLavaYellow = { value: new THREE.Color('#FFF3B0') };
        shader.uniforms.cVolcRimBounce = { value: new THREE.Color('#FFAE2B') };

        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec3 vHeroWorldPos;
            varying vec3 vHeroLocalPos;
            varying vec3 vHeroWorldNormal;`
          )
          .replace(
            '#include <morphnormal_vertex>',
            `#include <morphnormal_vertex>
            vec3 hRawWN = mat3(modelMatrix) * objectNormal;
            vHeroWorldNormal = length(hRawWN) > 1e-5 ? normalize(hRawWN) : vec3(0.0, 1.0, 0.0);`
          )
          .replace(
            '#include <morphtarget_vertex>',
            `#include <morphtarget_vertex>
            vHeroLocalPos = transformed;`
          )
          .replace(
            '#include <worldpos_vertex>',
            `#include <worldpos_vertex>
            vHeroWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec3 vHeroWorldPos;
            varying vec3 vHeroLocalPos;
            varying vec3 vHeroWorldNormal;
            uniform float uTime;
            uniform float uProgress;
            uniform float uMassifWeight;
            uniform float uVolcanoWeight;
            uniform vec3 uSunDir;
            uniform float uLavaWeight;
            uniform float uReveal;
            uniform float uIsMobile;
            uniform vec3 cIceLit;
            uniform vec3 cIceMid;
            uniform vec3 cIceDeep;
            uniform vec3 cIceSSS;
            uniform vec3 cSnow;
            uniform vec3 cSnowShadow;
            uniform vec3 cRockLit;
            uniform vec3 cRockDark;
            uniform vec3 cScree;
            uniform vec3 cPineDark;
            uniform vec3 cPineLight;
            uniform vec3 cMist;
            uniform vec3 cGoldenRim;
            uniform vec3 cBasalt;
            uniform vec3 cBasaltMid;
            uniform vec3 cBounceLow;
            uniform vec3 cBounceHigh;
            uniform vec3 cLavaRed;
            uniform vec3 cLavaOrange;
            uniform vec3 cLavaYellow;
            uniform vec3 cVolcRimBounce;
            float uHeroIceW;
            float uHeroIceRough;
            float uHeroMassifRough;
            float uHeroCreviceSSS;
            float uHeroMistMask;
            float uHeroEdgeMask;
            vec3 uHeroBumpedWN;
            ${noise}`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
            // Smooth circular perimeter fade ONLY in Scene 1; in Scene 2 & 3 keep mountain/volcano base 100% solid opaque!
            float radialDist = length(vHeroLocalPos.xz);
            float rawEdgeMask = 1.0 - smoothstep(2.35, 3.05, radialDist);
            uHeroEdgeMask = mix(rawEdgeMask, 1.0, clamp(uMassifWeight + uVolcanoWeight, 0.0, 1.0));
            if (uHeroEdgeMask <= 0.004 || uReveal <= 0.002) discard;
            diffuseColor.a *= uHeroEdgeMask * uReveal;

            uHeroIceW = clamp(1.0 - uMassifWeight - uVolcanoWeight, 0.0, 1.0);

            // Smooth interpolated world normal — ZERO flatN/dFdx/dFdy snapping on Phase 1 Iceberg
            vec3 rawBaseWN = vHeroWorldNormal;
            float baseWNLen = length(rawBaseWN);
            vec3 baseWN = baseWNLen > 1e-5 ? (rawBaseWN / baseWNLen) : vec3(0.0, 1.0, 0.0);

            // Phase 2/3 rock micro-bump remains active strictly weighted by (1.0 - uHeroIceW)
            float rockBump = snoise(vHeroWorldPos * 4.2) * 0.62 + snoise(vHeroWorldPos * 10.5) * 0.38;
            float microH = rockBump * 0.5 + 0.5;
            vec3 bdX = dFdx(vHeroWorldPos);
            vec3 bdY = dFdy(vHeroWorldPos);
            vec3 bRaw = baseWN - (bdX * dFdx(rockBump) + bdY * dFdy(rockBump)) * (0.32 * (1.0 - uHeroIceW));
            float bLen = length(bRaw);
            uHeroBumpedWN = bLen > 1e-5 ? (bRaw / bLen) : baseWN;

            // --- 1. Predominantly Lambertian Matte Iceberg + Localized Glassy Sheared Crevices ---
            float yIceW = max(0.0, vHeroWorldPos.y);
            float hIceNorm = clamp(yIceW / 2.6, 0.0, 1.0);
            vec3 iceKeyDir = normalize(vec3(-0.68, 0.56, 0.47));
            float iceLeftKey = max(0.0, dot(baseWN, iceKeyDir));
            float iceSkyUp = clamp(baseWN.y * 0.5 + 0.5, 0.0, 1.0);

            vec3 iceShadow = mix(cIceDeep, cIceMid, smoothstep(0.08, 0.78, iceSkyUp * 0.55 + hIceNorm * 0.30 + iceLeftKey * 0.28));
            float iceLitLedge = smoothstep(0.28, 0.80, iceLeftKey * 0.78 + max(0.0, baseWN.y) * 0.42);
            vec3 iceCol = mix(iceShadow, cIceLit, iceLitLedge);

            float iceFracN = snoise(vHeroLocalPos * 2.8) * 0.5 + 0.5;
            float steepSheared = (1.0 - smoothstep(0.25, 0.55, baseWN.y)) * smoothstep(0.45, 0.78, iceFracN);
            float iceWetBand = 1.0 - smoothstep(0.06, 0.24, yIceW);
            float iceGlassyMask = clamp(max(steepSheared, iceWetBand), 0.0, 1.0);
            uHeroCreviceSSS = steepSheared * (1.0 - iceLeftKey * 0.65);

            // Deeper glacial cyan-blue inside steep sheared crevices + bottom contact-AO & thin waterline foam seam
            iceCol = mix(iceCol, mix(cIceDeep, cIceMid, 0.50), steepSheared * 0.44);
            float iceContactAO = mix(0.58, 1.0, smoothstep(0.0, 0.18, max(0.0, vHeroLocalPos.y)));
            iceCol = max(iceCol, cIceDeep * 0.90) * iceContactAO;
            float foamT = yIceW / 0.035;
            float waterlineFoam = exp(-(foamT * foamT)) * (0.65 + 0.35 * iceFracN);
            iceCol = mix(iceCol, vec3(0.56, 0.73, 0.85), waterlineFoam * 0.24);

            // 0.88 matte Lambertian across snow-dusted ledges -> 0.16 glassy strictly in sheared crevices & wet waterline
            uHeroIceRough = mix(0.88, 0.16, iceGlassyMask);

            // --- 2. Five-Zone Geological Alpine Material (4 combined masks: elevation, slope, noise, orientation) ---
            float mNoiseLow  = snoise(vHeroLocalPos * 1.9 + vec3(1.2, -0.4, 0.8)) * 0.5 + 0.5;
            float mNoiseMed  = snoise(vHeroLocalPos * 4.4 + vec3(-0.7, 0.5, 1.4)) * 0.5 + 0.5;
            float mNoiseFine = snoise(vHeroLocalPos * 9.5) * 0.5 + 0.5;
            float mRidged    = 1.0 - abs(snoise(vHeroLocalPos * 5.2));
            // Subtle upper-right diagonal sunlight + gentle moving cloud shadows
            vec3 mSunDir = normalize(vec3(0.76, 0.52, 0.42));
            float cs1 = snoise(vec3(vHeroWorldPos.xz * 0.48 + vec2(uTime * 0.032, -uTime * 0.016), 1.3)) * 0.5 + 0.5;
            float cs2 = snoise(vec3(vHeroWorldPos.xz * 1.05 + vec2(uTime * 0.048, uTime * 0.022), 3.7)) * 0.5 + 0.5;
            float cloudShadow = mix(0.78, 1.06, smoothstep(0.26, 0.78, cs1 * 0.65 + cs2 * 0.35));
            float mSun = max(0.0, dot(uHeroBumpedWN, mSunDir)) * cloudShadow;
            // Subtle crevice darkening (AO) from ridged concavity + slope orientation
            float mCreviceAO = mix(0.78, 1.04, smoothstep(0.20, 0.82, mNoiseMed * 0.5 + baseWN.y * 0.5));
            float elev = vHeroWorldPos.y;
            float slope = baseWN.y;

            // Zone 1 & Zone 2: Exact same dark alpine green (#1A351E -> #2E522B) as s2ValleyGeo peninsula (zero grey/white base wedge)
            vec3 forestLow = pow(vec3(0.102, 0.208, 0.118), vec3(2.2)); // #1A351E
            vec3 forestHigh = pow(vec3(0.180, 0.322, 0.169), vec3(2.2)); // #2E522B
            vec3 forestCol = mix(forestLow, forestHigh, clamp(mSun * 0.68 + mNoiseLow * 0.22 + mNoiseMed * 0.10, 0.0, 1.0));

            // Zone 3: Middle Transition Slopes (#4E5863 dark rocky scree + #2E482C alpine scrub)
            float scrubNoise = smoothstep(0.32, 0.72, mNoiseMed * 0.65 + mNoiseLow * 0.35);
            vec3 transCol = mix(cScree, vec3(0.180, 0.282, 0.173), scrubNoise * (0.40 + 0.50 * smoothstep(0.28, 0.62, slope)));

            // Zone 4: Upper Steep Escarpments (cool slate-grey #6A7480 lit -> #3B4B5E shadow — NEVER crushed black)
            vec3 rockCol = mix(cRockDark, cRockLit, clamp(mSun * 0.76 + mRidged * 0.24, 0.0, 1.0)) * mCreviceAO;

            // Feathered high-frequency scree breakup from y < 0.75 into dark rocky scree & fractured granite (y > 0.85)
            float mScreeBreak = snoise(vHeroLocalPos * 14.5) * 0.5 + 0.5;
            float mScreeStreak = snoise(vec3(vHeroLocalPos.x * 9.5, vHeroLocalPos.y * 2.2, vHeroLocalPos.z * 9.5)) * 0.5 + 0.5;
            float fingerWarp = (mNoiseLow - 0.5) * 0.36 + (mNoiseMed - 0.5) * 0.24 + (mScreeBreak - 0.5) * 0.16 + (mScreeStreak - 0.5) * 0.18 + (1.0 - slope) * 0.28;
            float lowerToTrans = smoothstep(0.45, 0.76, elev + fingerWarp);
            float transToRock  = smoothstep(0.72, 1.02, elev + fingerWarp * 0.90);
            vec3 slopeBase = mix(forestCol, transCol, lowerToTrans * smoothstep(0.18, 0.70, 1.0 - slope * 0.48));
            vec3 rockySlope = mix(slopeBase, rockCol, clamp(transToRock + (1.0 - smoothstep(0.26, 0.48, slope)) * smoothstep(0.26, 0.62, elev), 0.0, 1.0));

            // Force lowest base (y < 0.35 down below -0.15) to stay solid dark alpine green #1E3D24 plunging cleanly under water
            float solidBaseGreenMask = 1.0 - smoothstep(0.18, 0.38, elev);
            rockySlope = mix(rockySlope, cPineDark, solidBaseGreenMask * 0.90);

            // Zone 5: Summit & Sheltered Gullies (#EEF3F8 snow / #B4CCE6 glacial-blue shadows on gentler slopes & crevices)
            float sheltered = (1.0 - mSun * 0.35) * smoothstep(0.42, 0.78, mNoiseMed);
            float snowSlope = smoothstep(0.50, 0.70, slope + (mNoiseFine - 0.5) * 0.08 + sheltered * 0.08);
            float snowElev  = smoothstep(0.76, 1.32, elev + (mNoiseLow - 0.5) * 0.26);
            float mSnowMask = snowSlope * snowElev;
            vec3 snowCol = mix(cSnowShadow, cSnow, clamp(mSun * 0.84 + 0.18, 0.0, 1.0));
            vec3 massifCol = mix(rockySlope, snowCol, mSnowMask);
            uHeroMassifRough = mix(0.86, 0.80, mSnowMask);

            // Zero white fog wall on mountain base (rolling green foothills ground the massif cleanly)
            uHeroMistMask = 0.0;

            // --- 3. Craggy Dark Basalt Stratovolcano Biome (lifted #141720 shadow floor + seamless lower-left skirt blend) ---
            float vHeightT = smoothstep(-0.2, 2.0, vHeroWorldPos.y);
            float vNoise = snoise(vHeroLocalPos * 3.2) * 0.5 + 0.5;
            float vFine = snoise(vHeroLocalPos * 9.5) * 0.5 + 0.5;
            vec3 vSunDir = normalize(vec3(-0.62, 0.52, 0.58));
            float vDiff = max(0.0, dot(uHeroBumpedWN, vSunDir));
            vec3 cBasaltFloor  = pow(vec3(0.078, 0.090, 0.125), vec3(2.2)); // #141720 cool dark basalt-indigo shadow floor
            vec3 cBasaltSolid  = pow(vec3(0.118, 0.137, 0.169), vec3(2.2)); // #1E232B matching VolcanicGround basalt
            vec3 volcCol = mix(max(cBasalt, cBasaltFloor), cBasaltMid, clamp(vDiff * 0.62 + vHeightT * 0.22 + (vNoise - 0.5) * 0.28 + (vFine - 0.5) * 0.14, 0.0, 1.0));
            // Smoothly blend lower-left skirt into surrounding VolcanicGround basalt so there is no bulbous dark overhang
            float lowerFlankSolid = 1.0 - smoothstep(0.12, 0.56, vHeroWorldPos.y);
            float leftSkirtBlend = (1.0 - smoothstep(-1.8, 0.35, vHeroLocalPos.x)) * (1.0 - smoothstep(0.02, 0.68, vHeroWorldPos.y));
            volcCol = mix(volcCol, cBasaltSolid, clamp(lowerFlankSolid * 0.80 + leftSkirtBlend * 0.52, 0.0, 0.92));

            // Darken AO along recessed lava-channel borders & raised levee lips so channels look carved into basalt walls
            float vR_ao = length(vHeroLocalPos.xz);
            float vTh_ao = atan(vHeroLocalPos.z, vHeroLocalPos.x);
            float vWp_ao = snoise(vec3(vHeroLocalPos.y * 1.2, vTh_ao * 1.9, 0.5)) * 0.085;
            float vEd_ao = snoise(vHeroLocalPos * 7.2) * 0.016;
            float cdMin_ao = min(
              abs(sin((vTh_ao + vWp_ao + 1.05) * 0.5)) + vEd_ao,
              min(
                abs(sin((vTh_ao + vWp_ao - 1.35) * 0.5)) + vEd_ao,
                abs(sin((vTh_ao + vWp_ao - 2.10) * 0.5)) + vEd_ao
              )
            );
            float vFlow_ao = smoothstep(0.45, 0.70, vR_ao) * smoothstep(0.14, 1.48, vHeroLocalPos.y) * uLavaWeight;
            float leveeAO = smoothstep(0.022, 0.056, cdMin_ao) * (1.0 - smoothstep(0.058, 0.118, cdMin_ao)) * vFlow_ao;
            // Darken raised solidified basalt levee walls (#120D0E) so lava reads recessed inside carved gullies
            vec3 cLeveeDark = pow(vec3(0.071, 0.051, 0.055), vec3(2.2)); // #120D0E
            // Sharpen procedural rock-crevice/cavity contrast on outer basalt flanks to match jagged caldera ridges
            float vCrev1 = 1.0 - abs(snoise(vHeroLocalPos * 8.5));
            float vCrev2 = 1.0 - abs(snoise(vHeroLocalPos * 19.0 + vec3(1.6, -0.9, 2.2)));
            float outerFlank = smoothstep(0.55, 1.35, vR_ao);
            float cavityFac = smoothstep(0.26, 0.88, vCrev1 * 0.56 + vCrev2 * 0.44);
            volcCol *= mix(1.0, mix(0.62, 1.22, cavityFac), outerFlank * 0.82);
            volcCol = mix(volcCol, cLeveeDark, leveeAO * 0.82);

            // Smooth overlapping crossfade so mid-morph retains geological contrast (zero flat grey clay)
            float iceMatW = clamp(uHeroIceW, 0.0, 1.0);
            float mtnMatW = clamp(uMassifWeight, 0.0, 1.0);
            float volcMatW = clamp(uVolcanoWeight, 0.0, 1.0);
            float wSum = max(0.001, iceMatW + mtnMatW + volcMatW);
            vec3 blendedAlbedo = (iceCol * iceMatW + massifCol * mtnMatW + volcCol * volcMatW) / wSum;
            diffuseColor.rgb = blendedAlbedo;`
          )
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
            // Glassy viscous magma specular glints strictly inside active molten cores (0.24 vs matte basalt 0.90)
            float rR_v = length(vHeroLocalPos.xz);
            float rTh_v = atan(vHeroLocalPos.z, vHeroLocalPos.x);
            float rWp_v = snoise(vec3(vHeroLocalPos.y * 1.2, rTh_v * 1.9, 0.5)) * 0.085;
            float rEd_v = snoise(vHeroLocalPos * 7.2) * 0.016;
            float rCdMin = min(
              abs(sin((rTh_v + rWp_v + 1.05) * 0.5)) + rEd_v,
              min(
                abs(sin((rTh_v + rWp_v - 1.35) * 0.5)) + rEd_v,
                abs(sin((rTh_v + rWp_v - 2.10) * 0.5)) + rEd_v
              )
            );
            float rCoreMask = (1.0 - smoothstep(0.012, 0.044, rCdMin))
              * smoothstep(0.45, 0.70, rR_v) * smoothstep(0.22, 1.48, vHeroLocalPos.y) * uLavaWeight;
            float vRough = mix(0.90, 0.24, rCoreMask);
            roughnessFactor = uHeroIceRough * uHeroIceW + uHeroMassifRough * uMassifWeight + vRough * uVolcanoWeight;`
          )
          .replace(
            '#include <normal_fragment_maps>',
            `#include <normal_fragment_maps>
            // Continuous high-freq micro-bump in LIGHTING NORMAL ONLY (skip secondary taps on mobile GPU)
            if (uHeroIceW > 0.01) {
              float yCleavGate = smoothstep(0.10, 0.28, vHeroWorldPos.y);
              vec3 pCleav = vec3(vHeroLocalPos.x * 4.8, vHeroLocalPos.y * 1.1, vHeroLocalPos.z * 4.8);
              float c1 = snoise(pCleav) * 0.5 + 0.5;
              float c2 = uIsMobile > 0.5 ? c1 : (snoise(pCleav * 2.4 + vec3(1.1, -0.8, 0.7)) * 0.5 + 0.5);
              float iceFracH = c1 * 0.62 + c2 * 0.38;
              vec3 vpDX = dFdx(-vViewPosition);
              vec3 vpDY = dFdy(-vViewPosition);
              vec3 nPert = vpDX * dFdx(iceFracH) + vpDY * dFdy(iceFracH);
              vec3 chiseledN = normal - nPert * (0.28 * yCleavGate * uHeroIceW);
              float chLen = length(chiseledN);
              if (chLen > 1e-5) normal = chiseledN / chLen;
            }
            if (uMassifWeight > 0.01) {
              // High-frequency fractured granite micro-bump + dipping strata (cap octaves on mobile)
              float mStrataH = uIsMobile > 0.5
                ? (sin(vHeroLocalPos.y * 12.0 + vHeroLocalPos.x * 3.5) * 0.35 + snoise(vHeroLocalPos * 10.5) * 0.65)
                : (sin(vHeroLocalPos.y * 12.0 + vHeroLocalPos.x * 3.5 + snoise(vHeroLocalPos * 4.5) * 2.2) * 0.30
                  + snoise(vHeroLocalPos * 10.5) * 0.35
                  + snoise(vHeroLocalPos * 23.0) * 0.35);
              vec3 mvpDX = dFdx(-vViewPosition);
              vec3 mvpDY = dFdy(-vViewPosition);
              vec3 mPert = mvpDX * dFdx(mStrataH) + mvpDY * dFdy(mStrataH);
              vec3 mChiseled = normal - mPert * (0.56 * uMassifWeight);
              float mLen = length(mChiseled);
              if (mLen > 1e-5) normal = mChiseled / mLen;
            }
            if (uVolcanoWeight > 0.01) {
              // Radial ridge/gully relief across basalt flanks + parabolic pahoehoe folds & raised dark levees (cap octaves on mobile)
              float vR_n = length(vHeroLocalPos.xz);
              float vTh_n = atan(vHeroLocalPos.z, vHeroLocalPos.x);
              float vRf1 = 1.0 - abs(snoise(vHeroLocalPos * 10.5));
              float vRf2 = uIsMobile > 0.5 ? vRf1 : (1.0 - abs(snoise(vHeroLocalPos * 23.0 + vec3(1.3, -0.7, 2.1))));
              float vRf3 = uIsMobile > 0.5 ? vRf1 : (1.0 - abs(snoise(vHeroLocalPos * 38.0 + vec3(-1.9, 1.1, 0.6))));
              float radialGully = uIsMobile > 0.5 ? 0.0 : pow(max(0.0, 1.0 - abs(snoise(vec3(cos(vTh_n) * 11.5, sin(vTh_n) * 11.5, vR_n * 2.1)))), 1.65)
                * smoothstep(0.55, 1.45, vR_n) * 0.68;
              float vFracH = vRf1 * 0.36 + vRf2 * 0.30 + vRf3 * 0.18 + radialGully;

              float vWp_n = snoise(vec3(vHeroLocalPos.y * 1.2, vTh_n * 1.9, 0.5)) * 0.085;
              float vEd_n = snoise(vHeroLocalPos * 7.2) * 0.016;
              float cdMin_n = min(
                abs(sin((vTh_n + vWp_n + 1.05) * 0.5)) + vEd_n,
                min(
                  abs(sin((vTh_n + vWp_n - 1.35) * 0.5)) + vEd_n,
                  abs(sin((vTh_n + vWp_n - 2.10) * 0.5)) + vEd_n
                )
              );
              float vFlowGate_n = smoothstep(0.45, 0.70, vR_n) * smoothstep(0.14, 1.48, vHeroLocalPos.y) * uLavaWeight;
              // Raised solidified levee walls + convex bulging viscous molten core w/ parabolic chevron pahoehoe folds
              float leveeLipH = smoothstep(0.018, 0.058, cdMin_n) * (1.0 - smoothstep(0.058, 0.120, cdMin_n)) * 0.94 * vFlowGate_n;
              float coreMask_n = (1.0 - smoothstep(0.008, 0.044, cdMin_n)) * vFlowGate_n;
              float chevronPhase = (vHeroLocalPos.y * 8.5 + cdMin_n * cdMin_n * 195.0) * 3.0 + uTime * 0.36;
              float pahoehoeFold = (sin(chevronPhase) * 0.5 + 0.5) * 0.28 + 0.34;
              float convexCoreH = coreMask_n * pahoehoeFold;
              float totalVH = vFracH + leveeLipH + convexCoreH - (1.0 - coreMask_n) * (1.0 - smoothstep(0.036, 0.068, cdMin_n)) * 0.42 * vFlowGate_n;

              vec3 vvpDX = dFdx(-vViewPosition);
              vec3 vvpDY = dFdy(-vViewPosition);
              vec3 vPert = vvpDX * dFdx(totalVH) + vvpDY * dFdy(totalVH);
              vec3 vChiseled = normal - vPert * (0.94 * uVolcanoWeight);
              float vLen = length(vChiseled);
              if (vLen > 1e-5) normal = vChiseled / vLen;
            }`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            vec3 hViewDir = normalize(vViewPosition);
            float hFresnel = pow(max(0.0, 1.0 - max(0.0, dot(normalize(normal), hViewDir))), 3.6);

            // Zero neon emissive glow — faint cold cyan subsurface scatter inside deep crevices only
            vec3 iceEmissive = cIceSSS * uHeroCreviceSSS * 0.09 * uHeroIceW;

            // Crisp neutral-warm alpine rim light (#FFF8ED)
            vec3 mSunDirE = normalize(vec3(0.72, 0.48, 0.50));
            float mSunRim = pow(max(0.0, dot(uHeroBumpedWN, mSunDirE)), 1.8) * (0.28 + 0.72 * hFresnel) * smoothstep(0.35, 1.75, vHeroWorldPos.y) * 0.16;
            vec3 massifEmissive = cGoldenRim * mSunRim * uMassifWeight;

            // Stratovolcano thermal crust lava channels following carved breach + radial topography
            float vr = length(vHeroLocalPos.xz);
            float vTheta = atan(vHeroLocalPos.z, vHeroLocalPos.x);
            float ventPulse = 0.88 + 0.12 * sin(uTime * 1.9);
            float calderaMask = (1.0 - smoothstep(0.24, 0.62, vr))
              * smoothstep(0.88, 1.24, vHeroLocalPos.y)
              * (1.0 - smoothstep(1.52, 1.78, vHeroLocalPos.y))
              * uLavaWeight;
            vec3 cMoltenGold = pow(vec3(1.000, 0.831, 0.400), vec3(2.2)); // #FFD466 hot interior fractures (non-clipping)
            vec3 cMoltenOrig = pow(vec3(0.910, 0.302, 0.078), vec3(2.2)); // #E84D14 rich molten orange
            vec3 cMoltenCrim = pow(vec3(0.722, 0.145, 0.039), vec3(2.2)); // #B8250A molten crimson
            vec3 calderaGlow = mix(cMoltenOrig, cMoltenGold, calderaMask * 0.55) * calderaMask * 1.38 * ventPulse;

            // Main breached channel (-1.05) + right-hand visible outflow (+1.35) + left-front channel (+2.10)
            float warp = snoise(vec3(vHeroLocalPos.y * 1.2, vTheta * 1.9, 0.5)) * 0.085;
            float chEdge = snoise(vHeroLocalPos * 7.2) * 0.016;
            float cd1 = abs(sin((vTheta + warp + 1.05) * 0.5)) + chEdge;
            float cd2 = abs(sin((vTheta + warp - 1.35) * 0.5)) + chEdge;
            float cd3 = abs(sin((vTheta + warp - 2.10) * 0.5)) + chEdge;
            float edgeDist = min(cd1, min(cd2, cd3));
            float flowMask = smoothstep(0.45, 0.70, vr) * smoothstep(0.14, 1.48, vHeroLocalPos.y) * uLavaWeight;

            // Narrow & taper the bottom tip of the right-side lava outflow(s) cleanly into basalt/fissure bed
            float rightOutflowT = smoothstep(0.16, 0.84, vHeroLocalPos.y);
            float ch1 = 1.0 - smoothstep(mix(0.004, 0.012, rightOutflowT), mix(0.015, 0.056, rightOutflowT), cd1);
            float ch2 = 1.0 - smoothstep(mix(0.003, 0.009, rightOutflowT), mix(0.011, 0.044, rightOutflowT), cd2);
            float ch3 = 1.0 - smoothstep(0.008, 0.036, cd3);
            float chMask = max(ch1, max(ch2, ch3)) * flowMask;

            // Widened dark-crimson cooling crust margin (#5E160A -> #2A0D0A) framing recessed channels
            float margin1 = 1.0 - smoothstep(0.025, mix(0.085, 0.145, rightOutflowT), cd1);
            float margin2 = 1.0 - smoothstep(0.020, mix(0.072, 0.125, rightOutflowT), cd2);
            float margin3 = 1.0 - smoothstep(0.020, 0.115, cd3);
            float chMargin = max(margin1, max(margin2, margin3)) * flowMask * (1.0 - chMask * 0.78);

            // Expanded soft orange-red bounce halo onto adjacent steep basalt rock normals
            float chHalo = max(
              1.0 - smoothstep(0.04, 0.28, cd1),
              max(1.0 - smoothstep(0.03, 0.22, cd2), 1.0 - smoothstep(0.03, 0.19, cd3))
            ) * flowMask;

            // Viscous anisotropic flow stretching (4.5x along downslope axis) with parabolic shear velocity (slower walls, faster hot core)
            float coreSpeedFactor = 1.0 - smoothstep(0.0, 0.045, edgeDist);
            float viscousSpeed = mix(0.06, 0.15, coreSpeedFactor); // viscous slow magma flow (~0.12 avg)
            float flowWarp = snoise(vec3(vTheta * 9.0, vHeroLocalPos.y * 2.0 + uTime * viscousSpeed, 0.9)) * 0.28;
            float plateA = snoise(vec3(vTheta * 22.0 + flowWarp * 3.5, vHeroLocalPos.y * 4.6 + uTime * viscousSpeed, 0.7)) * 0.5 + 0.5;
            float plateB = snoise(vec3(vTheta * 38.0 - flowWarp * 2.2, vHeroLocalPos.y * 8.2 + uTime * (viscousSpeed * 1.15), 2.3)) * 0.5 + 0.5;
            float ropyChev = sin((vHeroLocalPos.y * 8.5 + edgeDist * edgeDist * 195.0) * 3.0 + uTime * (viscousSpeed * 2.5)) * 0.5 + 0.5;
            float flowNoise = snoise(vec3(vTheta * 18.0 + flowWarp, vHeroLocalPos.y * 3.8 + uTime * (viscousSpeed * 1.25), 3.1)) * 0.5 + 0.5;

            // Sharp-edged dark solidified basalt crust islands (#181113 -> #3D120A) shearing apart along flow direction
            float plateMask = smoothstep(0.42, 0.56, plateA * 0.64 + plateB * 0.36 + edgeDist * 5.8) * chMask;
            float hotFracture = (1.0 - smoothstep(0.008, 0.025, edgeDist)) * (1.0 - plateMask) * smoothstep(0.38, 0.82, flowNoise * 0.7 + ropyChev * 0.3);
            float heat = clamp(chMask * (0.38 + 0.48 * flowNoise + 0.14 * ropyChev) * (1.0 - plateMask * 0.90), 0.0, 1.0);

            // Natural flow-front cooling & base continuity on ALL channels (#FF7A1A -> #8A1E08 -> #26100E dark crusted toes)
            float toeBreak = snoise(vec3(vTheta * 16.0, vHeroLocalPos.y * 3.5, 4.4)) * 0.14;
            float allFlowCool = smoothstep(0.14, 0.88, vHeroLocalPos.y + toeBreak);
            float tipCool = mix(allFlowCool, min(allFlowCool, rightOutflowT), max(ch1, ch2));
            vec3 cTipHot     = pow(vec3(1.000, 0.478, 0.102), vec3(2.2)); // #FF7A1A
            vec3 cTipMid     = pow(vec3(0.541, 0.118, 0.031), vec3(2.2)); // #8A1E08
            vec3 cTipCool    = pow(vec3(0.149, 0.063, 0.055), vec3(2.2)); // #26100E
            vec3 cMarginIn   = pow(vec3(0.369, 0.086, 0.039), vec3(2.2)); // #5E160A
            vec3 cMarginOut  = pow(vec3(0.165, 0.051, 0.039), vec3(2.2)); // #2A0D0A
            vec3 cPlateDark  = pow(vec3(0.094, 0.067, 0.075), vec3(2.2)); // #181113
            vec3 cPlateEdge  = pow(vec3(0.239, 0.071, 0.039), vec3(2.2)); // #3D120A

            // Non-clipping thermal gradient: #181113->#3D120A sheared crust plates, #B8250A->#E84D14 viscous body, #FFD466 fracture cores
            vec3 plateCol = mix(cPlateDark, cPlateEdge, smoothstep(0.32, 0.85, heat));
            vec3 bodyGrad = mix(cMoltenCrim, cMoltenOrig, smoothstep(0.18, 0.72, heat));
            vec3 lavaGrad = mix(bodyGrad, cMoltenGold, clamp(hotFracture * 0.80, 0.0, 0.80));
            vec3 tipTarget = tipCool < 0.48
              ? mix(cTipCool, cTipMid, tipCool / 0.48)
              : mix(cTipMid, cTipHot, (tipCool - 0.48) / 0.52);
            lavaGrad = mix(tipTarget, lavaGrad, smoothstep(0.10, 0.82, tipCool));
            float tipGain = mix(0.22, 1.0, smoothstep(0.0, 0.72, tipCool));
            vec3 lavaEm = mix(plateCol * 0.26, lavaGrad, smoothstep(0.12, 0.52, 1.0 - plateMask * 0.88) * smoothstep(0.05, 0.26, heat))
              * smoothstep(0.02, 0.14, chMask) * 1.48 * tipGain * ventPulse;
            vec3 marginEm = mix(cMarginOut, cMarginIn, smoothstep(0.15, 0.85, chMargin)) * chMargin * (0.42 + 0.58 * tipGain) * ventPulse;

            // Cool dark basalt-indigo (#141720) shadow floor + soft #4D6B94 moonlight rim on upper-left volcano flanks
            vec3 cVolcShadowFloor = pow(vec3(0.078, 0.090, 0.125), vec3(2.2)); // #141720
            vec3 cVolcMoonSoft = pow(vec3(0.302, 0.420, 0.580), vec3(2.2)); // #4D6B94
            float normRelief = 0.55 + 0.45 * max(0.0, dot(normalize(normal), normalize(vec3(0.12, 0.82, 0.56))));
            float lowerSkirtLift = (1.0 - smoothstep(0.02, 0.68, vHeroWorldPos.y)) * 0.14;
            vec3 basaltFloorFill = cVolcShadowFloor * (0.95 * normRelief + lowerSkirtLift) * (0.80 + 0.20 * snoise(vHeroLocalPos * 9.5));
            float upperLeftMoon = max(0.0, dot(normalize(normal), normalize(vec3(-0.74, 0.58, -0.34)))) * smoothstep(0.38, 1.55, vHeroWorldPos.y) * 0.22;

            // Localized warm orange-red bounce light bleeding onto steep rock faces immediately adjacent to channels
            float rimProximity = (1.0 - smoothstep(0.32, 1.18, vr)) * smoothstep(0.75, 1.64, vHeroLocalPos.y) * uLavaWeight;
            vec3 cBounceWarm = pow(vec3(0.953, 0.420, 0.157), vec3(2.2)); // #F36B28
            vec3 cBounceDeep = pow(vec3(0.541, 0.141, 0.063), vec3(2.2)); // #8A2410
            vec3 adjBounceCol = mix(cBounceDeep, cBounceWarm, clamp(rimProximity * 0.65 + chHalo * 0.55, 0.0, 1.0));
            float steepSlope = clamp(1.0 - vHeroWorldNormal.y * 0.62, 0.35, 1.0);
            vec3 craterBounce = adjBounceCol * (rimProximity * 0.44 + chHalo * 0.72 * steepSlope * (0.45 + 0.55 * tipGain)) * ventPulse;
            float leftBounce = max(0.0, dot(uHeroBumpedWN, normalize(vec3(-0.72, 0.52, 0.44)))) * smoothstep(0.25, 2.0, vHeroWorldPos.y) * 0.12;
            vec3 bounceCol = mix(cBounceLow, cBounceHigh, smoothstep(0.8, 2.0, vHeroWorldPos.y));
            vec3 volcEmissive = (basaltFloorFill + cVolcMoonSoft * upperLeftMoon + bounceCol * leftBounce * (0.35 + 0.65 * uLavaWeight) + craterBounce + marginEm + calderaGlow + lavaEm) * uVolcanoWeight;

            totalEmissiveRadiance += (iceEmissive + massifEmissive + volcEmissive) * uHeroEdgeMask * uReveal;`
          )
          .replace(
            '#include <fog_fragment>',
            `vec3 preFogCol = gl_FragColor.rgb;
            #include <fog_fragment>
            // In Phase 2, bypass pale milky FogExp2 wash & keep lowest base (y < 0.35) haze-free dark green
            if (uMassifWeight > 0.001) {
              float valleyHazeT = (1.0 - smoothstep(-3.6, -0.8, vHeroWorldPos.z)) * 0.42 * smoothstep(0.32, 0.72, vHeroWorldPos.y);
              vec3 massifFogged = mix(preFogCol, cMist, valleyHazeT);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, massifFogged, clamp(uMassifWeight, 0.0, 1.0));
            }
            // In Phase 3, strip heavy brown FogExp2 base blur so volcano flanks remain crisp solid basalt into foothills
            if (uVolcanoWeight > 0.001) {
              float volcDistHaze = (1.0 - smoothstep(-4.8, -1.2, vHeroWorldPos.z)) * 0.14 * smoothstep(0.42, 1.15, vHeroWorldPos.y);
              vec3 volcFogged = mix(preFogCol, pow(vec3(0.110, 0.102, 0.145), vec3(2.2)), volcDistHaze);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, volcFogged, clamp(uVolcanoWeight, 0.0, 1.0));
            }`
          );
      };

      return mat;
    };

    const gltfLoader = new GLTFLoader();

    gltfLoader.load(
      '/models/geotopia_hero.glb',
      (gltf) => {
        if (isDisposed) {
          gltf.scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              obj.geometry?.dispose();
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              mats.forEach((m) => m?.dispose());
            }
          });
          return;
        }

        const group = new THREE.Group();
        group.name = 'geotopia-hero-morph';
        group.scale.setScalar(currentHeroScale);
        group.position.set(desktopOffsetX, HERO_BASE_Y, 0);
        group.rotation.y = 0;

        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            if (!child.geometry.attributes.position) {
              console.error('[GeoTopia] geotopia_hero.glb mesh missing position attribute');
              return;
            }
            if (!child.morphTargetInfluences) {
              console.error('[GeoTopia] geotopia_hero.glb mesh missing morphTargetInfluences', child.geometry.morphAttributes);
            }
            if (!child.geometry.attributes.normal) {
              child.geometry.computeVertexNormals();
            }
            if (child.geometry.attributes.uv && !child.geometry.attributes.uv1) {
              child.geometry.setAttribute('uv1', child.geometry.attributes.uv.clone());
            }
            const origMat = Array.isArray(child.material) ? child.material[0] : child.material;
            const stdOrig = origMat as THREE.MeshStandardMaterial | undefined;
            const normalMap = stdOrig && 'normalMap' in stdOrig ? (stdOrig.normalMap ?? null) : null;
            const aoMap = stdOrig && 'map' in stdOrig ? (stdOrig.map ?? null) : null;
            if (normalMap) {
              normalMap.needsUpdate = true;
              heroDisposables.textures.push(normalMap);
            }
            if (aoMap) {
              aoMap.channel = 0;
              aoMap.needsUpdate = true;
              heroDisposables.textures.push(aoMap);
            }

            const heroMat = createUnifiedHeroMaterial(normalMap, aoMap);
            child.material = heroMat;
            child.visible = true;
            child.frustumCulled = false;
            child.geometry.computeBoundingSphere();
            child.renderOrder = 1;
            if (child.geometry) heroDisposables.geometries.push(child.geometry);
            heroDisposables.materials.push(heroMat);
            if (origMat && origMat !== heroMat) origMat.dispose();

            const dict = child.morphTargetDictionary ?? {};
            const dictKeys = Object.keys(dict);
            const massifKey = dictKeys.find((k) => k.toLowerCase().includes('massif'));
            const volcanoKey = dictKeys.find((k) => k.toLowerCase().includes('volcano'));
            const massifIdx = massifKey !== undefined ? dict[massifKey] : 0;
            const volcanoIdx = volcanoKey !== undefined ? dict[volcanoKey] : 1;
            if (child.morphTargetInfluences) {
              for (let k = 0; k < child.morphTargetInfluences.length; k++) {
                child.morphTargetInfluences[k] = 0;
              }
              child.morphTargetInfluences[massifIdx] = 0.0;
              child.morphTargetInfluences[volcanoIdx] = 0.0;
            }
            const bbox = new THREE.Box3().setFromObject(child);
            const bboxSize = new THREE.Vector3();
            bbox.getSize(bboxSize);
            console.log('[GeoTopia] Hero GLB loaded:', {
              name: child.name,
              vertices: child.geometry.attributes.position.count,
              morphTargetDictionary: dict,
              morphTargetInfluences: child.morphTargetInfluences ? Array.from(child.morphTargetInfluences) : null,
              massifIdx,
              volcanoIdx,
              size: bboxSize.toArray().map((n) => Number(n.toFixed(3))),
            });
            heroMeshes.push({ mesh: child, massifIdx, volcanoIdx });
          }
        });

        group.add(gltf.scene);
        group.visible = false; // faded in smoothly over ~300ms via uReveal in animate()
        scene.add(group);
        heroGroup = group;
        precompileAllShaders();
        heroLoadTime = clock.getElapsedTime();
        heroUniforms.uReveal.value = prefersReducedMotion ? 1.0 : 0.0;
        if (heroMeshes.length > 0) {
          disposeFallback();
        } else {
          console.error('[GeoTopia] No THREE.Mesh found in /models/geotopia_hero.glb');
          if (!fallbackDisposed) mesh.visible = true;
        }
      },
      undefined,
      (err) => {
        console.error('[GeoTopia] Failed to load/decode /models/geotopia_hero.glb:', err);
        if (!fallbackDisposed) mesh.visible = true;
      }
    );

    // --- 1c. Scene 1 Floating Brash-Ice Fragments (shared matte-Lambertian ice material) ---
    const archUniforms = {
      uTime: { value: 0 },
      uWaterY: { value: 0.0 },
      uHeight: { value: 2.5 },
    };
    const archDisposables = {
      geometries: [] as THREE.BufferGeometry[],
      materials: [] as THREE.Material[],
    };

    const archZ = -0.15;
    const getArchDesktopX = () => {
      if (isMobilePortrait()) return 0;
      const w = window.innerWidth;
      if (w >= 1100) return 2.35; // right half, left 42%+ clear, clean right margin
      if (w <= 768) return 0;
      return ((w - 768) / (1100 - 768)) * 2.35;
    };
    let archDesktopX = getArchDesktopX();

    // Physically grounded matte-Lambertian ice shader with sharp glassy specular strictly in sheared crevices & wet waterline
    const createArchIceMaterial = (): THREE.MeshStandardMaterial => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        flatShading: false,
        roughness: 1.0, // roughnessFactor set per-pixel in #include <roughnessmap_fragment>
        metalness: 0.0,
        side: THREE.DoubleSide,
      });
      mat.customProgramCacheKey = () => 'geotopia-iceberg-hero-lambert-v6';
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = archUniforms.uTime;
        shader.uniforms.uWaterY = archUniforms.uWaterY;
        shader.uniforms.uHeight = archUniforms.uHeight;
        shader.uniforms.cIceLit = { value: new THREE.Color('#DCECF8') };
        shader.uniforms.cIceMid = { value: new THREE.Color('#1B5A84') };
        shader.uniforms.cIceDeep = { value: new THREE.Color('#0E3350') };
        shader.uniforms.cIceSSS = { value: new THREE.Color('#1B6B8A') };

        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec3 vArchLocalPos;
            varying vec3 vArchWorldPos;
            varying vec3 vArchWorldNormal;`
          )
          .replace(
            '#include <beginnormal_vertex>',
            `#include <beginnormal_vertex>
            vec3 aRawWN = mat3(modelMatrix) * objectNormal;
            vArchWorldNormal = length(aRawWN) > 1e-5 ? normalize(aRawWN) : vec3(0.0, 1.0, 0.0);`
          )
          .replace(
            '#include <worldpos_vertex>',
            `#include <worldpos_vertex>
            vArchLocalPos = transformed;
            vArchWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec3 vArchLocalPos;
            varying vec3 vArchWorldPos;
            varying vec3 vArchWorldNormal;
            uniform float uTime;
            uniform float uWaterY;
            uniform float uHeight;
            uniform vec3 cIceLit;
            uniform vec3 cIceMid;
            uniform vec3 cIceDeep;
            uniform vec3 cIceSSS;
            float vIceWetMask;
            float vGlassyMask;
            float vCreviceSSS;
            ${noise}`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
            // Predominantly Lambertian matte snow/frosted ice (#D8EAF7 -> #5E8CAE -> #123454)
            vec3 aWN = length(vArchWorldNormal) > 1e-5 ? normalize(vArchWorldNormal) : vec3(0.0, 1.0, 0.0);
            float yLocal = vArchWorldPos.y - uWaterY;
            float hNorm = clamp(yLocal / max(0.05, uHeight), 0.0, 1.0);

            vec3 leftKeyDir = normalize(vec3(-0.68, 0.56, 0.47));
            float leftKey = max(0.0, dot(aWN, leftKeyDir));
            float skyUp = clamp(aWN.y * 0.5 + 0.5, 0.0, 1.0);

            vec3 shadowIce = mix(cIceDeep, cIceMid, smoothstep(0.08, 0.78, skyUp * 0.55 + hNorm * 0.30 + leftKey * 0.28));
            float litLedge = smoothstep(0.28, 0.80, leftKey * 0.78 + max(0.0, aWN.y) * 0.42);
            vec3 iceCol = mix(shadowIce, cIceLit, litLedge);

            // Fracture mask used ONLY for localized glassy specular & faint crevice depth (not smudging matte snow)
            float fracN = snoise(vArchLocalPos * 2.8) * 0.5 + 0.5;
            float steepSheared = (1.0 - smoothstep(0.25, 0.55, aWN.y)) * smoothstep(0.45, 0.78, fracN);
            vIceWetMask = 1.0 - smoothstep(0.06, 0.24, max(0.0, yLocal));
            vGlassyMask = clamp(max(steepSheared, vIceWetMask), 0.0, 1.0);
            vCreviceSSS = steepSheared * (1.0 - leftKey * 0.65);

            // Slightly deeper glacial tone on freshly-sheared glassy facets
            iceCol = mix(iceCol, mix(cIceDeep, cIceMid, 0.45), steepSheared * 0.30);

            // Subtle contact darkening anchoring waterline base at y = 0
            float contactAO = mix(0.65, 1.0, smoothstep(0.0, 0.18, max(0.0, yLocal)));
            diffuseColor.rgb = max(iceCol, cIceDeep * 0.88) * contactAO;`
          )
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
            // 0.88 matte Lambertian across snow-dusted ledges -> 0.16 glassy strictly in sheared crevices & wet waterline
            roughnessFactor = mix(0.88, 0.16, vGlassyMask);`
          )
          .replace(
            '#include <normal_fragment_maps>',
            `#include <normal_fragment_maps>
            // Subtle crisp high-frequency vertical cleavage micro-bump in LIGHTING NORMAL ONLY (never color mask)
            float yAboveWater = vArchWorldPos.y - uWaterY;
            float bumpGate = smoothstep(0.10, 0.28, yAboveWater);
            if (bumpGate > 0.005) {
              vec3 pCleav = vec3(vArchLocalPos.x * 4.8, vArchLocalPos.y * 1.1, vArchLocalPos.z * 4.8);
              float c1 = snoise(pCleav) * 0.5 + 0.5;
              float c2 = snoise(pCleav * 2.4 + vec3(1.1, -0.8, 0.7)) * 0.5 + 0.5;
              float cleavH = c1 * 0.62 + c2 * 0.38;
              vec3 avpDX = dFdx(-vViewPosition);
              vec3 avpDY = dFdy(-vViewPosition);
              vec3 aPert = avpDX * dFdx(cleavH) + avpDY * dFdy(cleavH);
              vec3 aBumped = normal - aPert * (0.24 * bumpGate);
              float aLen = length(aBumped);
              if (aLen > 1e-5) normal = aBumped / aLen;
            }`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            // Zero neon emissive glow — faint cold cyan subsurface scatter inside deep crevices only
            totalEmissiveRadiance += cIceSSS * vCreviceSSS * 0.09;`
          );
      };
      return mat;
    };

    // Shared material instance so iceberg_hero & floating brash-ice fragments live in the exact same physical world
    const sharedIceMat = createArchIceMaterial();
    archDisposables.materials.push(sharedIceMat);

    // --- 1d. 6 Irregular Low-Profile Floating Brash-Ice Fragments (sunk ~60%, matte-Lambertian shared ice) ---
    const fragmentSpecs: Array<{ dx: number; z: number; sx: number; sy: number; sz: number; ry: number; phase: number; seed: number; mobileHide?: boolean }> = [
      { dx: -2.25, z: -0.95, sx: 0.92, sy: 0.32, sz: 0.74, ry: 0.6, phase: 0.4, seed: 1.3 },
      { dx: -3.25, z: 0.35,  sx: 1.08, sy: 0.36, sz: 0.86, ry: 2.1, phase: 1.8, seed: 3.7, mobileHide: true },
      { dx: -3.95, z: 1.25,  sx: 0.72, sy: 0.24, sz: 0.60, ry: 4.0, phase: 3.1, seed: 5.2, mobileHide: true },
      { dx: -1.00, z: 1.85,  sx: 0.64, sy: 0.22, sz: 0.54, ry: 1.2, phase: 4.3, seed: 7.1 },
      { dx: 2.10,  z: 0.65,  sx: 0.88, sy: 0.30, sz: 0.68, ry: 3.4, phase: 2.4, seed: 9.4 },
      { dx: 2.45,  z: -0.85, sx: 1.02, sy: 0.34, sz: 0.78, ry: 5.1, phase: 5.6, seed: 11.8, mobileHide: true },
      // 2 tiny distant low-profile fragments on the right flank/horizon (outside iceberg radius, clear of edge)
      { dx: 2.95,  z: -2.40, sx: 0.56, sy: 0.18, sz: 0.44, ry: 1.7, phase: 2.9, seed: 13.6, mobileHide: true },
      { dx: 3.45,  z: -4.20, sx: 0.48, sy: 0.15, sz: 0.38, ry: 4.2, phase: 4.8, seed: 15.9, mobileHide: true },
    ];
    const floatingIceFragments = fragmentSpecs.map((spec) => {
      const fGeo = new THREE.IcosahedronGeometry(0.30, 2);
      const fp = fGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < fp.count; i++) {
        const vx = fp.getX(i);
        const vy = fp.getY(i);
        const vz = fp.getZ(i);
        const n1 = Math.sin(vx * 7.8 + vz * 5.3 + spec.seed) * Math.cos(vy * 6.9 - vx * 4.2 + spec.seed * 0.7);
        const n2 = Math.sin(vz * 13.4 - vy * 9.1 + spec.seed * 1.4);
        const disp = 0.72 + 0.32 * n1 + 0.14 * n2;
        // Flattened angular top, deeper submerged keel so ~60% sits below y = 0
        const yMul = vy > 0 ? 0.58 * disp : 1.15 * disp;
        fp.setXYZ(i, vx * disp * spec.sx, vy * yMul * spec.sy * 1.35, vz * disp * spec.sz);
      }
      fGeo.computeVertexNormals();
      const fm = new THREE.Mesh(fGeo, sharedIceMat);
      fm.rotation.set(0.04, spec.ry, -0.03);
      fm.position.set(archDesktopX + spec.dx, -0.03, archZ + spec.z);
      fm.renderOrder = 2;
      scene.add(fm);
      archDisposables.geometries.push(fGeo);
      return { mesh: fm, ...spec };
    });

    // --- 2. Dark Rippled Polar Water With Broken Vertical Reflection (Scene 1 Reflector) ---
    const polarReflectorShader = {
      name: 'PolarMirrorReflectorShader',
      uniforms: {
        color: { value: null },
        tDiffuse: { value: null },
        textureMatrix: { value: null },
        uTime: { value: 0 },
        uOpacity: { value: 1.0 },
        uLakeWeight: { value: 0.0 },
        uIsMobile: { value: initMobile ? 1.0 : 0.0 },
      },
      vertexShader: `
        uniform mat4 textureMatrix;
        varying vec4 vRefUv;
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vRefUv = textureMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform float uOpacity;
        uniform float uLakeWeight;
        uniform float uIsMobile;
        varying vec4 vRefUv;
        varying vec3 vWorldPos;

        float alpineLakeDepth(vec2 xz) {
          float x = xz.x;
          float z = xz.y;
          // Low + medium + high-frequency irregular shoreline noise matching getMeadowHeight(x, z)
          float shoreNoise = 0.28 * sin(x * 0.56 + 0.4) + 0.16 * cos(x * 1.18 - 0.7) + 0.10 * sin(x * 2.15 + 1.1)
                           + 0.14 * sin(x * 3.4 - 0.6) + 0.07 * cos(x * 6.2 + 1.4);
          float slopeT = smoothstep(2.92 + shoreNoise, 5.85, z);
          float fgRightBias = smoothstep(-2.0, 3.8, x);
          float fgSlope = slopeT * (0.24 + 0.22 * fgRightBias);
          float rkX = (x - 4.0) / 2.2;
          float rkZ = (z - 4.85) / 1.45;
          float rightKnoll = 0.30 * exp(-(rkX * rkX + rkZ * rkZ));
          float lakeCenterZ = 2.08 + shoreNoise;
          float lakeMaskX = 1.0 - smoothstep(3.8, 6.8, abs(x));
          float lZ = (z - lakeCenterZ) / 0.92;
          float lakeDip = -0.38 * exp(-(lZ * lZ)) * lakeMaskX;
          float fbZ = (z - 0.35) / 0.95;
          float farBase = 0.18 * exp(-(fbZ * fbZ)) * smoothstep(-3.4, 0.8, x);
          float slX = (x + 0.85) / 1.95;
          float slZ = (z - 0.05) / 1.05;
          float spurLeft = 0.42 * exp(-(slX * slX + slZ * slZ));
          float srAX = (x - 3.6) / 2.35;
          float srAZ = (z + 0.25) / 1.18;
          float spurRightA = 0.82 * exp(-(srAX * srAX + srAZ * srAZ));
          float srBX = (x - 5.2) / 2.6;
          float srBZ = (z + 1.05) / 1.25;
          float spurRightB = 0.62 * exp(-(srBX * srBX + srBZ * srBZ));
          float undul = 0.025 * sin(x * 0.72 + z * 0.35) + 0.015 * cos(x * 1.4 - z * 0.65);
          float h = -0.04 + fgSlope + rightKnoll + lakeDip + farBase + spurLeft + spurRightA + spurRightB + undul;
          return max(0.0, -h);
        }

        void main() {
          float dist = length(vWorldPos.xz);
          if (uOpacity <= 0.004) discard;

          // Landlocked alpine lake mask in Phase 2 (eliminates infinite ocean horizon line across sky/ridges)
          float lakeMaskX = 1.0 - smoothstep(5.8, 12.2, abs(vWorldPos.x));
          float lakeMaskZ = smoothstep(-2.4, -0.1, vWorldPos.z) * (1.0 - smoothstep(4.2, 6.4, vWorldPos.z));
          float lakeAlpha = lakeMaskX * lakeMaskZ;
          float finalAlpha = uOpacity * mix(1.0, lakeAlpha, uLakeWeight);
          if (finalAlpha <= 0.004) discard;

          // Calm water ripples: ~45% gentler near iceberg; in Phase 2 varied roughness (shore ripples -> mid distort -> glassy far)
          float fgFactor = 1.0 - smoothstep(2.0, 22.0, dist);
          float nearBerg = exp(-pow(length(vWorldPos.xz - vec2(1.4, -0.15)) / 3.8, 2.0));
          float speedScale = mix(0.82, 0.36, uLakeWeight);
          float tW = uTime * speedScale;
          float w1 = sin(vWorldPos.z * 7.2 + vWorldPos.x * 1.4 + tW * 0.62);
          float w2 = sin(vWorldPos.z * 14.5 - vWorldPos.x * 2.0 - tW * 0.46);
          float w3 = uIsMobile > 0.5 ? w1 : sin(vWorldPos.z * 30.0 + vWorldPos.x * 2.9 + tW * 0.85);
          float w4 = uIsMobile > 0.5 ? w2 : sin(vWorldPos.z * 48.0 - vWorldPos.x * 1.8 - tW * 0.56);
          float broadRipple = w1 * 0.68 + w2 * 0.32;
          float microRipple = w3 * 0.58 + w4 * 0.42;
          float ripple = mix(broadRipple, microRipple, nearBerg * 0.55);

          float lakeDepth = uLakeWeight > 0.01 ? alpineLakeDepth(vWorldPos.xz) : 0.0;
          float shoreRippleMask = 1.0 - smoothstep(0.02, 0.16, lakeDepth);
          float farGlassMask = 1.0 - smoothstep(0.2, 2.0, vWorldPos.z);
          float lakeRoughScale = mix(0.28, 0.52, shoreRippleMask) * mix(1.0, 0.42, farGlassMask);

          // Delicate high-frequency wind-driven micro-ripples (skip secondary octave on mobile)
          float mr1 = sin(vWorldPos.z * 38.0 + vWorldPos.x * 11.5 + uTime * 0.55);
          float mr2 = uIsMobile > 0.5 ? mr1 : sin(vWorldPos.z * 62.0 - vWorldPos.x * 14.0 - uTime * 0.42);
          float lakeMicro = (mr1 * 0.58 + mr2 * 0.42) * uLakeWeight;
          float microAmp = 0.00095 * max(0.5, vRefUv.w) * mix(1.0, 0.55, farGlassMask);

          vec4 uvDist = vRefUv;
          float bergCalm = mix(1.0, 0.52, nearBerg * (1.0 - uLakeWeight));
          float rippleCalm = mix(1.0, lakeRoughScale, uLakeWeight);
          float amp = mix(0.0014, 0.0082, fgFactor) * bergCalm * rippleCalm * max(0.5, uvDist.w);
          uvDist.x += ripple * amp * 0.85 + lakeMicro * microAmp;
          uvDist.y += (w2 * 0.45 + w3 * 0.55) * amp * 0.28 + mr2 * microAmp * 0.35;

          vec3 refl = texture2DProj(tDiffuse, uvDist).rgb;

          // Scene 1 midnight-teal ocean -> Scene 2 depth-dependent glacial lake (#5FA8A8 shallow -> #2B6D7C mid -> #18425B deep)
          vec3 cNear = pow(vec3(0.004, 0.031, 0.071), vec3(2.2)); // #010812
          vec3 cFar  = pow(vec3(0.012, 0.071, 0.133), vec3(2.2)); // #031222
          vec3 polarBase = mix(cFar, cNear, fgFactor);
          float crest = smoothstep(0.32, 0.88, broadRipple) * fgFactor;
          polarBase += vec3(0.006, 0.024, 0.036) * crest * (1.0 - uLakeWeight);

          vec3 cLakeShoreDark = pow(vec3(0.075, 0.204, 0.259), vec3(2.2)); // #133442 dark deep teal wet bank edge (no white glow!)
          vec3 cLakeMid       = pow(vec3(0.169, 0.427, 0.486), vec3(2.2)); // #2B6D7C
          vec3 cLakeDeep      = pow(vec3(0.094, 0.259, 0.357), vec3(2.2)); // #18425B
          vec3 lakeBase = mix(cLakeShoreDark, cLakeMid, smoothstep(0.0, 0.14, lakeDepth));
          lakeBase = mix(lakeBase, cLakeDeep, smoothstep(0.14, 0.36, lakeDepth));
          vec3 waterBase = mix(polarBase, lakeBase, uLakeWeight);

          vec3 V = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(max(0.0, 1.0 - max(0.0, dot(V, vec3(0.0, 1.0, 0.0)))), 2.4);
          float reflAmt = mix(mix(0.32, 0.72, fresnel), mix(0.34, 0.80, fresnel) * smoothstep(0.0, 0.10, lakeDepth), uLakeWeight);
          vec3 reflTint = mix(vec3(0.76, 0.88, 0.96), vec3(0.98, 0.98, 1.0), uLakeWeight);

          vec3 finalCol = mix(waterBase, refl * reflTint, reflAmt);

          // Subtle emerald-teal aurora Fresnel reflection sheen (Scene 1 only)
          vec3 cAuroraSheen = pow(vec3(0.078, 0.722, 0.651), vec3(2.2)); // #14B8A6 linear
          float midOcean = smoothstep(2.0, 8.5, dist) * (1.0 - smoothstep(14.0, 30.0, dist));
          float underAurora = smoothstep(-3.8, 2.4, vWorldPos.x);
          float rippleBreak = 0.56 + 0.44 * smoothstep(-0.28, 0.68, broadRipple);
          finalCol += cAuroraSheen * fresnel * midOcean * underAurora * rippleBreak * 0.16 * (1.0 - uLakeWeight);

          // Blend outer edge into ocean horizon (Phase 1) or soft alpine haze (Phase 2); feather wet shoreline edge
          float horzEdge = 1.0 - smoothstep(32.0, 56.0, dist);
          vec3 alpineHazeCol = pow(vec3(0.682, 0.804, 0.898), vec3(2.2)); // #AECDE5
          vec3 outCol = mix(mix(cFar, finalCol, horzEdge), alpineHazeCol, uLakeWeight * (1.0 - lakeAlpha) * 0.72);
          float shoreEdgeFade = mix(1.0, smoothstep(0.0, 0.032, lakeDepth), uLakeWeight);
          gl_FragColor = vec4(outCol, finalAlpha * shoreEdgeFade);
        }
      `,
    };

    const reflectorGeo = new THREE.PlaneGeometry(110, 110);
    const maxInitRt = initMobile ? 320 : 1024;
    const minInitRt = initMobile ? 256 : 512;
    const refTexW = Math.min(maxInitRt, Math.max(minInitRt, Math.floor(window.innerWidth * 0.75)));
    const refTexH = Math.min(maxInitRt, Math.max(minInitRt, Math.floor(window.innerHeight * 0.75)));
    const waterReflector = new Reflector(reflectorGeo, {
      clipBias: 0.003,
      textureWidth: refTexW,
      textureHeight: refTexH,
      color: 0x031222,
      shader: polarReflectorShader,
      multisample: 0,
    });
    waterReflector.rotation.x = -Math.PI / 2;
    waterReflector.position.y = 0.0;
    waterReflector.renderOrder = 2;
    const waterReflectorMat = waterReflector.material as THREE.ShaderMaterial;
    waterReflectorMat.transparent = true;
    waterReflectorMat.depthWrite = false;
    scene.add(waterReflector);

    // 3 ultra-low, wide, flat-topped distant pack-ice shelves along horizon (z = -24..-28, y = 0, h = 0.18..0.32)
    const shelfSpecs: Array<{ x: number; w: number; h: number; z: number; seed: number }> = [
      { x: -12.5, w: 6.2, h: 0.22, z: -26.0, seed: 0.4 }, // far-left horizon (well below CTAs)
      { x: 10.2,  w: 5.4, h: 0.26, z: -24.5, seed: 1.9 }, // staggered far-right #1
      { x: 15.6,  w: 6.8, h: 0.30, z: -27.5, seed: 3.1 }, // staggered far-right #2
    ];
    const cShelfShadow = new THREE.Color('#122E48');
    const cShelfRim = new THREE.Color('#285275');
    const tmpShelfCol = new THREE.Color();
    const distantShelves: Array<{ mesh: THREE.Mesh; geo: THREE.PlaneGeometry; mat: THREE.MeshStandardMaterial }> = shelfSpecs.map((spec) => {
      const sGeo = new THREE.PlaneGeometry(spec.w, spec.h, 24, 1);
      const sp = sGeo.attributes.position as THREE.BufferAttribute;
      const colors = new Float32Array(sp.count * 3);
      for (let i = 0; i < sp.count; i++) {
        const x = sp.getX(i);
        const y = sp.getY(i);
        const edge = 1.0 - Math.min(1.0, Math.abs(x) / (spec.w * 0.5));
        const taper = Math.pow(edge, 0.22); // wide flat-topped tabular ends
        if (y > 0) {
          const gentleFlat = 0.86 + 0.14 * Math.sin(x * 1.9 + spec.seed);
          sp.setY(i, spec.h * gentleFlat * taper);
          tmpShelfCol.copy(cShelfRim);
        } else {
          sp.setY(i, -0.02);
          tmpShelfCol.copy(cShelfShadow);
        }
        colors[i * 3 + 0] = tmpShelfCol.r;
        colors[i * 3 + 1] = tmpShelfCol.g;
        colors[i * 3 + 2] = tmpShelfCol.b;
      }
      sGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      sGeo.computeVertexNormals();
      const sMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.9,
        metalness: 0.0,
        transparent: true,
        opacity: 0.85,
        fog: false,
        depthWrite: false,
      });
      const sm = new THREE.Mesh(sGeo, sMat);
      sm.position.set(spec.x, 0.0, spec.z);
      sm.renderOrder = 1;
      scene.add(sm);
      return { mesh: sm, geo: sGeo, mat: sMat };
    });

    // --- 3. Natural 3D Curtain Aurora Borealis Sweeping Toward the Screen (z = -26 -> z = -5) ---
    const mistyAuroraRibbons: Array<{ mesh: THREE.Mesh; geo: THREE.PlaneGeometry; mat: THREE.ShaderMaterial; baseOpacity: number }> = [];
    const makeMistyTealAurora = (
      xStart: number,
      xEnd: number,
      zStart: number,
      zEnd: number,
      yBase: number,
      height: number,
      baseOpacity: number,
      phaseOffset: number
    ) => {
      const geo = new THREE.PlaneGeometry(26, 7.5, 110, 1);
      const mat = new THREE.ShaderMaterial({
        vertexShader: `
          uniform float uTime;
          uniform float uPhaseOffset;
          uniform float uXStart;
          uniform float uXEnd;
          uniform float uZStart;
          uniform float uZEnd;
          uniform float uYBase;
          uniform float uHeight;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            float t = uv.x;
            float travel = uTime * 0.18;
            // Bend smoothly across BOTH X and Z: deep background (-26) sweeping forward overhead (-5)
            float xCurve = mix(uXStart, uXEnd, t)
                         + sin(t * 4.2 + travel + uPhaseOffset) * 2.2
                         + cos(t * 7.8 - travel * 0.72 + uPhaseOffset * 1.4) * 0.9;
            float zCurve = mix(uZStart, uZEnd, t)
                         + sin(t * 3.4 + travel * 0.85 + uPhaseOffset * 0.8) * 1.8
                         + cos(t * 6.5 - travel * 0.6 + uPhaseOffset) * 0.7;
            float yCurve = uYBase
                         + sin(t * 3.14159) * 1.15
                         + t * 1.85
                         + (uv.y - 0.5) * uHeight;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(xCurve, yCurve, zCurve, 1.0);
          }
        `,
        fragmentShader: `
          ${noise}
          uniform float uTime;
          uniform float uOpacity;
          uniform float uPhaseOffset;
          varying vec2 vUv;
          void main() {
            float travel = uTime * 0.18;
            // Tall, narrow vertical plasma rays with slow organic travelling waves
            float rayA = snoise(vec3(vUv.x * 32.0 + travel * 0.35, vUv.y * 0.85, uPhaseOffset)) * 0.5 + 0.5;
            float rayB = snoise(vec3(vUv.x * 64.0 - travel * 0.25, vUv.y * 1.15, uPhaseOffset + 3.7)) * 0.5 + 0.5;
            float veil = snoise(vec3(vUv.x * 7.5 + travel * 0.18, vUv.y * 0.6, uPhaseOffset + 1.5)) * 0.5 + 0.5;
            float wave = 0.70 + 0.30 * sin(vUv.x * 7.5 - travel + uPhaseOffset);
            float rayMask = smoothstep(0.24, 0.88, rayA * 0.52 + rayB * 0.28 + veil * 0.20) * wave;

            // Crisp lower edge fading softly upward over ~70% of curtain height
            float botEdge = smoothstep(0.0, 0.09, vUv.y);
            float topFade = pow(max(0.0, 1.0 - vUv.y), 1.85);
            float endFade = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));
            float leftQuiet = 0.22 + 0.78 * smoothstep(0.10, 0.45, vUv.x);

            // Mint-emerald lower edge (#2DD4BF / #10B981) -> faint deep teal/indigo (#0F766E -> #1E3A5F)
            vec3 cMint    = vec3(0.176, 0.831, 0.749); // #2DD4BF
            vec3 cEmerald = vec3(0.063, 0.725, 0.506); // #10B981
            vec3 cTeal    = vec3(0.059, 0.463, 0.431); // #0F766E
            vec3 cIndigo  = vec3(0.118, 0.227, 0.373); // #1E3A5F

            vec3 col = mix(cEmerald, cMint, smoothstep(0.0, 0.16, vUv.y));
            col = mix(col, cTeal, smoothstep(0.18, 0.56, vUv.y));
            col = mix(col, cIndigo, smoothstep(0.56, 0.96, vUv.y));
            col = min(col, vec3(0.76)); // capped safely below white HDR bloom clipping

            float alpha = clamp(rayMask * botEdge * topFade * endFade * leftQuiet * uOpacity, 0.0, 0.72);
            if (alpha <= 0.002) discard;
            gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(2.2)), alpha);
          }
        `,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: baseOpacity },
          uPhaseOffset: { value: phaseOffset },
          uXStart: { value: xStart },
          uXEnd: { value: xEnd },
          uZStart: { value: zStart },
          uZEnd: { value: zEnd },
          uYBase: { value: yBase },
          uHeight: { value: height },
        },
        transparent: true,
        fog: false,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const meshA = new THREE.Mesh(geo, mat);
      meshA.frustumCulled = false;
      meshA.renderOrder = -2;
      scene.add(meshA);
      mistyAuroraRibbons.push({ mesh: meshA, geo, mat, baseOpacity });
    };

    // 3 sweeping overhead 3D curtains: deep background (-26) curving forward toward screen (-5)
    makeMistyTealAurora(-8.5,  8.5, -26.0,  -5.5, 4.4, 5.8, 0.42, 0.0);
    makeMistyTealAurora(-3.5, 11.0, -24.0,  -8.0, 5.1, 6.6, 0.30, 2.3);
    makeMistyTealAurora(-11.0, 5.5, -27.5, -11.5, 3.8, 5.2, 0.22, 4.7);

    // Legacy polar sea mesh kept hidden during Scene 1 (Reflector owns Scene 1)
    const waterGeometry = new THREE.PlaneGeometry(56, 56, 1, 1);
    const waterMaterial = new THREE.ShaderMaterial({
      vertexShader: waterVertexShader,
      fragmentShader: waterFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.0 },
        uIceCenterX: { value: desktopOffsetX },
        uIceScale: { value: 1.0 },
      },
      transparent: true,
      depthWrite: false,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.25;
    water.visible = false;
    water.renderOrder = 2;
    scene.add(water);

    // --- 3. Aurora & Brash Ice Chunks Removed for Scene 1 Milky Way + Mirror Water ---
    const seaSmokeGeo = new THREE.PlaneGeometry(14, 14, 1, 1);
    const seaSmokeMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        ${noise}
        uniform float uTime;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec2 c = vUv - 0.5;
          float radial = 1.0 - smoothstep(0.14, 0.48, length(c));
          float n1 = snoise(vec3(vUv.x * 4.2 + uTime * 0.06, vUv.y * 4.2 - uTime * 0.03, uTime * 0.05)) * 0.5 + 0.5;
          float n2 = snoise(vec3(vUv.x * 8.5 - uTime * 0.09, vUv.y * 8.5 + uTime * 0.04, 2.3)) * 0.5 + 0.5;
          float wisp = smoothstep(0.36, 0.86, n1 * 0.65 + n2 * 0.35);
          vec3 col = vec3(0.58, 0.76, 0.88);
          float alpha = radial * wisp * 0.11 * uOpacity;
          if (alpha <= 0.002) discard;
          gl_FragColor = vec4(pow(col, vec3(2.2)), alpha);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.0 },
      },
      transparent: true,
      depthWrite: false,
      fog: false,
    });
    const seaSmoke = new THREE.Mesh(seaSmokeGeo, seaSmokeMat);
    seaSmoke.rotation.x = -Math.PI / 2;
    seaSmoke.position.set(desktopOffsetX, 0.05, -1.4);
    seaSmoke.visible = false;
    seaSmoke.renderOrder = 3;
    scene.add(seaSmoke);

    // --- 4. 3-Layer Parallax Falling Snow (Phase 1) ---
    const snowTexture = createSoftSnowTexture();

    const makeSnowLayer = (
      count: number,
      size: number,
      baseOpacity: number,
      zMin: number,
      zMax: number,
      xSpread: number,
      yMin: number,
      yMax: number,
      speedMin: number,
      speedMax: number,
      windScale: number
    ): SnowLayer => {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const seeds = new Float32Array(count);
      const speeds = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        positions[i * 3 + 0] = (Math.random() - 0.5) * xSpread * 2;
        positions[i * 3 + 1] = yMin + Math.random() * (yMax - yMin);
        positions[i * 3 + 2] = zMin + Math.random() * (zMax - zMin);
        seeds[i] = Math.random() * Math.PI * 2;
        speeds[i] = speedMin + Math.random() * (speedMax - speedMin);
      }

      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        map: snowTexture,
        color: 0xf0f8ff,
        size,
        transparent: true,
        opacity: baseOpacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);
      return { points, geo, mat, seeds, speeds, baseOpacity, windScale, yMin, yMax, xSpread };
    };

    const snowLayers: SnowLayer[] = [
      // Sparse subtle foreground night drift (kept quiet so Milky Way stars dominate)
      makeSnowLayer(70, 0.030, 0.14, -5.0, 2.2, 8.5, -1.5, 6.2, 0.0025, 0.006, 0.0014),
      makeSnowLayer(35, 0.046, 0.16, 0.8, 3.2, 7.2, -1.2, 5.2, 0.004, 0.009, 0.0020),
    ];

    // --- 5. Spiky Slope Trees Disabled (mountain pine shader carries forest scale naturally) ---
    const treeCount = 200;
    const treeGeometry = new THREE.ConeGeometry(0.05, 0.2, 6);
    const treeMaterial = new THREE.MeshStandardMaterial({
      color: 0x214d40,
      transparent: true,
      opacity: 0,
    });
    const trees = new THREE.InstancedMesh(treeGeometry, treeMaterial, treeCount);
    trees.count = 0;
    trees.visible = false;
    scene.add(trees);

    // --- 6. 3 Distinct Ridged Background Mountain Ranges (mid-far #5B84AA -> far #82A9CC -> horizon #AECDE5) ---
    const bgRidges: Array<{ mesh: THREE.Mesh; geo: THREE.BufferGeometry; mat: THREE.ShaderMaterial; baseY: number }> = [];
    const ridgeSpecs = [
      { width: 42.0, height: 3.1, x: -1.5, y: -0.62, z: -10.5, rotZ: -0.012, seed: 1.7, color: 0x5b84aa },
      { width: 48.0, height: 3.6, x: 1.8,  y: -0.44, z: -15.5, rotZ: 0.010,  seed: 4.3, color: 0x82a9cc },
      { width: 56.0, height: 4.1, x: -0.6, y: -0.26, z: -21.5, rotZ: -0.006, seed: 7.9, color: 0xaecde5 },
    ];
    for (const spec of ridgeSpecs) {
      const geo = createRidgeGeometry(spec.width, spec.height, spec.seed);
      const mat = new THREE.ShaderMaterial({
        vertexShader: ridgeVertexShader,
        fragmentShader: ridgeFragmentShader,
        uniforms: {
          uBaseColor: { value: new THREE.Color(spec.color) },
          uMistColor: { value: new THREE.Color('#7E95AB') },
          uOpacity: { value: 0 },
          uTime: { value: 0 },
          uAlpineWeight: { value: 0 },
        },
        transparent: true,
        fog: false,
      });
      const ridge = new THREE.Mesh(geo, mat);
      ridge.scale.y = 0.62;
      ridge.position.set(spec.x, spec.y - 3.8, spec.z);
      ridge.rotation.z = spec.rotZ;
      ridge.visible = false;
      scene.add(ridge);
      bgRidges.push({ mesh: ridge, geo, mat, baseY: spec.y });
    }

    // --- 6b. Restrained Organic 3-Tier Alpine Treeline (#0E2620 / #183B30, mist-blended bottom 40%) ---
    const createOrganicPineGeometry = (): THREE.BufferGeometry => {
      const tiers = [
        { r: 0.165, h: 0.54, segs: 6, ox: 0.0, oy: 0.27, oz: 0.0 },
        { r: 0.130, h: 0.46, segs: 6, ox: 0.014, oy: 0.54, oz: -0.010 },
        { r: 0.090, h: 0.40, segs: 5, ox: -0.010, oy: 0.78, oz: 0.012 },
      ];
      const parts = tiers.map((t) => {
        const g = new THREE.ConeGeometry(t.r, t.h, t.segs).toNonIndexed();
        g.translate(t.ox, t.oy, t.oz);
        return g;
      });
      const totalVerts = parts.reduce((sum, g) => sum + g.attributes.position.count, 0);
      const merged = new Float32Array(totalVerts * 3);
      let offset = 0;
      for (const g of parts) {
        const arr = g.attributes.position.array as Float32Array;
        merged.set(arr, offset);
        offset += arr.length;
        g.dispose();
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(merged, 3));
      geo.computeVertexNormals();
      return geo;
    };

    const treelineGroup = new THREE.Group();
    treelineGroup.visible = false;
    treelineGroup.renderOrder = 4;
    scene.add(treelineGroup);

    const pineSilGeo = createOrganicPineGeometry();
    const pineBackMat = new THREE.ShaderMaterial({
      vertexShader: treelineVertexShader,
      fragmentShader: treelineFragmentShader,
      uniforms: {
        uColor: { value: new THREE.Color('#143329') },
        uMistColor: { value: new THREE.Color('#CFE6F5') },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      fog: false,
    });
    const pineFrontMat = new THREE.ShaderMaterial({
      vertexShader: treelineVertexShader,
      fragmentShader: treelineFragmentShader,
      uniforms: {
        uColor: { value: new THREE.Color('#0E2620') },
        uMistColor: { value: new THREE.Color('#CFE6F5') },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      fog: false,
    });

    const populateTreeline = (count: number, zBase: number, xSpan: number, edgeLift: number): THREE.InstancedMesh => {
      const meshInst = new THREE.InstancedMesh(pineSilGeo, zBase < 0 ? pineBackMat : pineFrontMat, count);
      const tlDummy = new THREE.Object3D();
      let placed = 0;
      for (let i = 0; i < count; i++) {
        const u = i / Math.max(1, count - 1);
        const centered = (u - 0.5) * 2.0; // -1..1
        const isCenter = Math.abs(centered) < 0.26;
        const x = centered * (xSpan * 0.5) + (Math.random() - 0.5) * 0.16;
        const z = zBase + (Math.random() - 0.5) * 0.22;
        // Continuous treeline across full width: 5–7% height at center, 8–10% on outer flanks
        const vLift = Math.pow(Math.abs(centered), 1.8) * (edgeLift * 0.34);
        const scaleY = isCenter
          ? 0.58 + Math.random() * 0.22
          : 0.72 + Math.random() * 0.56;
        const scaleXZ = 0.94 + Math.random() * 0.45;
        tlDummy.position.set(x, vLift - 0.42, z);
        tlDummy.rotation.set(0, Math.random() * Math.PI * 2, 0);
        tlDummy.scale.set(scaleXZ, scaleY, scaleXZ);
        tlDummy.updateMatrix();
        meshInst.setMatrixAt(placed, tlDummy.matrix);
        placed++;
      }
      meshInst.count = placed;
      meshInst.instanceMatrix.needsUpdate = true;
      return meshInst;
    };

    const pineBack = populateTreeline(104, -0.30, 28.0, 0.30);
    const pineFront = populateTreeline(112, 0.12, 27.0, 0.24);
    pineBack.renderOrder = 4;
    pineFront.renderOrder = 5;
    treelineGroup.add(pineBack, pineFront);
    let treelineWeight = 0.0;

    // --- 6c. Scene 2 Topographic Alpine Valley Overlook: Downhill Slope -> Irregular Cove Lake -> Stepped Foothill Spurs -> Mountain ---
    const getMeadowHeight = (x: number, z: number): number => {
      // Low + medium + high-frequency irregular shoreline noise (mirrored verbatim in polarReflectorShader alpineLakeDepth)
      const shoreNoise = 0.28 * Math.sin(x * 0.56 + 0.4) + 0.16 * Math.cos(x * 1.18 - 0.7) + 0.10 * Math.sin(x * 2.15 + 1.1)
                       + 0.14 * Math.sin(x * 3.4 - 0.6) + 0.07 * Math.cos(x * 6.2 + 1.4);
      // 1. Foreground downhill slope (higher near camZ=7.6 -> visibly downhill into lake basin)
      const slopeT = smoothstep(2.92 + shoreNoise, 5.85, z);
      const fgRightBias = smoothstep(-2.0, 3.8, x); // +0.20 left (below Act 2 text) -> +0.42 right
      const fgSlope = slopeT * (0.24 + 0.22 * fgRightBias);
      // Asymmetric far-right foreground knoll (+0.30 lift curving down toward center valley)
      const rightKnoll = 0.30 * Math.exp(-Math.pow((x - 4.0) / 2.2, 2)) * Math.exp(-Math.pow((z - 4.85) / 1.45, 2));

      // 2. Midground lake basin (z = 1.1 .. 3.2): irregular coves dipping below y = 0
      const lakeCenterZ = 2.08 + shoreNoise;
      const lakeMaskX = 1.0 - smoothstep(3.8, 6.8, Math.abs(x));
      const lakeDip = -0.38 * Math.exp(-Math.pow((z - lakeCenterZ) / 0.92, 2)) * lakeMaskX;

      // 3. Stepped midground foothill spurs behind the lake (rising 0.0 -> +0.75..+1.10 into lower mountain flanks)
      const farBase = 0.18 * Math.exp(-Math.pow((z - 0.35) / 0.95, 2)) * smoothstep(-3.4, 0.8, x);
      const spurLeft = 0.42 * Math.exp(-Math.pow((x + 0.85) / 1.95, 2)) * Math.exp(-Math.pow((z - 0.05) / 1.05, 2));
      const spurRightA = 0.82 * Math.exp(-Math.pow((x - 3.6) / 2.35, 2)) * Math.exp(-Math.pow((z + 0.25) / 1.18, 2));
      const spurRightB = 0.62 * Math.exp(-Math.pow((x - 5.2) / 2.6, 2)) * Math.exp(-Math.pow((z + 1.05) / 1.25, 2));

      const undul = 0.025 * Math.sin(x * 0.72 + z * 0.35) + 0.015 * Math.cos(x * 1.4 - z * 0.65);
      return -0.04 + fgSlope + rightKnoll + lakeDip + farBase + spurLeft + spurRightA + spurRightB + undul;
    };

    const s2ValleyGeo = new THREE.PlaneGeometry(28.0, 10.4, 92, 48);
    s2ValleyGeo.rotateX(-Math.PI / 2); // local z = -5.2 .. +5.2 -> shifted +1.2 to world z = -4.0 .. +6.4
    const svPos = s2ValleyGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < svPos.count; i++) {
      const vx = svPos.getX(i);
      const wz = svPos.getZ(i) + 1.2;
      const isFrontSkirt = svPos.getZ(i) > 5.05;
      svPos.setY(i, isFrontSkirt ? -3.8 : getMeadowHeight(vx, wz));
    }
    s2ValleyGeo.computeVertexNormals();
    const svNorm = s2ValleyGeo.attributes.normal as THREE.BufferAttribute;
    const svCols = new Float32Array(svPos.count * 3);
    const cValleyShadow = new THREE.Color('#1A351E'); // exact match to geotopia_hero lower base
    const cValleySun = new THREE.Color('#2E522B');    // exact match to geotopia_hero lower base
    const cSoilMoss = new THREE.Color('#243823');     // exposed earthy moss patch
    const cSoilEarth = new THREE.Color('#35362C');    // exposed earthy soil/pebble patch
    const cShoreWet = new THREE.Color('#112214');     // wet dark soil rim around y = 0.0 .. 0.055
    const cValleyFar = new THREE.Color('#82A9CC');
    const terrainSunDir = new THREE.Vector3(0.76, 0.52, 0.42).normalize();
    const tmpValCol = new THREE.Color();
    const tmpVertN = new THREE.Vector3();
    for (let i = 0; i < svPos.count; i++) {
      const vx = svPos.getX(i);
      const wz = svPos.getZ(i) + 1.2;
      const h = getMeadowHeight(vx, wz);
      tmpVertN.set(svNorm.getX(i), svNorm.getY(i), svNorm.getZ(i)).normalize();
      const slopeLit = Math.max(0, Math.min(1, (tmpVertN.dot(terrainSunDir) - 0.12) * 1.45));
      const mottle = Math.max(
        0,
        Math.min(
          1,
          slopeLit * 0.68 + (0.5 + 0.25 * Math.sin(vx * 1.35 + wz * 1.15) + 0.18 * Math.cos(vx * 2.4 - wz * 1.85)) * 0.32
        )
      );
      const soilPatch = Math.max(0, Math.sin(vx * 1.9 + wz * 2.3) * Math.cos(vx * 1.1 - wz * 1.7));
      const soilMix = smoothstep(0.45, 0.85, soilPatch) * 0.55;
      const wetT = 1.0 - smoothstep(0.0, 0.055, Math.abs(h));
      const hazeT = smoothstep(-0.8, -3.6, wz);
      tmpValCol
        .copy(cValleyShadow)
        .lerp(cValleySun, mottle)
        .lerp(soilPatch > 0.62 ? cSoilEarth : cSoilMoss, soilMix)
        .lerp(cShoreWet, wetT * 0.90)
        .lerp(cValleyFar, hazeT * 0.42);
      svCols[i * 3 + 0] = tmpValCol.r;
      svCols[i * 3 + 1] = tmpValCol.g;
      svCols[i * 3 + 2] = tmpValCol.b;
    }
    s2ValleyGeo.setAttribute('color', new THREE.BufferAttribute(svCols, 3));
    const s2FoothillMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.90,
      metalness: 0.0,
      envMapIntensity: 0.35,
      transparent: true,
      opacity: 0,
      depthWrite: true,
      fog: false,
      side: THREE.DoubleSide,
    });
    s2FoothillMat.customProgramCacheKey = () => 'geotopia-s2-valley-grain-v1';
    s2FoothillMat.onBeforeCompile = (shader) => {
      shader.uniforms.cVLow = { value: new THREE.Color('#1A351E') };
      shader.uniforms.cVHigh = { value: new THREE.Color('#2E522B') };
      shader.uniforms.cVSoil = { value: new THREE.Color('#2A3323') };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vValWorldPos;`)
        .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>\nvValWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec3 cVLow;
          uniform vec3 cVHigh;
          uniform vec3 cVSoil;
          varying vec3 vValWorldPos;
          ${noise}`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          // Subtle multi-scale procedural moss, grass shadow & olive soil grain matching mountain lower base
          float gn1 = snoise(vValWorldPos * 3.8) * 0.5 + 0.5;
          float gn2 = snoise(vValWorldPos * 10.5) * 0.5 + 0.5;
          float gn3 = snoise(vValWorldPos * 22.0) * 0.5 + 0.5;
          vec3 grainCol = mix(cVLow, cVHigh, clamp(gn1 * 0.55 + gn2 * 0.30 + gn3 * 0.15, 0.0, 1.0));
          grainCol = mix(grainCol, cVSoil, smoothstep(0.62, 0.88, gn2) * 0.28);
          diffuseColor.rgb = mix(diffuseColor.rgb, grainCol, 0.45);`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          float vbH = snoise(vValWorldPos * 9.5) * 0.55 + snoise(vValWorldPos * 21.0) * 0.45;
          vec3 vbpDX = dFdx(-vViewPosition);
          vec3 vbpDY = dFdy(-vViewPosition);
          vec3 vbpPert = vbpDX * dFdx(vbH) + vbpDY * dFdy(vbH);
          vec3 vbpN = normal - vbpPert * 0.22;
          if (length(vbpN) > 1e-5) normal = normalize(vbpN);`
        );
    };
    const s2Foothill = new THREE.Mesh(s2ValleyGeo, s2FoothillMat);
    s2Foothill.position.set(0.0, 0.0, 1.2);
    s2Foothill.visible = false;
    s2Foothill.renderOrder = 1; // renders before y=0 Reflector so basin (< 0) reveals lake while banks (> 0) occlude it cleanly
    scene.add(s2Foothill);

    // Shared flora shader uniforms + disposables
    const floraUniforms = {
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uOpacity: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.72, 0.36, -0.58).normalize() },
    };
    const floraDisposables = {
      geometries: [] as THREE.BufferGeometry[],
      materials: [] as THREE.Material[],
    };
    const floraGroup = new THREE.Group();
    floraGroup.name = 'scene2-alpine-flora';
    floraGroup.visible = false;
    scene.add(floraGroup);

    const floraInstancedMeshes: Array<{
      mesh: THREE.InstancedMesh;
      mat: THREE.MeshStandardMaterial;
      usesCustomOpacity: boolean;
    }> = [];

    // Wind-pinned flora material: local position.y <= 0.02 has EXACTLY 0.0 wind movement
    const createFloraWindSSSMaterial = (
      baseHex: string,
      useVertexColors: boolean,
      sssHex: string,
      sssStrength: number,
      emissiveHex: string,
      emissiveIntensity: number,
      windAmp: number,
      cacheKey: string,
      roughness = 0.72
    ): THREE.MeshStandardMaterial => {
      const mat = new THREE.MeshStandardMaterial({
        color: baseHex,
        vertexColors: useVertexColors,
        emissive: emissiveHex,
        emissiveIntensity,
        roughness,
        metalness: 0.0,
        transparent: true,
        opacity: 1.0,
        depthWrite: true,
        fog: false,
        side: THREE.DoubleSide,
      });
      mat.customProgramCacheKey = () => cacheKey;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = floraUniforms.uTime;
        shader.uniforms.uReveal = floraUniforms.uReveal;
        shader.uniforms.uOpacity = floraUniforms.uOpacity;
        shader.uniforms.uSunDir = floraUniforms.uSunDir;
        shader.uniforms.cFloraSSS = { value: new THREE.Color(sssHex) };
        shader.uniforms.uSssStrength = { value: sssStrength };
        shader.uniforms.uWindAmp = { value: windAmp };

        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform float uTime;
            uniform float uReveal;
            uniform float uWindAmp;
            varying float vFloraHeightT;
            varying vec3 vFloraWorldPos;`
          )
          .replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
            // Strict local-height pinning: position.y <= 0.02 has EXACTLY 0.0 wind movement
            float fHT = clamp((position.y - 0.02) / 0.45, 0.0, 1.0);
            float bend = fHT * fHT;
            vFloraHeightT = fHT;
            vec3 fInstBase = vec3(0.0);
            #ifdef USE_INSTANCING
              fInstBase = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
            #endif
            float gust = sin(uTime * 1.15 + fInstBase.x * 0.48 + fInstBase.z * 0.36);
            float flutter = sin(uTime * 3.1 + fInstBase.x * 2.2) * 0.16;
            transformed *= uReveal;
            transformed.x += (gust + flutter) * bend * uWindAmp;
            transformed.z += gust * bend * uWindAmp * 0.32;`
          )
          .replace(
            '#include <worldpos_vertex>',
            `#include <worldpos_vertex>
            #ifdef USE_INSTANCING
              vFloraWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
            #else
              vFloraWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
            #endif`
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform float uOpacity;
            uniform vec3 uSunDir;
            uniform vec3 cFloraSSS;
            uniform float uSssStrength;
            varying float vFloraHeightT;
            varying vec3 vFloraWorldPos;`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
            if (uOpacity <= 0.004) discard;
            diffuseColor.a *= uOpacity;`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            vec3 fViewDir = normalize(cameraPosition - vFloraWorldPos);
            float sss = pow(clamp(dot(fViewDir, -normalize(uSunDir)), 0.0, 1.0), 3.0) * vFloraHeightT;
            totalEmissiveRadiance += cFloraSSS * sss * uSssStrength;`
          );
      };
      return mat;
    };

    const mergeColoredGeometries = (
      parts: Array<{ geo: THREE.BufferGeometry; colBot?: THREE.Color; colTop?: THREE.Color; yMin?: number; yMax?: number }>
    ): THREE.BufferGeometry => {
      const nonIndexed = parts.map((p) => {
        const g = p.geo.index ? p.geo.toNonIndexed() : p.geo.clone();
        if (!g.attributes.normal) g.computeVertexNormals();
        const pos = g.attributes.position as THREE.BufferAttribute;
        if (!g.attributes.color) {
          const cols = new Float32Array(pos.count * 3);
          const cA = p.colBot ?? new THREE.Color('#ffffff');
          const cB = p.colTop ?? cA;
          const y0 = p.yMin ?? 0;
          const ySpan = Math.max(0.001, (p.yMax ?? 1) - y0);
          const tmp = new THREE.Color();
          for (let i = 0; i < pos.count; i++) {
            const t = Math.max(0, Math.min(1, (pos.getY(i) - y0) / ySpan));
            tmp.copy(cA).lerp(cB, t);
            cols[i * 3 + 0] = tmp.r;
            cols[i * 3 + 1] = tmp.g;
            cols[i * 3 + 2] = tmp.b;
          }
          g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
        }
        p.geo.dispose();
        return g;
      });
      const totalVerts = nonIndexed.reduce((s, g) => s + g.attributes.position.count, 0);
      const posArr = new Float32Array(totalVerts * 3);
      const normArr = new Float32Array(totalVerts * 3);
      const colArr = new Float32Array(totalVerts * 3);
      let off = 0;
      for (const g of nonIndexed) {
        const p = g.attributes.position.array as Float32Array;
        const n = g.attributes.normal.array as Float32Array;
        const c = g.attributes.color.array as Float32Array;
        posArr.set(p, off);
        normArr.set(n, off);
        colArr.set(c, off);
        off += p.length;
        g.dispose();
      }
      const merged = new THREE.BufferGeometry();
      merged.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      merged.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
      merged.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
      return merged;
    };

    // 1. Slender Arching Multi-Segment Grass Tufts (#1A3519 root -> #5C8532 sunlit tip)
    const createArchingGrassTuftGeometry = (): THREE.BufferGeometry => {
      const cRoot = new THREE.Color('#1A3519');
      const cTip = new THREE.Color('#5C8532');
      const posList: number[] = [];
      const colList: number[] = [];
      const tmpC = new THREE.Color();
      const bladeCount = 6;
      for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2 + (b % 2) * 0.25;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const bHeight = 0.14 + (b % 3) * 0.028; // +25% balanced corner-framing blade height
        const archOut = 0.032 + (b % 2) * 0.022;
        const baseW = 0.012;
        const segs = 3;
        for (let s = 0; s < segs; s++) {
          const t0 = s / segs;
          const t1 = (s + 1) / segs;
          const y0 = t0 * bHeight;
          const y1 = t1 * bHeight;
          const r0 = t0 * t0 * archOut;
          const r1 = t1 * t1 * archOut;
          const w0 = baseW * (1 - t0 * 0.85);
          const w1 = baseW * (1 - t1 * 0.96);
          const px = -sinA;
          const pz = cosA;
          const cx0 = cosA * r0;
          const cz0 = sinA * r0;
          const cx1 = cosA * r1;
          const cz1 = sinA * r1;

          // Quad split into 2 triangles
          const v00 = [cx0 - px * w0, y0, cz0 - pz * w0];
          const v01 = [cx0 + px * w0, y0, cz0 + pz * w0];
          const v10 = [cx1 - px * w1, y1, cz1 - pz * w1];
          const v11 = [cx1 + px * w1, y1, cz1 + pz * w1];
          posList.push(...v00, ...v01, ...v11, ...v00, ...v11, ...v10);

          const c0 = tmpC.copy(cRoot).lerp(cTip, t0).toArray();
          const c1 = tmpC.copy(cRoot).lerp(cTip, t1).toArray();
          colList.push(...c0, ...c0, ...c1, ...c0, ...c1, ...c1);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(posList, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(colList, 3));
      g.computeVertexNormals();
      return g;
    };

    // 2. Procedural Flower Stem + Bloom Pairs (root at y=0, blooms above surrounding grass)
    const createStemGeo = (height: number, lean = 0.015): THREE.BufferGeometry => {
      const g = new THREE.CylinderGeometry(0.0045, 0.0075, height, 5, 2);
      g.translate(0, height * 0.5, 0);
      const pos = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const t = Math.max(0, pos.getY(i) / height);
        pos.setX(i, pos.getX(i) + t * t * lean);
      }
      g.computeVertexNormals();
      return g;
    };

    const createLupineBloomGeo = (): THREE.BufferGeometry => {
      const parts: Array<{ geo: THREE.BufferGeometry; colBot: THREE.Color; colTop: THREE.Color; yMin: number; yMax: number }> = [];
      const cBot = new THREE.Color('#5766B8');
      const cTop = new THREE.Color('#6878C9'); // natural periwinkle lupine
      for (let i = 0; i < 18; i++) {
        const t = i / 17;
        const ang = i * 2.39996; // golden angle
        const r = (1 - t * 0.65) * 0.022;
        const y = 0.30 + t * 0.24;
        const floret = new THREE.DodecahedronGeometry(0.016 * (1 - t * 0.38), 0);
        floret.scale(1.15, 0.85, 1.15);
        floret.translate(Math.cos(ang) * r, y, Math.sin(ang) * r);
        parts.push({ geo: floret, colBot: cBot, colTop: cTop, yMin: 0.28, yMax: 0.56 });
      }
      return mergeColoredGeometries(parts);
    };

    const createPaintbrushBloomGeo = (): THREE.BufferGeometry => {
      const parts: Array<{ geo: THREE.BufferGeometry; colBot: THREE.Color; colTop: THREE.Color; yMin: number; yMax: number }> = [];
      const cBot = new THREE.Color('#A24B69');
      const cTop = new THREE.Color('#B85A7A'); // soft dusty rose
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const r = i === 0 ? 0.0 : 0.016;
        const h = 0.095 + (i % 2) * 0.035;
        const bract = new THREE.ConeGeometry(0.014, h, 5);
        bract.rotateZ((i % 2 === 0 ? 0.22 : -0.18) * (i === 0 ? 0 : 1));
        bract.rotateY(ang);
        bract.translate(Math.cos(ang) * r, 0.36 + (i % 3) * 0.022, Math.sin(ang) * r);
        parts.push({ geo: bract, colBot: cBot, colTop: cTop, yMin: 0.32, yMax: 0.48 });
      }
      return mergeColoredGeometries(parts);
    };

    const createPoppyBloomGeo = (): THREE.BufferGeometry => {
      const parts: Array<{ geo: THREE.BufferGeometry }> = [];
      for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const petal = new THREE.CircleGeometry(0.028, 6);
        petal.rotateX(-Math.PI * 0.26); // cupped upward bowl
        petal.rotateY(ang);
        petal.translate(Math.cos(ang) * 0.018 + 0.014, 0.405, Math.sin(ang) * 0.018);
        parts.push({ geo: petal });
      }
      return mergeColoredGeometries(parts);
    };

    const createDaisyBloomGeo = (): THREE.BufferGeometry => {
      const parts: Array<{ geo: THREE.BufferGeometry }> = [];
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const petal = new THREE.PlaneGeometry(0.010, 0.026);
        petal.rotateX(-Math.PI * 0.44);
        petal.rotateY(ang);
        petal.translate(Math.cos(ang) * 0.017, 0.305, Math.sin(ang) * 0.017);
        parts.push({ geo: petal });
      }
      return mergeColoredGeometries(parts);
    };

    // 3. Solid Gap-Free Spruce Geometry (5 tightly overlapping tiers, zero vertical ladder gaps)
    const createSolidSpruceGeometry = (): THREE.BufferGeometry => {
      const tiers = [
        { r: 0.24, h: 0.38, y: 0.22, segs: 8 },
        { r: 0.21, h: 0.36, y: 0.36, segs: 8 },
        { r: 0.17, h: 0.34, y: 0.50, segs: 7 },
        { r: 0.13, h: 0.32, y: 0.64, segs: 7 },
        { r: 0.09, h: 0.30, y: 0.80, segs: 6 },
      ];
      // Neutral vertical AO ramp so per-instance hue never double-multiplies dark-on-dark into pure black
      const cDark = new THREE.Color('#788A7E');
      const cMid = new THREE.Color('#F2F7F3');
      const parts = tiers.map((t, idx) => {
        const g = new THREE.ConeGeometry(t.r, t.h, t.segs);
        g.rotateY(idx * 0.55);
        g.translate(0, t.y, 0);
        return { geo: g, colBot: cDark, colTop: cMid, yMin: t.y - t.h * 0.5, yMax: t.y + t.h * 0.5 };
      });
      return mergeColoredGeometries(parts);
    };

    // Shared materials (restrained natural alpine tones + subtle sunlit translucency)
    const grassVCMat = createFloraWindSSSMaterial('#ffffff', true, '#7DA84E', 0.24, '#000000', 0.0, 0.068, 'geotopia-grass-arch-v4', 0.84);
    const stemMat = createFloraWindSSSMaterial('#2D4B26', false, '#5B803C', 0.18, '#000000', 0.0, 0.075, 'geotopia-flower-stem-v4', 0.82);
    const lupineMat = createFloraWindSSSMaterial('#ffffff', true, '#9AA8E5', 0.30, '#6878C9', 0.06, 0.075, 'geotopia-lupine-v4', 0.68);
    const paintbrushMat = createFloraWindSSSMaterial('#ffffff', true, '#CC89A0', 0.26, '#B85A7A', 0.05, 0.075, 'geotopia-paintbrush-v5', 0.68);
    const poppyYellowMat = createFloraWindSSSMaterial('#D9B24C', false, '#E8CC79', 0.30, '#D9B24C', 0.05, 0.078, 'geotopia-poppy-y-v4', 0.64);
    const poppyWhiteMat = createFloraWindSSSMaterial('#E8ECEF', false, '#F5F7F9', 0.28, '#E8ECEF', 0.04, 0.078, 'geotopia-poppy-w-v4', 0.64);
    const daisyPetalMat = createFloraWindSSSMaterial('#E8ECEF', false, '#F5F7F9', 0.26, '#E8ECEF', 0.04, 0.072, 'geotopia-daisy-p-v4', 0.66);
    const daisyCenterMat = createFloraWindSSSMaterial('#D4A63B', false, '#E8C56B', 0.22, '#D4A63B', 0.04, 0.072, 'geotopia-daisy-c-v4', 0.68);
    const pineVCMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.86,
      metalness: 0.0,
      transparent: true,
      opacity: 1.0,
      fog: false,
    });
    pineVCMat.customProgramCacheKey = () => 'geotopia-pine-lit-foliage-v1';
    pineVCMat.onBeforeCompile = (shader) => {
      shader.uniforms.uPineSunDir = { value: new THREE.Vector3(0.76, 0.52, 0.42).normalize() };
      shader.uniforms.cPineShadow = { value: new THREE.Color('#152E1E') };
      shader.uniforms.cPineSunlit = { value: new THREE.Color('#2E5730') };
      shader.uniforms.cPineHaze = { value: new THREE.Color('#5E829E') };

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          varying vec3 vPineLocalPos;
          varying vec3 vPineWorldPos;
          varying vec3 vPineWorldNormal;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vPineLocalPos = position;`
        )
        .replace(
          '#include <defaultnormal_vertex>',
          `#include <defaultnormal_vertex>
          vec3 pRawWN = objectNormal;
          #ifdef USE_INSTANCING
            pRawWN = mat3(instanceMatrix) * pRawWN;
          #endif
          pRawWN = mat3(modelMatrix) * pRawWN;
          vPineWorldNormal = length(pRawWN) > 1e-5 ? normalize(pRawWN) : vec3(0.0, 1.0, 0.0);`
        )
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
          #ifdef USE_INSTANCING
            vPineWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
          #else
            vPineWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          #endif`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec3 uPineSunDir;
          uniform vec3 cPineShadow;
          uniform vec3 cPineSunlit;
          uniform vec3 cPineHaze;
          varying vec3 vPineLocalPos;
          varying vec3 vPineWorldPos;
          varying vec3 vPineWorldNormal;
          ${noise}`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          // Subtle high-frequency needle/foliage micro-bump in lighting normal
          float pNeedleH = snoise(vPineLocalPos * 26.0) * 0.55 + snoise(vPineLocalPos * 52.0) * 0.45;
          vec3 pvpDX = dFdx(-vViewPosition);
          vec3 pvpDY = dFdy(-vViewPosition);
          vec3 pPert = pvpDX * dFdx(pNeedleH) + pvpDY * dFdy(pNeedleH);
          vec3 pBumped = normal - pPert * 0.34;
          if (length(pBumped) > 1e-5) normal = normalize(pBumped);`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float pSun = max(0.0, dot(vPineWorldNormal, normalize(uPineSunDir)));
          float pH = smoothstep(0.08, 0.92, vPineLocalPos.y);
          vec3 pLit = mix(cPineShadow, cPineSunlit, clamp(pSun * 0.78 + pH * 0.34, 0.0, 1.0));
          // Distance-from-camera alpine aerial perspective haze (#5E829E)
          float pCamDist = length(cameraPosition - vPineWorldPos);
          float pDepthHaze = smoothstep(6.4, 9.6, pCamDist);
          vec3 pCombined = mix(diffuseColor.rgb, pLit, 0.42);
          diffuseColor.rgb = mix(pCombined, cPineHaze, pDepthHaze * 0.46);`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          // Lift deep spruce shadow floor so crowns never crush to pure #000000
          float pFloorDist = length(cameraPosition - vPineWorldPos);
          float pFloorHaze = smoothstep(6.4, 9.6, pFloorDist);
          totalEmissiveRadiance += mix(cPineShadow * 0.46, cPineHaze * 0.38, pFloorHaze * 0.55);`
        );
    };
    floraDisposables.materials.push(
      grassVCMat, stemMat, lupineMat, paintbrushMat,
      poppyYellowMat, poppyWhiteMat, daisyPetalMat, daisyCenterMat, pineVCMat
    );

    // Strictly on near-camera foreground bank where getMeadowHeight(x, z) > 0.05 (z = 3.45 .. 5.25)
    const clampX = (v: number) => Math.max(-4.3, Math.min(4.3, v));
    const clampZ = (v: number) => Math.max(3.45, Math.min(5.25, v));
    const sampleBankPoint = (cx: number, cz: number, rx: number, rz: number): { x: number; z: number; y: number } => {
      let bx = clampX(cx);
      let bz = clampZ(cz);
      for (let attempt = 0; attempt < 12; attempt++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random());
        const tx = clampX(cx + Math.cos(ang) * rx * rad);
        const tz = clampZ(cz + Math.sin(ang) * rz * rad);
        const ty = getMeadowHeight(tx, tz);
        if (ty > 0.05) {
          return { x: tx, z: tz, y: ty - 0.04 };
        }
        bx = tx;
        bz = Math.max(bz, tz);
      }
      const fallbackZ = Math.max(4.4, bz);
      return { x: bx, z: fallbackZ, y: Math.max(0.05, getMeadowHeight(bx, fallbackZ)) - 0.04 };
    };
    const dummy = new THREE.Object3D();

    // Pre-compute the 9 stone anchors (7 meadow/edge + 2 new near-shoreline stones at y ~ 0.02..0.06) so grass & flowers hug every stone
    const findShoreZ = (x: number): number => {
      let bestZ = 3.55;
      let bestDiff = 999;
      for (let z = 2.85; z <= 4.15; z += 0.04) {
        const diff = Math.abs(getMeadowHeight(x, z) - 0.04);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestZ = z;
        }
      }
      return bestZ;
    };
    const stoneAnchors: Array<{ x: number; z: number; y: number; sc: number; isShore: boolean }> = [
      { x: -2.65, z: 3.92, y: 0, sc: 0.78, isShore: false },
      { x: -1.85, z: 4.18, y: 0, sc: 0.86, isShore: false },
      { x: -3.15, z: 4.65, y: 0, sc: 0.96, isShore: false },
      { x: 1.95,  z: 3.88, y: 0, sc: 0.74, isShore: false },
      { x: 2.65,  z: 4.12, y: 0, sc: 0.88, isShore: false },
      { x: 3.25,  z: 4.55, y: 0, sc: 1.02, isShore: false },
      { x: 2.95,  z: 4.88, y: 0, sc: 0.82, isShore: false },
      // 2 new weathered shoreline stones sitting partially embedded where foreground bank meets water (y ~ 0.02..0.06)
      { x: -1.18, z: findShoreZ(-1.18), y: 0, sc: 0.92, isShore: true },
      { x: 1.32,  z: findShoreZ(1.32),  y: 0, sc: 1.06, isShore: true },
    ];
    for (const st of stoneAnchors) {
      if (!st.isShore) {
        st.x += (Math.random() - 0.5) * 0.14;
        st.z += (Math.random() - 0.5) * 0.12;
      }
      const groundH = st.isShore ? Math.max(0.02, Math.min(0.06, getMeadowHeight(st.x, st.z))) : getMeadowHeight(st.x, st.z);
      st.y = groundH - 0.052; // sunk deeper so stones sit solidly embedded with grass hugging front & sides
    }

    // 4. Lush grouped foreground grass (3–5 tight tufts per clump + 5 tufts hugging every stone's base)
    const grassGeo = createArchingGrassTuftGeometry();
    floraDisposables.geometries.push(grassGeo);
    const stoneGrassCount = stoneAnchors.length * (initMobile ? 2 : 5); // 70% cut on mobile
    const grassCount = initMobile ? 336 : 1120;
    const grassInst = new THREE.InstancedMesh(grassGeo, grassVCMat, grassCount);
    const grassClusters = [
      { x: -3.3, z: 4.55, rx: 1.25, rz: 0.65 },
      { x: -2.2, z: 4.82, rx: 1.15, rz: 0.56 },
      { x: -2.8, z: 5.05, rx: 1.15, rz: 0.52 },
      { x: 2.3,  z: 4.75, rx: 1.25, rz: 0.64 },
      { x: 3.3,  z: 4.45, rx: 1.35, rz: 0.68 },
      { x: 2.9,  z: 5.02, rx: 1.18, rz: 0.54 },
      { x: 0.0,  z: 4.98, rx: 1.75, rz: 0.40 }, // kept low & sparse so lake stays wide open
    ];
    let clumpAnchor = { x: -2.6, z: 4.65 };
    for (let i = 0; i < grassCount; i++) {
      let pt: { x: number; z: number; y: number };
      let sc: number;
      if (i < stoneGrassCount) {
        // 5 tufts tightly hugging front and sides of every stone's base
        const st = stoneAnchors[Math.floor(i / 5)];
        const ang = (i % 5) * (Math.PI * 0.4) + Math.random() * 0.45;
        const rad = 0.075 + Math.random() * 0.095;
        const hx = st.x + Math.cos(ang) * rad;
        const hz = st.z + Math.sin(ang) * rad;
        const hy = Math.max(st.isShore ? 0.01 : 0.04, getMeadowHeight(hx, hz)) - 0.036;
        pt = { x: hx, z: hz, y: hy };
        sc = 0.46 + Math.random() * 0.28;
      } else if (i >= grassCount - (initMobile ? 60 : 140)) {
        const bx = -4.2 + Math.random() * 8.4;
        const bz = 5.05 + Math.random() * 0.72;
        pt = { x: bx, z: bz, y: getMeadowHeight(bx, bz) - 0.04 };
        const cornerLift = Math.abs(bx) > 1.7 ? 1.0 : 0.58;
        const leftCap = bx < 0 ? 0.80 : 1.0;
        sc = (0.44 + Math.random() * 0.38) * cornerLift * leftCap;
      } else {
        // Group 4 tufts tightly together per clump center for lush natural base spread
        if ((i - stoneGrassCount) % 4 === 0) {
          const c = grassClusters[i % grassClusters.length];
          const base = sampleBankPoint(c.x, c.z, c.rx, c.rz);
          clumpAnchor = { x: base.x, z: base.z };
        }
        const tx = clampX(clumpAnchor.x + (Math.random() - 0.5) * 0.22);
        const tz = clampZ(clumpAnchor.z + (Math.random() - 0.5) * 0.18);
        const ty = Math.max(0.05, getMeadowHeight(tx, tz)) - 0.04;
        pt = { x: tx, z: tz, y: ty };
        const nearLakeShort = Math.min(1.0, Math.max(0.58, (pt.z - 3.45) / 1.35));
        const cornerBias = Math.abs(pt.x) > 1.7 ? 1.08 : 0.66;
        const leftCap = pt.x < 0 ? 0.80 : 1.0;
        sc = (0.42 + Math.random() * 0.62) * nearLakeShort * cornerBias * leftCap;
      }
      // Subtle terrain-slope tilt so grass visibly cascades downhill toward the alpine lake
      const dhdX = (getMeadowHeight(pt.x + 0.15, pt.z) - getMeadowHeight(pt.x - 0.15, pt.z)) / 0.30;
      const dhdZ = (getMeadowHeight(pt.x, pt.z + 0.15) - getMeadowHeight(pt.x, pt.z - 0.15)) / 0.30;
      dummy.position.set(pt.x, pt.y, pt.z);
      dummy.rotation.set(
        Math.max(-0.28, Math.min(0.28, dhdZ * 0.55)) + (Math.random() - 0.5) * 0.18,
        Math.random() * Math.PI * 2,
        Math.max(-0.28, Math.min(0.28, -dhdX * 0.55)) + (Math.random() - 0.5) * 0.18
      );
      dummy.scale.set(sc * 1.12, sc * (0.85 + Math.random() * 0.30), sc * 1.12);
      dummy.updateMatrix();
      grassInst.setMatrixAt(i, dummy.matrix);
    }
    grassInst.instanceMatrix.needsUpdate = true;
    grassInst.frustumCulled = false;
    grassInst.renderOrder = 5;
    floraGroup.add(grassInst);
    floraInstancedMeshes.push({ mesh: grassInst, mat: grassVCMat, usesCustomOpacity: true });

    // Helper to scatter stem + bloom (+ optional center) strictly on near-camera foreground bank
    const scatterFlowerSpecies = (
      stemGeo: THREE.BufferGeometry,
      bloomGeo: THREE.BufferGeometry,
      bloomMat: THREE.MeshStandardMaterial,
      count: number,
      clusters: Array<{ x: number; z: number; rx: number; rz: number }>,
      sMin: number,
      sMax: number,
      centerGeo?: THREE.BufferGeometry,
      centerMat?: THREE.MeshStandardMaterial
    ) => {
      const countScaled = initMobile ? Math.max(3, Math.round(count * 0.30)) : count;
      floraDisposables.geometries.push(stemGeo, bloomGeo);
      const stems = new THREE.InstancedMesh(stemGeo, stemMat, countScaled);
      const blooms = new THREE.InstancedMesh(bloomGeo, bloomMat, countScaled);
      const centers = centerGeo && centerMat ? new THREE.InstancedMesh(centerGeo, centerMat, countScaled) : null;
      if (centerGeo) floraDisposables.geometries.push(centerGeo);

      for (let i = 0; i < countScaled; i++) {
        const c = clusters[i % clusters.length];
        const pt = sampleBankPoint(c.x, c.z, c.rx, c.rz);
        const leftCap = pt.x < 0 ? 0.82 : 1.0;
        const sc = (sMin + Math.random() * (sMax - sMin)) * leftCap;
        dummy.position.set(pt.x, pt.y, pt.z);
        dummy.rotation.set(
          (Math.random() - 0.5) * 0.14,
          Math.random() * Math.PI * 2,
          (Math.random() - 0.5) * 0.14
        );
        dummy.scale.set(sc, sc * (0.94 + Math.random() * 0.14), sc);
        dummy.updateMatrix();
        stems.setMatrixAt(i, dummy.matrix);
        blooms.setMatrixAt(i, dummy.matrix);
        centers?.setMatrixAt(i, dummy.matrix);
      }
      for (const m of [stems, blooms, centers]) {
        if (!m) continue;
        m.instanceMatrix.needsUpdate = true;
        m.frustumCulled = false;
        m.renderOrder = 6;
        floraGroup.add(m);
      }
      floraInstancedMeshes.push(
        { mesh: stems, mat: stemMat, usesCustomOpacity: true },
        { mesh: blooms, mat: bloomMat, usesCustomOpacity: true }
      );
      if (centers && centerMat) {
        floraInstancedMeshes.push({ mesh: centers, mat: centerMat, usesCustomOpacity: true });
      }
    };

    // Build boulder-hugging flower cluster centers from stoneAnchors
    const boulderFlowerPockets = stoneAnchors.map((st) => ({ x: st.x, z: st.z, rx: 0.24, rz: 0.20 }));

    // 5a. Periwinkle Lupine Spires (18 blooms: corner pockets + nestled around boulders)
    scatterFlowerSpecies(
      createStemGeo(0.35, 0.008),
      createLupineBloomGeo(),
      lupineMat,
      18,
      [
        { x: 2.35,  z: 4.55, rx: 0.44, rz: 0.28 },
        { x: 3.15,  z: 4.75, rx: 0.46, rz: 0.26 },
        { x: -2.95, z: 4.65, rx: 0.42, rz: 0.25 },
        boulderFlowerPockets[1],
        boulderFlowerPockets[5],
        boulderFlowerPockets[7],
      ],
      0.33,
      0.44
    );

    // 5b. Dusty Rose Paintbrush Tufts (11 blooms: corner pockets + stone bases)
    scatterFlowerSpecies(
      createStemGeo(0.34, 0.010),
      createPaintbrushBloomGeo(),
      paintbrushMat,
      11,
      [
        { x: -2.55, z: 4.82, rx: 0.38, rz: 0.22 },
        { x: 2.75,  z: 4.72, rx: 0.40, rz: 0.24 },
        boulderFlowerPockets[0],
        boulderFlowerPockets[2],
        boulderFlowerPockets[4],
        boulderFlowerPockets[8],
      ],
      0.31,
      0.41
    );

    // 5c. Cupped Alpine Poppies (22 total: 12 buttercup yellow + 10 warm off-white, including stone bases)
    scatterFlowerSpecies(
      createStemGeo(0.40, 0.014),
      createPoppyBloomGeo(),
      poppyYellowMat,
      12,
      [
        { x: -2.15, z: 4.75, rx: 0.48, rz: 0.28 },
        { x: 2.15,  z: 4.68, rx: 0.50, rz: 0.28 },
        boulderFlowerPockets[2],
        boulderFlowerPockets[3],
        boulderFlowerPockets[6],
        boulderFlowerPockets[7],
      ],
      0.30,
      0.41
    );
    scatterFlowerSpecies(
      createStemGeo(0.40, 0.014),
      createPoppyBloomGeo(),
      poppyWhiteMat,
      10,
      [
        { x: 2.85,  z: 4.58, rx: 0.44, rz: 0.26 },
        { x: -3.05, z: 4.70, rx: 0.42, rz: 0.24 },
        boulderFlowerPockets[1],
        boulderFlowerPockets[4],
        boulderFlowerPockets[8],
      ],
      0.30,
      0.40
    );

    // 5d. Tiny Off-White Daisies (28 low-profile flecks across corners + hugging every boulder)
    const daisyCenterGeo = new THREE.SphereGeometry(0.0085, 6, 4);
    daisyCenterGeo.scale(1.0, 0.55, 1.0);
    daisyCenterGeo.translate(0, 0.308, 0);
    scatterFlowerSpecies(
      createStemGeo(0.30, 0.008),
      createDaisyBloomGeo(),
      daisyPetalMat,
      28,
      [
        { x: -2.35, z: 4.78, rx: 0.65, rz: 0.32 },
        { x: 2.55,  z: 4.65, rx: 0.72, rz: 0.34 },
        ...boulderFlowerPockets,
      ],
      0.30,
      0.39,
      daisyCenterGeo,
      daisyCenterMat
    );

    // 6. Load 4 Distinct Organic Pine Variants + Angular Granite Stones from /models/alpine_flora.glb
    const rockVCMat = new THREE.MeshStandardMaterial({
      color: '#5E6670',
      flatShading: true,
      vertexColors: false,
      roughness: 0.90,
      metalness: 0.0,
      envMapIntensity: 0.65,
      transparent: true,
      opacity: 1.0,
      fog: false,
    });
    rockVCMat.customProgramCacheKey = () => 'geotopia-granite-stone-v3';
    rockVCMat.onBeforeCompile = (shader) => {
      shader.uniforms.cRockShadowLift = { value: new THREE.Color('#36404B') };
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec3 cRockShadowLift;`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          // Weathered alpine granite shadow floor (#36404B, darker & grounded, never crushed black)
          totalEmissiveRadiance += cRockShadowLift * 0.36;`
        );
    };
    floraDisposables.materials.push(rockVCMat);

    const normalizeGroundGeo = (srcGeo: THREE.BufferGeometry, targetHeight: number): THREE.BufferGeometry => {
      const cloned = srcGeo.clone();
      if (!cloned.attributes.normal) cloned.computeVertexNormals();
      cloned.computeBoundingBox();
      const bb = cloned.boundingBox;
      if (bb) {
        const sizeY = Math.max(0.001, bb.max.y - bb.min.y);
        const cx = (bb.min.x + bb.max.x) * 0.5;
        const cz = (bb.min.z + bb.max.z) * 0.5;
        const s = targetHeight / sizeY;
        cloned.translate(-cx, -bb.min.y, -cz);
        cloned.scale(s, s, s);
      }
      return cloned;
    };

    const floraDraco = new DRACOLoader();
    floraDraco.setDecoderPath('/draco/');
    const floraLoader = new GLTFLoader();
    floraLoader.setDRACOLoader(floraDraco);
    floraLoader.load(
      '/models/alpine_flora.glb',
      (gltf) => {
        if (isDisposed) {
          gltf.scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh) obj.geometry?.dispose();
          });
          floraDraco.dispose();
          return;
        }

        const nodeMap = new Map<string, THREE.Mesh>();
        const wanted = ['AlpinePine_Tall', 'AlpinePine_Wide', 'AlpinePine_Asym', 'AlpinePine_Young', 'AlpineRock'];
        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            const nameCand = `${obj.name} ${obj.parent?.name ?? ''}`;
            for (const w of wanted) {
              if (nameCand.includes(w) && !nodeMap.has(w)) {
                nodeMap.set(w, obj);
              }
            }
          }
        });

        // 4 separate InstancedMesh pools for organic broken forest clusters (clear visual gaps between groves!)
        const pineVariantNames = ['AlpinePine_Tall', 'AlpinePine_Wide', 'AlpinePine_Asym', 'AlpinePine_Young'];
        const groveSpecs = [
          // Cove grove A (left-center far shore, kept low with 25px+ sky clearance below "projections,")
          { xMin: -1.65, xMax: -0.65, zMin: 0.35, zMax: 0.98, hMin: 0.44, hMax: 0.66, count: 16 },
          // Foothill pocket B (small scattered trees stepping up center-left gentler slope, gap from A)
          { xMin: -0.25, xMax: 0.95,  zMin: -0.45, zMax: 0.62, hMin: 0.55, hMax: 0.95, count: 15 },
          // Junction grove pulled left onto peninsula slope masking the exact land-to-mountain seam (3 low varied pines)
          { xMin: 0.25,  xMax: 0.95,  zMin: -0.05, zMax: 0.48, hMin: 0.48, hMax: 0.72, count: 3 },
          // Dense cove grove C (right far shore near lower mountain base, clear gap from B)
          { xMin: 2.35,  xMax: 3.95,  zMin: 0.25, zMax: 1.05, hMin: 0.65, hMax: 1.38, count: 24 },
          // Upper stepped grove D (right foothill shoulder, y ~ 0.45..0.85)
          { xMin: 3.45,  xMax: 5.85,  zMin: -0.95, zMax: 0.35, hMin: 0.60, hMax: 1.25, count: 22 },
          // Far-right forest edge transition E
          { xMin: 4.55,  xMax: 6.85,  zMin: -1.55, zMax: -0.25, hMin: 0.55, hMax: 1.05, count: 13 },
        ];

        const variantBuckets: Array<Array<{ x: number; y: number; z: number; sx: number; sy: number; sz: number; rx: number; ry: number; rz: number; tint: THREE.Color }>> = [
          [], [], [], [],
        ];
        const cTintA = new THREE.Color('#BCD1BC');
        const cTintB = new THREE.Color('#FFFFFF');

        for (const g of groveSpecs) {
          const gCount = initMobile ? Math.max(2, Math.round(g.count * 0.30)) : g.count;
          for (let k = 0; k < gCount; k++) {
            let px = g.xMin + Math.random() * (g.xMax - g.xMin);
            let pz = g.zMin + Math.random() * (g.zMax - g.zMin);
            let pyRaw = getMeadowHeight(px, pz);
            for (let attempt = 0; attempt < 8 && (pyRaw < 0.06 || pyRaw > 0.88); attempt++) {
              px = g.xMin + Math.random() * (g.xMax - g.xMin);
              pz = g.zMin + Math.random() * (g.zMax - g.zMin);
              pyRaw = getMeadowHeight(px, pz);
            }
            if (pyRaw < 0.05) continue;
            const py = pyRaw - 0.04;
            const vIdx = pyRaw > 0.52
              ? (Math.random() < 0.45 ? 3 : (Math.random() < 0.6 ? 2 : 0)) // smaller/wind-sculpted higher up
              : Math.floor(Math.random() * 4);
            // Lower leftmost peninsula pines (0.82x Y-scale) so clean sky/haze clears "projections,"
            const leftTextClear = px < -1.25 ? 0.82 : 1.0;
            const sy = (g.hMin + Math.random() * (g.hMax - g.hMin)) * leftTextClear;
            const sxz = 0.75 + Math.random() * 0.50; // 0.75x - 1.25x crown width
            variantBuckets[vIdx].push({
              x: px, y: py, z: pz,
              sx: sxz, sy, sz: sxz * (0.88 + Math.random() * 0.24),
              rx: (Math.random() - 0.5) * 0.08,
              ry: Math.random() * Math.PI * 2,
              rz: (Math.random() - 0.5) * 0.08,
              tint: cTintA.clone().lerp(cTintB, Math.random()),
            });
          }
        }

        for (let vIdx = 0; vIdx < pineVariantNames.length; vIdx++) {
          const name = pineVariantNames[vIdx];
          const src = nodeMap.get(name);
          const bucket = variantBuckets[vIdx];
          if (!src || bucket.length === 0) continue;
          const pGeo = normalizeGroundGeo(src.geometry, 1.0);
          floraDisposables.geometries.push(pGeo);
          const inst = new THREE.InstancedMesh(pGeo, pineVCMat, bucket.length);
          for (let i = 0; i < bucket.length; i++) {
            const b = bucket[i];
            dummy.position.set(b.x, b.y, b.z);
            dummy.rotation.set(b.rx, b.ry, b.rz);
            dummy.scale.set(b.sx, b.sy, b.sz);
            dummy.updateMatrix();
            inst.setMatrixAt(i, dummy.matrix);
            inst.setColorAt(i, b.tint);
          }
          inst.instanceMatrix.needsUpdate = true;
          if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
          inst.frustumCulled = false;
          inst.renderOrder = 4;
          floraGroup.add(inst);
          floraInstancedMeshes.push({ mesh: inst, mat: pineVCMat, usesCustomOpacity: false });
        }

        // Small natural alpine granite stones (9 instances from stoneAnchors, 2 right on the shoreline, sunk 20% deeper)
        const rockSrc = nodeMap.get('AlpineRock');
        if (rockSrc) {
          const rGeo = normalizeGroundGeo(rockSrc.geometry, 0.095);
          floraDisposables.geometries.push(rGeo);
          const rocks = new THREE.InstancedMesh(rGeo, rockVCMat, stoneAnchors.length);
          for (let i = 0; i < stoneAnchors.length; i++) {
            const st = stoneAnchors[i];
            dummy.position.set(st.x, st.y, st.z);
            dummy.rotation.set((Math.random() - 0.5) * 0.16, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.16);
            dummy.scale.set(st.sc * (0.95 + Math.random() * 0.28), st.sc * (0.64 + Math.random() * 0.20), st.sc);
            dummy.updateMatrix();
            rocks.setMatrixAt(i, dummy.matrix);
          }
          rocks.instanceMatrix.needsUpdate = true;
          rocks.frustumCulled = false;
          rocks.renderOrder = 4;
          floraGroup.add(rocks);
          floraInstancedMeshes.push({ mesh: rocks, mat: rockVCMat, usesCustomOpacity: false });
        }
        precompileAllShaders();

        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            const ms = Array.isArray(obj.material) ? obj.material : [obj.material];
            ms.forEach((m) => m?.dispose());
          }
        });
        floraDraco.dispose();
      },
      undefined,
      (err) => {
        console.error('[GeoTopia] Failed to load/decode /models/alpine_flora.glb:', err);
        floraDraco.dispose();
      }
    );

    // --- 7. Inter-Ridge Low-Altitude Valley Fog Planes (#D8EEF8) ---
    const valleyFogTexture = createValleyFogTexture();
    const valleyFogGeo = new THREE.PlaneGeometry(11, 3.2);
    const valleyFogPlanes: Array<{
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      baseX: number;
      baseY: number;
      baseOpacity: number;
      parallax: number;
      driftSpeed: number;
    }> = [];
    const fogSpecs = [
      { x: -3.2, y: 0.15, z: -2.4, opacity: 0.20, parallax: 2.8, speed: 0.16, scale: 1.0 },
      { x: 2.9, y: 0.32, z: -4.2, opacity: 0.22, parallax: 2.2, speed: -0.14, scale: 1.15 },
      { x: -1.6, y: 0.48, z: -5.8, opacity: 0.24, parallax: 1.6, speed: 0.12, scale: 1.3 },
      { x: 1.5, y: 0.65, z: -9.4, opacity: 0.25, parallax: 1.1, speed: -0.10, scale: 1.55 },
      // Low soft valley mist veil across bottom center masking base seam (#CFE6F5)
      { x: 0.0, y: -0.22, z: 1.62, opacity: 0.22, parallax: 0.55, speed: 0.05, scale: 1.55 },
    ];
    for (const s of fogSpecs) {
      const mat = new THREE.MeshBasicMaterial({
        map: valleyFogTexture,
        color: s.z > 0 ? 0xcfe6f5 : 0xd8eef8,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const p = new THREE.Mesh(valleyFogGeo, mat);
      p.position.set(s.x, s.y, s.z);
      p.scale.setScalar(s.scale);
      p.visible = false;
      p.renderOrder = 3;
      scene.add(p);
      valleyFogPlanes.push({ mesh: p, mat, baseX: s.x, baseY: s.y, baseOpacity: s.opacity, parallax: s.parallax, driftSpeed: s.speed });
    }

    // --- 8. Multi-Depth Scroll-Synced White Clouds ---
    const cloudTexture = createCloudTexture();
    const cloudGeo = new THREE.PlaneGeometry(5.6, 2.8);
    const clouds: Array<{
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      baseX: number;
      baseY: number;
      baseOpacity: number;
      parallax: number;
      driftSpeed: number;
    }> = [];
    const cloudSpecs = [
      // 4 soft translucent sunlit mid-altitude clouds drifting behind shoulders & across distant valley
      { x: -5.8, y: 3.6, z: -13.5, scale: 1.9,  opacity: 0.34, parallax: 1.8, speed: 0.12 },
      { x: 4.6,  y: 3.9, z: -14.2, scale: 2.05, opacity: 0.32, parallax: 1.6, speed: 0.10 },
      { x: -1.8, y: 2.7, z: -9.2,  scale: 1.45, opacity: 0.30, parallax: 3.2, speed: 0.17 },
      { x: 5.2,  y: 2.9, z: -9.8,  scale: 1.55, opacity: 0.28, parallax: 2.8, speed: 0.14 },
    ];
    for (const c of cloudSpecs) {
      const mat = new THREE.MeshBasicMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        fog: false,
      });
      const m = new THREE.Mesh(cloudGeo, mat);
      m.position.set(c.x, c.y, c.z);
      m.scale.set(c.scale, c.scale * 0.72, 1);
      m.visible = false;
      m.renderOrder = 2;
      scene.add(m);
      clouds.push({ mesh: m, mat, baseX: c.x, baseY: c.y, baseOpacity: c.opacity, parallax: c.parallax, driftSpeed: c.speed });
    }

    // --- 9. Cloud-Coupled Volumetric God Rays (4 diagonal upper-right sunbeams) ---
    const godRayGeo = new THREE.PlaneGeometry(1.9, 9.2);
    const godRays: Array<{ mesh: THREE.Mesh; mat: THREE.ShaderMaterial; baseOpacity: number; phase: number }> = [];
    const raySpecs = [
      { x: 2.0, y: 2.5, z: -3.8, rotZ: -0.46, opacity: 0.13, phase: 0.0 },
      { x: 3.3, y: 2.7, z: -4.4, rotZ: -0.42, opacity: 0.11, phase: 1.4 },
      { x: 0.8, y: 2.4, z: -5.0, rotZ: -0.50, opacity: 0.10, phase: 2.6 },
      { x: 4.5, y: 2.6, z: -5.6, rotZ: -0.39, opacity: 0.10, phase: 3.8 },
    ];
    for (const r of raySpecs) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: godRayVertexShader,
        fragmentShader: godRayFragmentShader,
        uniforms: { uOpacity: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: true,
        fog: false,
        side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(godRayGeo, mat);
      m.position.set(r.x, r.y, r.z);
      m.rotation.z = r.rotZ;
      m.visible = false;
      m.renderOrder = -2;
      scene.add(m);
      godRays.push({ mesh: m, mat, baseOpacity: r.opacity, phase: r.phase });
    }

    // --- 10. Aesthetic Off-Center Partial Rainbow (rises from right valley mist toward upper-left sky) ---
    const rainbowGeo = new THREE.PlaneGeometry(30.0, 16.5);
    const rainbowMat = new THREE.ShaderMaterial({
      vertexShader: rainbowVertexShader,
      fragmentShader: rainbowFragmentShader,
      uniforms: { uOpacity: { value: 0 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
    });
    const rainbow = new THREE.Mesh(rainbowGeo, rainbowMat);
    rainbow.position.set(2.8, -1.2, -13.8);
    rainbow.rotation.z = 0.22;
    rainbow.visible = false;
    rainbow.renderOrder = -1;
    scene.add(rainbow);

    // --- 10b. Cascading Alpine Waterfall + Base Mist Sprite (offset +0.11 outside surface, polygonOffset) ---
    const waterfallGeo = new THREE.PlaneGeometry(1.0, 1.0, 6, 20);
    const wfPos = waterfallGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < wfPos.count; i++) {
      const u = wfPos.getX(i) + 0.5; // 0..1 across width
      const v = wfPos.getY(i) + 0.5; // 0..1 bottom..top
      const tDrop = 1.0 - v; // 0 at snowline lip -> 1 at plunge pool base
      const halfW = (0.025 + Math.pow(tDrop, 0.9) * 0.085) * (u * 2.0 - 1.0);
      const cx = 0.36 + tDrop * 0.38 + Math.sin(tDrop * 4.8) * 0.025;
      const cy = 1.08 - tDrop * 1.28;
      // Offset cleanly outward (+0.11) along front-right horn slope to eliminate Z-fighting dashes
      const cz = 1.18 + Math.pow(tDrop, 0.85) * 0.82 + Math.sin(tDrop * Math.PI) * 0.10;
      wfPos.setXYZ(i, cx + halfW, cy, cz);
    }
    waterfallGeo.computeVertexNormals();
    const waterfallMat = new THREE.ShaderMaterial({
      vertexShader: waterfallVertexShader,
      fragmentShader: waterfallFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      side: THREE.DoubleSide,
    });
    const waterfallMesh = new THREE.Mesh(waterfallGeo, waterfallMat);
    waterfallMesh.visible = false;
    waterfallMesh.renderOrder = 3;
    scene.add(waterfallMesh);

    const waterfallMistMat = new THREE.SpriteMaterial({
      map: snowTexture,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const waterfallMist = new THREE.Sprite(waterfallMistMat);
    waterfallMist.position.set(0.74, -0.20, 2.04);
    waterfallMist.scale.set(0.78, 0.48, 1);
    waterfallMist.visible = false;
    waterfallMist.renderOrder = 4;
    scene.add(waterfallMist);

    // --- 11. Summit Snow-Dust -> Volcanic Ash Continuity (~60 particles) ---
    const snowDustCount = 60;
    const snowDustGeo = new THREE.BufferGeometry();
    const snowDustPos = new Float32Array(snowDustCount * 3);
    const snowDustSeed = new Float32Array(snowDustCount);
    const snowDustSpeed = new Float32Array(snowDustCount);
    for (let i = 0; i < snowDustCount; i++) {
      snowDustPos[i * 3 + 0] = -0.3 + Math.random() * 2.2;
      snowDustPos[i * 3 + 1] = 1.45 + Math.random() * 1.1;
      snowDustPos[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
      snowDustSeed[i] = Math.random() * Math.PI * 2;
      snowDustSpeed[i] = 0.0022 + Math.random() * 0.0034; // ~70% slower lazy spindrift
    }
    snowDustGeo.setAttribute('position', new THREE.BufferAttribute(snowDustPos, 3));
    const snowDustMat = new THREE.PointsMaterial({
      map: snowTexture,
      color: 0xe2f1fa,
      size: 0.11,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const snowDust = new THREE.Points(snowDustGeo, snowDustMat);
    snowDust.visible = false;
    scene.add(snowDust);

    // --- 12. Distant Soaring Birds (5 tiny silhouettes gliding across valley gap) ---
    const birdsGroup = new THREE.Group();
    birdsGroup.visible = false;
    scene.add(birdsGroup);

    const birdMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([0, 0, 0, 0.11, 0.025, 0.01, 0.06, -0.01, -0.03]), 3)
    );
    const birds: Array<{
      group: THREE.Group;
      leftWing: THREE.Mesh;
      rightWing: THREE.Mesh;
      baseX: number;
      baseY: number;
      baseZ: number;
      speed: number;
      phase: number;
    }> = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group();
      const leftWing = new THREE.Mesh(wingGeo, birdMat);
      const rightWing = new THREE.Mesh(wingGeo, birdMat);
      leftWing.scale.x = -1;
      g.add(leftWing, rightWing);
      const bx = -1.9 + i * 0.85;
      const by = 2.65 + (i % 2) * 0.28 + (i === 2 ? 0.18 : 0.0);
      const bz = -6.6 - i * 0.42;
      g.position.set(bx, by, bz);
      g.scale.setScalar(0.72 + (i % 2) * 0.18);
      birdsGroup.add(g);
      birds.push({ group: g, leftWing, rightWing, baseX: bx, baseY: by, baseZ: bz, speed: 0.18 + i * 0.03, phase: i * 1.4 });
    }

    // --- Existing Phase 2/3 Weather Particles ---
    const particlesCount = 1000;
    const particlesGeometry = new THREE.BufferGeometry();
    const posArray = new Float32Array(particlesCount * 3);
    const randomArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 15;
      randomArray[i] = Math.random();
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('aRandom', new THREE.BufferAttribute(randomArray, 3));
    const particlesMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uTime: material.uniforms.uTime,
        uPhase: material.uniforms.uPhase,
        uWeatherOpacity: { value: 0.0 },
      },
      transparent: true,
      depthWrite: false,
    });
    // --- Phase 2 Diagonal Valley Cloud-Inversion River (22 billowing planes behind FG ridge) ---
    const riverCount = 22;
    const riverGeo = new THREE.PlaneGeometry(1, 1);
    const cloudRiver: Array<{
      mesh: THREE.Mesh;
      mat: THREE.ShaderMaterial;
      baseX: number;
      baseY: number;
      z: number;
      scaleX: number;
      scaleY: number;
      parallax: number;
      baseOpacity: number;
    }> = [];
    for (let i = 0; i < riverCount; i++) {
      const u = i / (riverCount - 1); // 0..1 left -> right
      const baseX = -9.0 + u * 18.0 + (Math.random() - 0.5) * 0.9;
      // Diagonal sweep from mid-left (y ≈ 0.5) down toward lower-right (y ≈ -2.0)
      const baseY = 0.5 - u * 2.5 + (Math.random() - 0.5) * 0.35;
      const z = 0.72 + (i % 3) * 0.32 + Math.random() * 0.15; // strictly between massif base & FG ridge
      const scaleX = 2.8 + Math.random() * 1.9;
      const scaleY = 1.45 + Math.random() * 0.85;
      const seed = Math.random();
      const mat = new THREE.ShaderMaterial({
        vertexShader: cloudRiverVertexShader,
        fragmentShader: cloudRiverFragmentShader,
        uniforms: {
          uMap: { value: snowTexture },
          uOpacity: { value: 0 },
          uSeed: { value: seed },
          uTime: { value: 0 },
        },
        transparent: true,
        blending: THREE.NormalBlending,
        depthWrite: false,
        fog: false,
      });
      const cm = new THREE.Mesh(riverGeo, mat);
      cm.position.set(baseX, baseY, z);
      cm.scale.set(scaleX, scaleY, 1);
      cm.visible = false;
      cm.renderOrder = 2;
      scene.add(cm);
      cloudRiver.push({
        mesh: cm,
        mat,
        baseX,
        baseY,
        z,
        scaleX,
        scaleY,
        parallax: 1.2 + (z - 0.7) * 2.4, // near puffs move faster
        baseOpacity: 0.58 + Math.random() * 0.20,
      });
    }

    // --- Phase 2 Smooth Bottom-Left Foreground Pine-Slate Ridge (#0D1D22, no right-end spike) ---
    const fgDawnGeo = new THREE.PlaneGeometry(11.5, 2.8, 72, 10);
    const fgdPos = fgDawnGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < fgdPos.count; i++) {
      const x = fgdPos.getX(i); // -5.75..+5.75
      const y = fgdPos.getY(i);
      const u = (x + 5.75) / 11.5; // 0 (left) -> 1 (center-right)
      const v = (y + 1.4) / 2.8;   // 0 (bottom) -> 1 (crest)
      // Gentle natural slope tapering smoothly below bottom viewport edge before reaching center
      const taperRight = 1.0 - smoothstep(0.0, 0.88, u);
      const gentleRoll =
        (Math.sin(u * 9.2 + 0.5) * 0.14 + Math.sin(u * 21.0 + 1.2) * 0.06) * taperRight;
      const coniferSubtle =
        (Math.max(0, Math.sin(u * 78.0)) * 0.04 + Math.max(0, Math.sin(u * 131.0 + 1.7)) * 0.025) *
        Math.pow(v, 2.2) *
        Math.pow(taperRight, 1.4);
      const crestH = -0.82 + (taperRight * taperRight) * 2.18 + gentleRoll + coniferSubtle;
      const finalY = v < 0.08 ? -4.5 : -0.95 + v * (crestH + 0.95);
      fgdPos.setY(i, finalY);
      fgdPos.setZ(i, (1.0 - v) * 0.25);
    }
    fgDawnGeo.computeVertexNormals();
    const fgDawnMat = new THREE.ShaderMaterial({
      vertexShader: fgDawnRidgeVertexShader,
      fragmentShader: fgDawnRidgeFragmentShader,
      uniforms: { uOpacity: { value: 0 } },
      transparent: true,
      fog: false,
    });
    const fgDawnRidge = new THREE.Mesh(fgDawnGeo, fgDawnMat);
    fgDawnRidge.position.set(-4.2, -1.6, 2.12);
    fgDawnRidge.visible = false;
    fgDawnRidge.renderOrder = 4;
    scene.add(fgDawnRidge);

    // --- Phase 2 Single GPU-Animated InstancedMesh for 3D Sakura Petals (100 petals, 1 draw call, 0 CPU loop) ---
    const sakuraCount = 100;
    const sakuraGeo = new THREE.BufferGeometry();
    // 4-triangle elongated, subtly cupped oval/diamond petal (~0.10 x 0.06 world units)
    const petalVerts = new Float32Array([
      0.000, -0.050,  0.004, // 0 stem base
     -0.028, -0.004, -0.006, // 1 mid-left
      0.000,  0.000,  0.007, // 2 center spine
      0.028, -0.004, -0.006, // 3 mid-right
     -0.018,  0.048, -0.004, // 4 tip-left
      0.018,  0.048, -0.004, // 5 tip-right
    ]);
    sakuraGeo.setAttribute('position', new THREE.BufferAttribute(petalVerts, 3));
    sakuraGeo.setIndex([0, 2, 1, 0, 3, 2, 1, 2, 4, 2, 3, 5]);
    sakuraGeo.computeVertexNormals();

    const sakuraOffsets = new Float32Array(sakuraCount * 3);
    const sakuraSeeds = new Float32Array(sakuraCount * 4);
    for (let i = 0; i < sakuraCount; i++) {
      const isNear = i >= 75; // ~25% closer to camera with 1.8x scale for 3D parallax
      sakuraOffsets[i * 3 + 0] = (Math.random() - 0.5) * 12.8;
      sakuraOffsets[i * 3 + 1] = -1.6 + Math.random() * 6.2;
      sakuraOffsets[i * 3 + 2] = isNear ? 2.2 + Math.random() * 1.45 : -0.8 + Math.random() * 2.4;
      sakuraSeeds[i * 4 + 0] = 1.6 + Math.random() * 1.5; // speed
      sakuraSeeds[i * 4 + 1] = Math.random() * Math.PI * 2; // phase
      sakuraSeeds[i * 4 + 2] = (isNear ? 1.35 : 1.0) * (0.78 + Math.random() * 0.44); // scale
      sakuraSeeds[i * 4 + 3] = Math.random(); // colorMix
    }
    sakuraGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(sakuraOffsets, 3));
    sakuraGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(sakuraSeeds, 4));

    const sakuraMat = new THREE.ShaderMaterial({
      vertexShader: sakuraInstVertexShader,
      fragmentShader: sakuraInstFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
      },
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      fog: false,
    });
    const sakuraInst = new THREE.InstancedMesh(sakuraGeo, sakuraMat, sakuraCount);
    const identityMat = new THREE.Matrix4();
    for (let i = 0; i < sakuraCount; i++) {
      sakuraInst.setMatrixAt(i, identityMat);
    }
    sakuraInst.instanceMatrix.needsUpdate = true;
    sakuraInst.frustumCulled = false;
    sakuraInst.visible = false;
    sakuraInst.renderOrder = 5;
    scene.add(sakuraInst);

    // --- Phase 3 Procedural Crescent Moon (1.55x larger, higher in upper-left indigo sky) ---
    const moonGeo = new THREE.PlaneGeometry(4.03, 4.03);
    const moonMat = new THREE.ShaderMaterial({
      vertexShader: moonVertexShader,
      fragmentShader: moonFragmentShader,
      uniforms: { uOpacity: { value: 0 } },
      transparent: true,
      depthWrite: false,
      fog: false,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.set(-0.8, 5.2, -16.0); // open upper-center-left sky clear of text & plume
    moonMesh.visible = false;
    moonMesh.renderOrder = -3;
    scene.add(moonMesh);

    // --- Phase 1 & Phase 3 Uniform Spherical Starfield (3,400 crisp 1–2px stars, zero horizon pile-up) ---
    const starCount = 3400;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starSeeds = new Float32Array(starCount);
    const starColors = new Float32Array(starCount * 3);
    const starDpr = getCappedDpr();
    for (let i = 0; i < starCount; i++) {
      const r = 42 + Math.random() * 4;
      // Uniform spherical sampling over upper sky dome: phi in [0.04, PI*0.48], theta in [0, 2*PI]
      const sinPhiMin = Math.sin(0.04);
      const sinPhiMax = Math.sin(Math.PI * 0.48);
      const sinPhi = sinPhiMin + Math.random() * (sinPhiMax - sinPhiMin);
      const phi = Math.asin(sinPhi); // strictly above horizon, NEVER clamped to a straight line
      const theta = Math.random() * Math.PI * 2;
      const cosPhi = Math.cos(phi);
      starPositions[i * 3 + 0] = Math.cos(theta) * cosPhi * r;
      starPositions[i * 3 + 1] = Math.sin(phi) * r;
      starPositions[i * 3 + 2] = Math.sin(theta) * cosPhi * r;
      const mag = Math.pow(Math.random(), 2.4);
      starSizes[i] = Math.min(2.2, (0.95 + mag * 1.25) * starDpr);
      starSeeds[i] = Math.random();
      const tint = Math.random();
      if (tint < 0.35) {
        starColors[i * 3 + 0] = 0.78; starColors[i * 3 + 1] = 0.86; starColors[i * 3 + 2] = 1.00; // cool blue-white
      } else if (tint < 0.72) {
        starColors[i * 3 + 0] = 0.96; starColors[i * 3 + 1] = 0.97; starColors[i * 3 + 2] = 1.00; // crisp white
      } else {
        starColors[i * 3 + 0] = 1.00; starColors[i * 3 + 1] = 0.90; starColors[i * 3 + 2] = 0.78; // warm amber-white
      }
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute('aSeed', new THREE.BufferAttribute(starSeeds, 1));
    starGeo.setAttribute('aColor', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    starPoints.frustumCulled = false; // always rendered in both main sky & Reflector virtual camera
    starPoints.visible = false;
    starPoints.renderOrder = -4;
    scene.add(starPoints);

    // --- Phase 3 Layered Volcanic Night Environment (strictly gated 0.66 -> 0.76, ZERO bleed into Phase 2) ---
    // Thin translucent low-lying volcanic haze tucked strictly in the distant crease behind foothills (opacity 0.14 max)
    const duskHazeGeo = new THREE.PlaneGeometry(24.0, 1.5);
    const duskHazeMat = new THREE.MeshBasicMaterial({
      map: valleyFogTexture,
      color: 0x5a4048,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false,
    });
    const duskHaze = new THREE.Mesh(duskHazeGeo, duskHazeMat);
    duskHaze.position.set(1.2, 0.30, -3.8);
    duskHaze.visible = false;
    duskHaze.renderOrder = 2;
    scene.add(duskHaze);

    // Keep legacy fgRidgeMid / fgRidgeFront hidden (replaced by real displaced VolcanicGround + caldera ridges)
    const fgRidgeMidGeo = createRidgeGeometry(18.0, 1.45, 5.4);
    const fgRidgeMidMat = new THREE.MeshBasicMaterial({ color: 0x151417, transparent: true, opacity: 0, fog: false });
    const fgRidgeMid = new THREE.Mesh(fgRidgeMidGeo, fgRidgeMidMat);
    fgRidgeMid.visible = false;
    scene.add(fgRidgeMid);

    const fgRidgeFrontGeo = new THREE.PlaneGeometry(1, 1);
    const fgRidgeFrontMat = new THREE.MeshBasicMaterial({ color: 0x1a1b20, transparent: true, opacity: 0, fog: false });
    const fgRidgeFront = new THREE.Mesh(fgRidgeFrontGeo, fgRidgeFrontMat);
    fgRidgeFront.visible = false;
    scene.add(fgRidgeFront);

    // 1. Displaced 96x96 VolcanicGround terrain (Raised Basalt Apron Around Volcano + Fractured Foreground Basalt Valley)
    const getVolcanicHeight = (x: number, z: number): number => {
      // Broad dark-basalt foothill apron directly around & beneath hero volcano (2.67, -0.15) so lower flanks plunge solidly into ground
      const dxV = x - 2.67;
      const dzV = z + 0.15;
      const volcApron = 0.68 * Math.exp(-((dxV * dxV) / (3.45 * 3.45) + (dzV * dzV) / (2.55 * 2.55)));
      const flankRight = 0.42 * Math.exp(-(((x - 5.2) * (x - 5.2)) / (2.6 * 2.6) + ((z - 0.35) * (z - 0.35)) / (2.1 * 2.1)));
      const flankRearL = 0.28 * Math.exp(-(((x - 0.15) * (x - 0.15)) / (2.2 * 2.2) + ((z + 0.85) * (z + 0.85)) / (1.85 * 1.85)));
      // Keep left clearing low and moody behind Act 3 text
      const leftLow = smoothstep(-0.2, -4.2, x) * -0.10;
      const fgSlope = smoothstep(2.6, 6.4, z) * -0.05;
      // Non-periodic multi-directional hash/crag relief (eliminates parallel sine-wave ocean ripples)
      const h1 = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
      const cellRough = (h1 - Math.floor(h1) - 0.5) * 0.032;
      const patchA = Math.sin(x * 1.9 + Math.cos(z * 2.1) * 1.4) * Math.cos(z * 2.3 - Math.sin(x * 1.7) * 1.2) * 0.045;
      const patchB = Math.abs(Math.sin(x * 4.7 - z * 3.9 + Math.sin(x * 2.9))) * 0.028;
      return -0.22 + volcApron + flankRight + flankRearL + leftLow + fgSlope + patchA + patchB + cellRough;
    };

    const volcGroundGeo = new THREE.PlaneGeometry(28.0, 11.4, 96, 96);
    volcGroundGeo.rotateX(-Math.PI / 2); // local z = -5.7..+5.7 -> shifted +1.2 to world z = -4.5..+6.9
    const vgPos = volcGroundGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < vgPos.count; i++) {
      const vx = vgPos.getX(i);
      const wz = vgPos.getZ(i) + 1.2;
      const isFrontSkirt = vgPos.getZ(i) > 5.45;
      vgPos.setY(i, isFrontSkirt ? -3.8 : getVolcanicHeight(vx, wz));
    }
    volcGroundGeo.computeVertexNormals();

    const volcGroundUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uVentPos: { value: new THREE.Vector3(2.57, 1.35, 0.25) },
      uOutflowPos: { value: new THREE.Vector3(2.95, 0.28, 2.35) },
      uVolcCenter: { value: new THREE.Vector2(2.67, -0.15) },
      uIsMobile: { value: initMobile ? 1.0 : 0.0 },
    };
    const volcGroundMat = new THREE.MeshStandardMaterial({
      color: '#1E232B',
      roughness: 0.96,
      metalness: 0.0,
      transparent: true,
      opacity: 1.0,
      depthWrite: true,
      fog: false,
      side: THREE.DoubleSide,
    });
    volcGroundMat.customProgramCacheKey = () => 'geotopia-volcanic-ground-v6';
    volcGroundMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = volcGroundUniforms.uTime;
      shader.uniforms.uOpacity = volcGroundUniforms.uOpacity;
      shader.uniforms.uVentPos = volcGroundUniforms.uVentPos;
      shader.uniforms.uOutflowPos = volcGroundUniforms.uOutflowPos;
      shader.uniforms.uVolcCenter = volcGroundUniforms.uVolcCenter;
      shader.uniforms.uIsMobile = volcGroundUniforms.uIsMobile;

      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vVgWorldPos;\nvarying vec3 vVgWorldNorm;`)
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
          vVgWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vVgWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uVentPos;
          uniform vec3 uOutflowPos;
          uniform vec2 uVolcCenter;
          uniform float uIsMobile;
          varying vec3 vVgWorldPos;
          varying vec3 vVgWorldNorm;
          ${noise}
          vec2 vgHash22(vec2 p) {
            p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
            return fract(sin(p) * 43758.5453123);
          }
          // Fast cellular Voronoi fracture distance (edge dist f2 - f1) for broken volcanic basalt & aa rubble
          float vgVoronoiEdge(vec2 x) {
            vec2 n = floor(x);
            vec2 f = fract(x);
            float md1 = 8.0;
            float md2 = 8.0;
            for (int j = -1; j <= 1; j++) {
              for (int i = -1; i <= 1; i++) {
                vec2 g = vec2(float(i), float(j));
                vec2 o = vgHash22(n + g);
                vec2 r = g + o - f;
                float d = dot(r, r);
                if (d < md1) { md2 = md1; md1 = d; }
                else if (d < md2) { md2 = d; }
              }
            }
            return sqrt(md2) - sqrt(md1);
          }`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          if (uOpacity <= 0.004) discard;
          diffuseColor.a *= uOpacity;

          // High-frequency sharp angular Voronoi fractured basalt + dry granular ash (cap octaves on mobile)
          float vCellA = vgVoronoiEdge(vVgWorldPos.xz * 2.85 + vec2(0.4, -1.2));
          float vCellB = uIsMobile > 0.5 ? vCellA : vgVoronoiEdge(vVgWorldPos.xz * 6.40 + vec2(-2.1, 3.7));
          float vCrackEdge = (1.0 - smoothstep(0.03, 0.22, vCellA)) * 0.65 + (1.0 - smoothstep(0.04, 0.26, vCellB)) * 0.35;
          float vFine = snoise(vVgWorldPos * 20.0) * 0.5 + 0.5;
          float vGrain = uIsMobile > 0.5 ? vFine : (snoise(vVgWorldPos * 42.0) * 0.5 + 0.5);

          vec3 cCrev   = pow(vec3(0.055, 0.063, 0.082), vec3(2.2)); // #0E1015 fractured cracks
          vec3 cAshMat = pow(vec3(0.098, 0.102, 0.125), vec3(2.2)); // #191A20 dry granular ash
          vec3 cBasRid = pow(vec3(0.145, 0.157, 0.188), vec3(2.2)); // #252830 broken basalt blocks
          vec3 cTalus  = pow(vec3(0.075, 0.078, 0.098), vec3(2.2)); // dark ash/talus apron blending cone base

          vec3 gCol = mix(cAshMat, cBasRid, smoothstep(0.32, 0.78, vFine * 0.62 + vGrain * 0.38));
          gCol = mix(gCol, cCrev, clamp(vCrackEdge * 0.78, 0.0, 0.78));

          // Smooth talus/ash apron gradient seamlessly blending lower-left cone skirt into floor
          float dVolcA = length(vVgWorldPos.xz - uVolcCenter);
          float talusMask = (1.0 - smoothstep(2.45, 3.95, dVolcA)) * (1.0 - smoothstep(1.8, 4.6, vVgWorldPos.x));
          gCol = mix(gCol, cTalus, talusMask * 0.62);

          // Dark contact-shadow rings grounding the 3 deeply embedded corner outcrops
          float csL = smoothstep(0.30, 0.96, length(vVgWorldPos.xz - vec2(-2.85, 2.95)));
          float csR1 = smoothstep(0.32, 1.02, length(vVgWorldPos.xz - vec2(2.88, 2.88)));
          float csR2 = smoothstep(0.28, 0.88, length(vVgWorldPos.xz - vec2(2.28, 3.68)));
          gCol *= mix(0.28, 1.0, min(csL, min(csR1, csR2)));

          // Subtle bottom 5% dark vignette into #071A2B
          float botVig = smoothstep(5.3, 6.25, vVgWorldPos.z);
          gCol = mix(gCol, pow(vec3(0.027, 0.102, 0.169), vec3(2.2)), botVig * 0.78);
          diffuseColor.rgb = gCol;`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
          // Strictly dry, ultra-matte volcanic ash & fractured basalt (0.96-0.99, zero broad glossy sheen)
          float rGrain = snoise(vVgWorldPos * 34.0) * 0.5 + 0.5;
          roughnessFactor = mix(0.96, 0.99, rGrain);`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          // Sharp cellular basalt fracture edges + granular aa rubble bump (skip secondary taps on mobile)
          float vc1 = vgVoronoiEdge(vVgWorldPos.xz * 2.85 + vec2(0.4, -1.2));
          float vc2 = uIsMobile > 0.5 ? vc1 : vgVoronoiEdge(vVgWorldPos.xz * 6.40 + vec2(-2.1, 3.7));
          float vgH = smoothstep(0.02, 0.24, vc1) * 0.50 + smoothstep(0.03, 0.28, vc2) * 0.28 + (uIsMobile > 0.5 ? 0.0 : snoise(vVgWorldPos * 36.0) * 0.22);
          vec3 vgpDX = dFdx(-vViewPosition);
          vec3 vgpDY = dFdy(-vViewPosition);
          vec3 vgpPert = vgpDX * dFdx(vgH) + vgpDY * dFdy(vgH);
          vec3 vgpN = normal - vgpPert * 1.15;
          if (length(vgpN) > 1e-5) normal = normalize(vgpN);`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          // Mask out ALL ground fissures directly beneath volcano rim AND underneath all foreground boulders
          float distToVolc = length(vVgWorldPos.xz - uVolcCenter);
          float outsideVolcRim = smoothstep(3.02, 3.36, distToVolc);
          float clrL  = smoothstep(0.55, 0.88, length(vVgWorldPos.xz - vec2(-2.85, 2.95)));
          float clrR1 = smoothstep(0.58, 0.92, length(vVgWorldPos.xz - vec2(2.88, 2.88)));
          float clrR2 = smoothstep(0.50, 0.82, length(vVgWorldPos.xz - vec2(2.28, 3.68)));
          float boulderClear = min(clrL, min(clrR1, clrR2));
          float fissureAllow = outsideVolcRim * boulderClear;

          // 3 thick, irregular, broken cooling lava veins strictly localized to lower-right base patch
          float pz = vVgWorldPos.z;
          float px = vVgWorldPos.x;
          float warp1 = snoise(vec3(pz * 2.2, px * 1.1, 0.7)) * 0.22 + snoise(vec3(pz * 5.1, px * 2.8, 1.9)) * 0.08;
          float warp2 = snoise(vec3(pz * 2.6, px * 1.3, 3.4)) * 0.18 + snoise(vec3(pz * 5.8, px * 3.1, 5.2)) * 0.07;
          float warp3 = snoise(vec3(pz * 2.4, px * 1.2, 6.1)) * 0.16 + snoise(vec3(pz * 5.2, px * 2.7, 7.8)) * 0.06;

          float t1 = clamp((pz - 3.05) / 1.15, 0.0, 1.0);
          float d1 = abs(px - (2.15 + 0.52 * t1 + warp1));
          float w1 = (0.068 - 0.044 * t1) * smoothstep(0.08, 0.55, snoise(vec3(pz * 3.6, px * 2.2, 1.2)) * 0.5 + 0.5 + 0.18);
          float break1 = smoothstep(0.28, 0.58, snoise(vec3(px * 4.4, pz * 4.1, 2.7)) * 0.5 + 0.5);
          float v1 = (1.0 - smoothstep(max(0.006, w1 * 0.35), max(0.018, w1), d1)) * smoothstep(2.98, 3.18, pz) * (1.0 - smoothstep(3.82, 4.18, pz)) * break1;
          float crust1 = (1.0 - smoothstep(0.03, 0.145, d1)) * smoothstep(2.95, 3.16, pz) * (1.0 - smoothstep(3.85, 4.24, pz));

          float t2 = clamp((pz - 3.12) / 0.85, 0.0, 1.0);
          float d2 = abs(px - (1.92 - 0.38 * t2 + warp2));
          float w2 = (0.052 - 0.036 * t2) * smoothstep(0.12, 0.62, snoise(vec3(pz * 4.2, px * 2.5, 4.1)) * 0.5 + 0.5 + 0.12);
          float break2 = smoothstep(0.32, 0.62, snoise(vec3(px * 5.0, pz * 4.8, 5.5)) * 0.5 + 0.5);
          float v2 = (1.0 - smoothstep(max(0.005, w2 * 0.32), max(0.016, w2), d2)) * smoothstep(3.04, 3.24, pz) * (1.0 - smoothstep(3.62, 3.92, pz)) * break2;
          float crust2 = (1.0 - smoothstep(0.025, 0.115, d2)) * smoothstep(3.02, 3.22, pz) * (1.0 - smoothstep(3.66, 3.98, pz));

          float t3 = clamp((pz - 3.20) / 0.78, 0.0, 1.0);
          float d3 = abs(px - (2.74 + 0.32 * t3 + warp3));
          float w3 = (0.044 - 0.030 * t3) * smoothstep(0.16, 0.65, snoise(vec3(pz * 4.5, px * 2.6, 8.2)) * 0.5 + 0.5 + 0.10);
          float break3 = smoothstep(0.36, 0.66, snoise(vec3(px * 5.4, pz * 5.0, 9.1)) * 0.5 + 0.5);
          float v3 = (1.0 - smoothstep(max(0.005, w3 * 0.32), max(0.014, w3), d3)) * smoothstep(3.12, 3.30, pz) * (1.0 - smoothstep(3.66, 3.96, pz)) * break3;
          float crust3 = (1.0 - smoothstep(0.022, 0.105, d3)) * smoothstep(3.10, 3.28, pz) * (1.0 - smoothstep(3.70, 4.02, pz));

          float vein = max(v1, max(v2 * 0.88, v3 * 0.78)) * fissureAllow;
          float veinCrust = max(crust1, max(crust2, crust3)) * fissureAllow;
          float fPulse = 0.84 + 0.16 * sin(uTime * 1.45 + px * 1.6 - pz * 1.1);

          // Deep molten ember-orange core (#E84D14 -> #FF8C24) bordered by dark cooling crust (#3D160D -> #12151B), ~35% dimmer
          vec3 cVCore  = pow(vec3(1.000, 0.549, 0.141), vec3(2.2)); // #FF8C24
          vec3 cVEmber = pow(vec3(0.910, 0.302, 0.078), vec3(2.2)); // #E84D14
          vec3 cVCrust = pow(vec3(0.239, 0.086, 0.051), vec3(2.2)); // #3D160D
          vec3 cVCool  = pow(vec3(0.071, 0.082, 0.106), vec3(2.2)); // #12151B

          vec3 vCol = mix(cVCool, cVCrust, smoothstep(0.08, 0.55, veinCrust));
          vCol = mix(vCol, cVEmber, smoothstep(0.08, 0.45, vein));
          vCol = mix(vCol, cVCore, smoothstep(0.55, 0.94, vein));
          totalEmissiveRadiance += vCol * (vein * 0.96 + veinCrust * (1.0 - vein) * 0.16) * fPulse;

          // Tightly localized warm orange bounce strictly near volcano right base & active fissures (left stays cold charcoal-slate)
          float rightBounceMask = smoothstep(0.15, 1.75, px);
          vec3 vToVent = uVentPos - vVgWorldPos;
          float dVent = length(vToVent);
          float attVent = 1.0 / (1.0 + 0.28 * dVent * dVent);
          float lVent = max(0.0, dot(normalize(vVgWorldNorm), vToVent / max(0.001, dVent))) * attVent;

          vec3 vToOut = uOutflowPos - vVgWorldPos;
          float dOut = length(vToOut);
          float attOut = 1.0 / (1.0 + 0.55 * dOut * dOut);
          float lOut = max(0.0, dot(normalize(vVgWorldNorm), vToOut / max(0.001, dOut))) * attOut;

          vec3 cDeepBounce = pow(vec3(0.450, 0.125, 0.050), vec3(2.2));
          totalEmissiveRadiance += mix(cDeepBounce, cVEmber, 0.48) * (lVent * 0.28 + lOut * 0.42 + veinCrust * 0.20) * rightBounceMask * (0.88 + 0.12 * sin(uTime * 1.9));`
        );
    };

    const volcGround = new THREE.Mesh(volcGroundGeo, volcGroundMat);
    volcGround.position.set(0.0, 0.0, 1.2);
    volcGround.visible = false;
    volcGround.renderOrder = 3;
    scene.add(volcGround);

    // 2. Distant Jagged Dark-Basalt Volcanic Caldera Rim Silhouettes (#151621 -> #211F2E, dark receding depth)
    const createCalderaRidgeGeometry = (width: number, height: number, seed: number): THREE.BufferGeometry => {
      const geo = new THREE.PlaneGeometry(width, height, 96, 14);
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const u = x / width + 0.5;
        const v = y / height + 0.5;
        const flank = 0.68 + 0.32 * Math.sin(u * Math.PI);
        // Sharp high-frequency ridged volcanic teeth & jagged crags (no smooth clay waves)
        const r1 = Math.pow(Math.max(0, 1.0 - Math.abs(Math.sin(u * 13.5 + seed * 1.9))), 2.2);
        const r2 = Math.pow(Math.max(0, 1.0 - Math.abs(Math.sin(u * 29.0 + seed * 3.7 + r1 * 1.8))), 2.4);
        const r3 = Math.pow(Math.max(0, 1.0 - Math.abs(Math.cos(u * 54.0 + seed * 6.3 + r2 * 1.1))), 2.6);
        const r4 = Math.pow(Math.max(0, 1.0 - Math.abs(Math.sin(u * 92.0 + seed * 9.1))), 2.8);
        const crest = (r1 * 0.38 + r2 * 0.28 + r3 * 0.20 + r4 * 0.14) * flank;
        const topY = height * (0.18 + crest * 0.90);
        const baseY = -1.2;
        const zT = v < 0.05 ? 0.0 : (v - 0.05) / 0.95;
        const sculptedY = v < 0.05 ? -18.0 : baseY + zT * (topY - baseY);
        const sculptedZ = (1.0 - zT) * 0.9 + Math.abs(Math.sin(u * 24.0 + zT * 8.0 + seed)) * 0.26;
        pos.setY(i, sculptedY);
        pos.setZ(i, sculptedZ);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const calderaFrag = `
      uniform vec3 uBaseCol;
      uniform vec3 uRimCol;
      uniform vec3 uMoonRimCol;
      uniform float uMoonWeight;
      uniform float uOpacity;
      varying vec3 vCalWorldPos;
      varying vec3 vCalNorm;
      varying vec2 vCalUv;
      void main() {
        // Reduce moonlight/diffuse response by ~75% -> dark jagged silhouettes (#151621 -> #211F2E)
        float crestBand = smoothstep(0.84, 1.0, vCalUv.y);
        float slopeRim = smoothstep(0.22, 0.72, max(0.0, vCalNorm.y));
        float rim = crestBand * (0.40 + 0.60 * slopeRim);
        float rightWarm = smoothstep(-3.0, 5.5, vCalWorldPos.x);
        float leftCool = (1.0 - smoothstep(-3.0, 3.5, vCalWorldPos.x)) * uMoonWeight;
        vec3 col = mix(uBaseCol, uRimCol, rim * (0.06 + 0.16 * rightWarm));
        col = mix(col, uMoonRimCol, rim * leftCool * 0.10);
        // Gently blend lower half into dark plum-indigo atmospheric haze so ridge recedes cleanly
        float hazeBand = 1.0 - smoothstep(0.20, 0.62, vCalUv.y);
        vec3 hazeCol = vec3(0.015, 0.012, 0.024); // dark plum-indigo linear haze
        col = mix(col, hazeCol, hazeBand * 0.62);
        gl_FragColor = vec4(col, uOpacity);
      }
    `;
    const calderaVert = `
      varying vec3 vCalWorldPos;
      varying vec3 vCalNorm;
      varying vec2 vCalUv;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vCalWorldPos = wp.xyz;
        vCalNorm = normalize(mat3(modelMatrix) * normal);
        vCalUv = uv;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `;
    const calderaGeoMid = createCalderaRidgeGeometry(34.0, 2.5, 9.1);
    const calderaMatMid = new THREE.ShaderMaterial({
      vertexShader: calderaVert,
      fragmentShader: calderaFrag,
      uniforms: {
        uBaseCol: { value: new THREE.Color('#151621') },
        uRimCol: { value: new THREE.Color('#703119') },
        uMoonRimCol: { value: new THREE.Color('#4D6B94') },
        uMoonWeight: { value: 0 },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: true,
      fog: false,
    });
    const calderaMid = new THREE.Mesh(calderaGeoMid, calderaMatMid);
    calderaMid.position.set(-2.5, -0.52, -11.5);
    calderaMid.visible = false;
    calderaMid.renderOrder = 1;
    scene.add(calderaMid);

    const calderaGeoFar = createCalderaRidgeGeometry(44.0, 3.1, 13.7);
    const calderaMatFar = new THREE.ShaderMaterial({
      vertexShader: calderaVert,
      fragmentShader: calderaFrag,
      uniforms: {
        uBaseCol: { value: new THREE.Color('#211F2E') },
        uRimCol: { value: new THREE.Color('#5E2A1B') },
        uMoonRimCol: { value: new THREE.Color('#4D6B94') },
        uMoonWeight: { value: 0 },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: true,
      fog: false,
    });
    const calderaFar = new THREE.Mesh(calderaGeoFar, calderaMatFar);
    calderaFar.position.set(2.2, -0.35, -16.5);
    calderaFar.visible = false;
    calderaFar.renderOrder = 0;
    scene.add(calderaFar);

    // 3. Low, Jagged, Deeply Embedded Foreground Basalt Outcrops (flared rooted base, sunk ~45% into ground)
    const volcBasaltGeo = new THREE.IcosahedronGeometry(0.28, 3);
    const vbPos = volcBasaltGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < vbPos.count; i++) {
      const vx = vbPos.getX(i);
      const vy = vbPos.getY(i);
      const vz = vbPos.getZ(i);
      const j1 = 1.0 - Math.abs(Math.sin(vx * 8.8 + vz * 7.4 + 0.5));
      const j2 = 1.0 - Math.abs(Math.cos(vz * 13.5 - vy * 10.2 + vx * 6.0));
      const disp = 0.76 + 0.34 * j1 + 0.16 * j2;
      // Flare base outward & taper jagged peak upward so outcrops sit rooted into VolcanicGround with zero floating overhang
      const flare = vy < 0 ? 1.28 : 0.78 + 0.22 * (1.0 - Math.min(1, vy / 0.28));
      const yScale = vy < 0 ? 0.52 : 0.86;
      vbPos.setXYZ(i, vx * 1.28 * disp * flare, vy * yScale * disp, vz * 1.12 * disp * flare);
    }
    volcBasaltGeo.computeVertexNormals();
    const volcBasaltMat = new THREE.MeshStandardMaterial({
      color: '#161920',
      flatShading: false,
      roughness: 0.96,
      metalness: 0.0,
      transparent: true,
      opacity: 0,
      fog: false,
    });
    volcBasaltMat.customProgramCacheKey = () => 'geotopia-volc-basalt-outcrop-v8';
    const volcBasaltUniforms = {
      uPhase3LightW: { value: 0 },
    };
    volcBasaltMat.onBeforeCompile = (shader) => {
      shader.uniforms.cVolcScreeRim = { value: new THREE.Color('#FF6218') };
      shader.uniforms.cVolcBaseRim = { value: new THREE.Color('#E85518') };
      shader.uniforms.cVolcMoonRim = { value: new THREE.Color('#4D6B94') };
      shader.uniforms.cVolcLitTop = { value: new THREE.Color('#262A33') };
      shader.uniforms.uPhase3LightW = volcBasaltUniforms.uPhase3LightW;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vVbWorldNorm;\nvarying vec3 vVbWorldPos;\nvarying float vVbLocalY;`)
        .replace(
          '#include <defaultnormal_vertex>',
          `#include <defaultnormal_vertex>
          #ifdef USE_INSTANCING
            vVbWorldNorm = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * objectNormal));
          #else
            vVbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          #endif`
        )
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
          vVbLocalY = transformed.y;
          #ifdef USE_INSTANCING
            vVbWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
          #else
            vVbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          #endif`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec3 cVolcScreeRim;
          uniform vec3 cVolcBaseRim;
          uniform vec3 cVolcMoonRim;
          uniform vec3 cVolcLitTop;
          uniform float uPhase3LightW;
          varying vec3 vVbWorldNorm;
          varying vec3 vVbWorldPos;
          varying float vVbLocalY;
          ${noise}`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float upFace = max(0.0, normalize(vVbWorldNorm).y);
          float grain = snoise(vVbWorldPos * 11.0) * 0.5 + 0.5;
          diffuseColor.rgb = mix(diffuseColor.rgb, cVolcLitTop, upFace * (0.42 + 0.28 * grain));
          // Strong dark ground-contact shadow/AO darkening at boulder bases so they sit heavily in the ash
          float baseAO = mix(0.18, 1.0, smoothstep(-0.18, 0.12, vVbLocalY));
          diffuseColor.rgb *= baseAO;`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          // Procedural weathered basalt micro-fracture bump (no smooth plastic blobs or low-poly crystals)
          float br1 = 1.0 - abs(snoise(vVbWorldPos * 7.5));
          float br2 = snoise(vVbWorldPos * 19.5) * 0.5 + 0.5;
          float bH = br1 * 0.58 + br2 * 0.42;
          vec3 bdx = dFdx(-vViewPosition);
          vec3 bdy = dFdy(-vViewPosition);
          vec3 bPert = bdx * dFdx(bH) + bdy * dFdy(bH);
          vec3 bN = normal - bPert * 0.72;
          if (length(bN) > 1e-5) normal = normalize(bN);`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          vec3 vbN = normalize(vVbWorldNorm);
          // Warm lava-facing sheen stronger on near-right boulders, softer on left boulders
          float rimDistAtten = mix(0.28, 1.0, smoothstep(-1.4, 1.6, vVbWorldPos.x));
          float rimBaseFade = smoothstep(-0.16, 0.04, vVbLocalY);
          float warmRim = pow(max(0.0, dot(vbN, normalize(vec3(0.72, 0.46, -0.52)))), 2.3);
          // Cool blue-silver moonlight rim (#6E8FBD) strongest on left foreground rocks
          float moonLeftMask = mix(1.0, 0.42, smoothstep(-1.2, 1.8, vVbWorldPos.x)) * uPhase3LightW;
          float moonRim = pow(max(0.0, dot(vbN, normalize(vec3(-0.72, 0.65, -0.25)))), 2.4);
          // Warm underside lava-bounce rim (#E85518) strictly along lower edge of lower-right boulders facing nearby crack
          float rightCrackSide = smoothstep(1.25, 2.15, vVbWorldPos.x);
          float undersideBand = (1.0 - smoothstep(-0.14, 0.03, vVbLocalY)) * smoothstep(-0.22, -0.10, vVbLocalY);
          float crackFace = max(0.0, dot(vbN, normalize(vec3(-0.35, -0.55, 0.45))));
          vec3 crackBounceRim = cVolcBaseRim * undersideBand * crackFace * rightCrackSide * 0.48 * uPhase3LightW;
          totalEmissiveRadiance += (cVolcScreeRim * warmRim * 0.42 * rimDistAtten + cVolcMoonRim * moonRim * 0.24 * moonLeftMask) * rimBaseFade + crackBounceRim;`
        );
    };
    // 3 cropped corner outcrops + 15 scree + 8 tightly clustered dark #161920 rubble fragments hugging the two lower-right boulders
    const volcBasaltCount = 26;
    const volcBasaltRocks = new THREE.InstancedMesh(volcBasaltGeo, volcBasaltMat, volcBasaltCount);
    const vbDummy = new THREE.Object3D();
    const cornerOutcrops = [
      { x: -2.85, z: 2.95, sx: 2.05, sy: 1.38, sz: 1.55 }, // far bottom-left cropped anchor
      { x: 2.88,  z: 2.88, sx: 2.15, sy: 1.58, sz: 1.60 }, // far bottom-right cropped anchor (sunk deeper)
      { x: 2.28,  z: 3.68, sx: 1.55, sy: 1.05, sz: 1.30 }, // lower-right framing outcrop (sunk deeper)
    ];
    for (let i = 0; i < volcBasaltCount; i++) {
      if (i < cornerOutcrops.length) {
        const co = cornerOutcrops[i];
        // Sink outcrops ~40-50% below VolcanicGround so zero floating gap/overhang can ever appear
        const sink = co.sy * 0.24;
        const vy = getVolcanicHeight(co.x, co.z) - sink;
        vbDummy.position.set(co.x, vy, co.z);
        vbDummy.rotation.set((Math.random() - 0.5) * 0.12, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.12);
        vbDummy.scale.set(co.sx, co.sy * 0.92, co.sz);
      } else if (i >= 18) {
        // 8 small angular rubble fragments tightly clustered right around the submerged rims of the two lower-right outcrops
        const host = cornerOutcrops[1 + (i % 2)];
        const ang = ((i - 18) / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const dist = 0.34 + Math.random() * 0.24;
        const vx = host.x + Math.cos(ang) * dist;
        const vz = Math.min(4.06, Math.max(2.58, host.z + Math.sin(ang) * dist * 0.72));
        const vy = getVolcanicHeight(vx, vz) - 0.06;
        const sc = 0.09 + Math.random() * 0.08;
        vbDummy.position.set(vx, vy, vz);
        vbDummy.rotation.set((Math.random() - 0.5) * 0.35, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.35);
        vbDummy.scale.set(sc * (1.0 + Math.random() * 0.45), sc * (0.48 + Math.random() * 0.30), sc * (0.85 + Math.random() * 0.35));
      } else {
        const host = cornerOutcrops[i % cornerOutcrops.length];
        const vx = host.x + (Math.random() - 0.5) * 0.62;
        const vz = Math.min(4.06, Math.max(2.60, host.z + (Math.random() - 0.5) * 0.48));
        const vy = getVolcanicHeight(vx, vz) - 0.06;
        const sc = 0.11 + Math.random() * 0.12; // tightly clustered small rubble only
        vbDummy.position.set(vx, vy, vz);
        vbDummy.rotation.set((Math.random() - 0.5) * 0.28, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.28);
        vbDummy.scale.set(sc * (0.9 + Math.random() * 0.35), sc * (0.50 + Math.random() * 0.30), sc);
      }
      vbDummy.updateMatrix();
      volcBasaltRocks.setMatrixAt(i, vbDummy.matrix);
    }
    volcBasaltRocks.instanceMatrix.needsUpdate = true;
    volcBasaltRocks.frustumCulled = false;
    volcBasaltRocks.visible = false;
    volcBasaltRocks.renderOrder = 4;
    scene.add(volcBasaltRocks);

    // --- Phase 3 Pulsing Caldera PointLight, Balanced Lower Outflow Light & Dedicated Night Rim/Fill ---
    const craterLight = new THREE.PointLight('#FF5A1F', 0, 13, 1.8);
    craterLight.position.set(2.67, 2.15, -0.15);
    scene.add(craterLight);

    const outflowLight = new THREE.PointLight('#FF6218', 0, 6.2, 2.1);
    outflowLight.position.set(2.85, 0.36, 2.55);
    scene.add(outflowLight);

    // Strictly Phase 3-gated cool moonlight rim (~35% softer #4D6B94) + deep-indigo hemisphere fill
    const phase3MoonLight = new THREE.DirectionalLight('#4D6B94', 0);
    phase3MoonLight.position.set(-6.5, 8.2, -5.5);
    scene.add(phase3MoonLight);

    const phase3HemiLight = new THREE.HemisphereLight('#2C3E66', '#1A100E', 0);
    scene.add(phase3HemiLight);

    // Soft additive radial crater vent atmospheric halo (#FF6A1A core -> #A8280A edge -> transparent)
    const craterHaloGeo = new THREE.PlaneGeometry(4.2, 3.4);
    const craterHaloMat = new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float d = length((vUv - 0.5) * 2.0);
          float edgeMask = 1.0 - smoothstep(0.68, 0.99, d);
          float glow = exp(-d * d * 3.8) * edgeMask;
          float pulse = 0.88 + 0.12 * sin(uTime * 1.9);
          vec3 cCore = pow(vec3(1.000, 0.416, 0.102), vec3(2.2)); // #FF6A1A
          vec3 cEdge = pow(vec3(0.659, 0.157, 0.039), vec3(2.2)); // #A8280A
          vec3 col = mix(cEdge, cCore, smoothstep(0.08, 0.72, glow));
          float alpha = glow * uOpacity * pulse;
          if (alpha <= 0.002) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false,
    });
    const craterHalo = new THREE.Mesh(craterHaloGeo, craterHaloMat);
    craterHalo.visible = false;
    craterHalo.renderOrder = 2;
    scene.add(craterHalo);

    // --- Phase 3 Luminous Backlit Dusk Plume (24 desktop, 10 mobile -> ~60% overdraw cut) ---
    const plumeCount = initMobile ? 10 : 24;
    const plumeGeo = new THREE.PlaneGeometry(1, 1);
    const plumeSprites: Array<{
      mesh: THREE.Mesh;
      mat: THREE.ShaderMaterial;
      age: number;
      speed: number;
      rotOffset: number;
      rotSpeed: number;
      seed: number;
    }> = [];
    for (let i = 0; i < plumeCount; i++) {
      const seed = Math.random();
      const rotOffset = Math.random() * Math.PI * 2;
      const pMat = new THREE.ShaderMaterial({
        vertexShader: ashPlumeVertexShader,
        fragmentShader: ashPlumeFragmentShader,
        uniforms: {
          uMap: { value: snowTexture },
          uOpacity: { value: 0 },
          uAge: { value: 0 },
          uSeed: { value: seed },
          uTime: { value: 0 },
          uRot: { value: rotOffset },
        },
        transparent: true,
        blending: THREE.NormalBlending,
        depthWrite: false,
        fog: false,
      });
      const pm = new THREE.Mesh(plumeGeo, pMat);
      pm.visible = false;
      pm.renderOrder = 2;
      scene.add(pm);
      plumeSprites.push({
        mesh: pm,
        mat: pMat,
        age: i / plumeCount,
        speed: 0.088 + Math.random() * 0.052, // 1.6x faster ejection near vent
        rotOffset,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        seed,
      });
    }

    // --- Phase 3 Sparse Slow-Rising Incandescent Sparks/Embers (45 desktop, 15 mobile) ---
    const emberCount = initMobile ? 15 : 45;
    const craterEmberCap = initMobile ? 10 : 30;
    const sparkDpr = getCappedDpr();
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    const emberLife = new Float32Array(emberCount);
    const emberSize = new Float32Array(emberCount);
    const emberAge = new Float32Array(emberCount);
    const emberMaxAge = new Float32Array(emberCount);
    const emberVx = new Float32Array(emberCount);
    const emberVy = new Float32Array(emberCount);
    const emberVz = new Float32Array(emberCount);
    const emberBaseX = new Float32Array(emberCount);
    const emberBaseZ = new Float32Array(emberCount);
    for (let i = 0; i < emberCount; i++) {
      const r = Math.sqrt(Math.random()) * 0.42; // strictly inside vent throat
      const a = Math.random() * Math.PI * 2;
      emberBaseX[i] = Math.cos(a) * r;
      emberBaseZ[i] = Math.sin(a) * r;
      const outSpeed = 0.35 + Math.random() * 0.95;
      const launchAngle = Math.random() * Math.PI * 2;
      emberVx[i] = Math.cos(launchAngle) * outSpeed;
      emberVz[i] = Math.sin(launchAngle) * outSpeed;
      emberVy[i] = 1.9 + Math.random() * 1.6; // slower graceful rise
      emberMaxAge[i] = 1.55 + Math.random() * 0.95;
      emberAge[i] = Math.random() * emberMaxAge[i];
      emberLife[i] = emberAge[i] / emberMaxAge[i];
      emberSize[i] = (1.3 + Math.random() * 1.3) * sparkDpr; // tiny incandescent sparks
      emberPos[i * 3 + 0] = emberBaseX[i];
      emberPos[i * 3 + 1] = 1.85;
      emberPos[i * 3 + 2] = emberBaseZ[i];
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute('aLife', new THREE.BufferAttribute(emberLife, 1));
    emberGeo.setAttribute('aSize', new THREE.BufferAttribute(emberSize, 1));
    const emberMat = new THREE.ShaderMaterial({
      vertexShader: emberVertexShader,
      fragmentShader: emberFragmentShader,
      uniforms: {
        uMap: { value: snowTexture },
        uOpacity: { value: 0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const emberPoints = new THREE.Points(emberGeo, emberMat);
    emberPoints.visible = false;
    emberPoints.renderOrder = 4;
    scene.add(emberPoints);

    // Disable legacy fountain & weather dots so upgraded embers/ash lead cleanly
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    particlesMesh.visible = false;
    scene.add(particlesMesh);

    const fountainCount = 3500;
    const fountainGeometry = new THREE.BufferGeometry();
    const fountainPositions = new Float32Array(fountainCount * 3);
    const fountainParams = new Float32Array(fountainCount * 4);
    fountainGeometry.setAttribute('position', new THREE.BufferAttribute(fountainPositions, 3));
    fountainGeometry.setAttribute('aParams', new THREE.BufferAttribute(fountainParams, 4));
    const fountainMaterial = new THREE.PointsMaterial({
      size: 0.04,
      color: 0xff4400,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fountainParticles = new THREE.Points(fountainGeometry, fountainMaterial);
    fountainParticles.visible = false;
    scene.add(fountainParticles);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);
    // Cool night-sky hemisphere fill for Scene 1 (rich cyan-blue shadow flanks, never black rock)
    const indigoHemiLight = new THREE.HemisphereLight('#4D7BA3', '#0A243C', 0.88);
    scene.add(indigoHemiLight);
    // Strong directional cold-white/ice-blue key light from upper-LEFT (Scene 1 ONLY)
    const phase1KeyLight = new THREE.DirectionalLight('#E0F4FF', 2.6);
    phase1KeyLight.position.set(-5.5, 4.8, 3.6);
    scene.add(phase1KeyLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.0);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const handleResize = () => {
      isMobileMode = isMobilePortrait();
      const nextDpr = getCappedDpr();
      camera.fov = isMobileMode ? 55 : 45;
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.shadowMap.enabled = !isMobileMode;
      renderer.toneMapping = isMobileMode ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
      heroUniforms.uIsMobile.value = isMobileMode ? 1.0 : 0.0;
      volcGroundUniforms.uIsMobile.value = isMobileMode ? 1.0 : 0.0;
      waterReflectorMat.uniforms.uIsMobile.value = isMobileMode ? 1.0 : 0.0;
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(nextDpr);
      composer.setSize(window.innerWidth, window.innerHeight);
      desktopOffsetX = getIceDesktopOffsetX();
      phase23OffsetX = getPhase23OffsetX();
      archDesktopX = getArchDesktopX();
      currentHeroScale = getHeroScale();
      if (heroGroup) heroGroup.scale.setScalar(currentHeroScale);
      const rt = waterReflector.getRenderTarget();
      const maxRt = isMobileMode ? 320 : 1024;
      const minRt = isMobileMode ? 256 : 512;
      const nw = Math.min(maxRt, Math.max(minRt, Math.floor(window.innerWidth * 0.75)));
      const nh = Math.min(maxRt, Math.max(minRt, Math.floor(window.innerHeight * 0.75)));
      if (rt.width !== nw || rt.height !== nh) {
        rt.setSize(nw, nh);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      pointerTargetX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerTargetY = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const clock = new THREE.Clock();

    // Pre-allocated colors (zero per-scroll GC allocation)
    const cArctic = new THREE.Color('#071A2B');
    const cDayZenith = new THREE.Color('#0F3D6E');
    const cDayMid = new THREE.Color('#3679AD');
    const cDayHorizon = new THREE.Color('#CBDCEB'); // Phase 2 atmospheric dawn fog
    const cDayGlow = new THREE.Color('#E0F2FE');
    const cSunsetGlow = new THREE.Color('#F5B88A');
    const cVolcHorizon = new THREE.Color('#2A233A'); // muted dusk-violet fog during Phase 3
    const cKeyWhite = new THREE.Color('#FFFFFF');
    const cKeyDay = new THREE.Color('#FFF8ED');
    const cHemiNightSky = new THREE.Color('#4D7BA3');
    const cHemiNightGround = new THREE.Color('#0A243C');
    const cHemiDaySky = new THREE.Color('#7DD3FC');
    const cHemiDayGround = new THREE.Color('#2A3F2B');
    const tmpHemiSky = new THREE.Color();
    const tmpHemiGround = new THREE.Color();
    const cDustSnow = new THREE.Color('#E2F1FA');
    const cDustAsh = new THREE.Color('#52525B');
    const cPlumeHot = new THREE.Color('#EA580C');
    const cPlumeMid = new THREE.Color('#B91C1C');
    const cPlumeAsh = new THREE.Color('#18181B');
    const cPine = new THREE.Color('#214D40');
    const cYellow = new THREE.Color('#4A3219');
    const cBlack = new THREE.Color('#110500');
    const cEmissivePine = new THREE.Color('#0A1C17');
    const cEmissiveBurn = new THREE.Color('#110500');
    const cEmissiveBlack = new THREE.Color('#000000');

    const tmpZenith = new THREE.Color();
    const tmpMid = new THREE.Color();
    const tmpHorizon = new THREE.Color();
    const tmpGlow = new THREE.Color();
    const tmpFog = new THREE.Color();
    const tmpLight = new THREE.Color();
    const tmpDust = new THREE.Color();

    let baseCamX = 0;
    let baseCamY = initMobile ? 1.05 : 0.65;
    let baseCamZ = initMobile ? 10.6 : 7.6;
    let targetCamX = 0;
    let targetCamY = initMobile ? 1.05 : 0.65;
    let targetCamZ = initMobile ? 10.6 : 7.6;
    let baseCamPitch = initMobile ? 0.135 : 0.125;
    let targetCamPitch = initMobile ? 0.135 : 0.125;
    let isLoopRunning = false;
    let isDisposed = false;
    let animationFrameId = 0;
    let volcanoWeight = 0;
    let lavaWeight = 0;
    let plumeWeight = 0;
    let emberWeight = 0;
    let fgRidgeWeight = 0;
    let fgAct2Rise = 0;
    let cloudRiverWeight = 0;
    let fgDawnWeight = 0;
    let sunWarmth = 0;
    let sakuraWeight = 0;

    let capturedPhaseProgress: number | null = null;
    const applyScrollState = (t: number) => {
        targetProgress = t;
        if (!isMobileMode || capturedPhaseProgress !== null) {
          currentProgress = t;
        }

        // Phase 1 weights: sink & fade out iceberg_hero, chunks, aurora, and polar water across 0.16 -> 0.28
        iceWeight = 1.0 - smoothstep(0.16, 0.28, t);
        const keelUplift = smoothstep(0.16, 0.28, t);
        const keelWeight = 1.0 - keelUplift;
        waterWeight = 1.0 - smoothstep(0.16, 0.28, t);
        auroraWeight = 1.0 - smoothstep(0.16, 0.26, t);
        snowWeight = 1.0 - smoothstep(0.16, 0.25, t);

        // Phase 2 Himalayan Alpenglow Dawn weights (distant ridges fade in earlier across 0.18 -> 0.34)
        peaksWeight = smoothstep(0.16, 0.30, t) * (1.0 - smoothstep(0.60, 0.72, t));
        const ridgeWeight = t > 0.16 ? smoothstep(0.18, 0.34, t) * (1.0 - smoothstep(0.58, 0.68, t)) : 0.0;
        // White fog stripe removed — continuous midground valley connects meadow to mountain seamlessly
        cloudRiverWeight = 0.0;
        fgDawnWeight = t > 0.22 && t < 0.64 ? smoothstep(0.22, 0.32, t) * (1.0 - smoothstep(0.54, 0.64, t)) : 0.0;
        fogLayerWeight = 0.0;
        cloudWeight = peaksWeight * 0.65;
        godRayWeight = 0.0;
        rainbowWeight = 0.0;
        waterfallWeight = 0.0;
        treelineWeight = 0.0;
        const meltProgress = smoothstep(0.22, 0.36, t);
        // Subtle directional summit snow spindrift in Scene 2 -> sparse drifting ash held through Phase 3 plateau
        const s2Spindrift = t > 0.22 && t < 0.64 ? smoothstep(0.22, 0.34, t) * (1.0 - smoothstep(0.56, 0.64, t)) * 0.72 : 0.0;
        const s3Ash = t > 0.60 ? smoothstep(0.60, 0.72, t) : 0.0;
        snowDustWeight = Math.max(s2Spindrift, s3Ash);
        sakuraWeight = 0.0; // leftover sakura petals removed
        birdsWeight = t > 0.26 && t < 0.56 ? smoothstep(0.26, 0.34, t) * (1.0 - smoothstep(0.48, 0.56, t)) : 0.0;

        // Analytical Mie sun direction synced with sky dome shader (upper-right, descends before Phase 3)
        const alpineProgress = Math.max(0, Math.min(1, (t - 0.20) / 0.44));
        const sunDirY = 0.18 + (0.36 - 0.18) * Math.sin(alpineProgress * Math.PI) - smoothstep(0.56, 0.68, t) * 0.45;
        sunWarmth = smoothstep(0.56, 0.68, t);
        skyMat.uniforms.uProgress.value = t;
        skyMat.uniforms.uAlpineProgress.value = alpineProgress;
        material.uniforms.uSunDir.value.set(0.58, Math.max(0.12, sunDirY), 0.72).normalize();
        material.uniforms.uSunWarmth.value = sunWarmth;

        // Gate ALL new Phase 3 environment meshes strictly to progress 0.66 -> 0.76 (ZERO bleed into Phase 2)
        const volcEnvW = smoothstep(0.66, 0.76, t);
        // Gate Phase 3 natural night lighting strictly to progress 0.68 -> 0.80 (Phase 1 & 2 100% untouched)
        const phase3LightW = smoothstep(0.68, 0.80, t);
        phase3MoonLight.intensity = 0.42 * phase3LightW;
        phase3HemiLight.intensity = 0.35 * phase3LightW;
        volcBasaltUniforms.uPhase3LightW.value = phase3LightW;
        calderaMatMid.uniforms.uMoonWeight.value = phase3LightW;
        calderaMatFar.uniforms.uMoonWeight.value = phase3LightW;
        craterHaloMat.uniforms.uOpacity.value = 0.34 * phase3LightW;
        craterHalo.visible = phase3LightW > 0.004;

        volcanoWeight = smoothstep(0.58, 0.74, t);
        lavaWeight = smoothstep(0.60, 0.74, t);
        plumeWeight = t > 0.62 ? smoothstep(0.62, 0.74, t) : 0.0;
        emberWeight = t > 0.66 ? smoothstep(0.66, 0.76, t) : 0.0;
        fgRidgeWeight = volcEnvW;
        fgAct2Rise = 0.0;

        // Dynamic Sky Dome & Fog Color Grading (holds Phase 3 volcanic dusk sky cleanly through 1.00)
        const dayIn = smoothstep(0.18, 0.30, t);
        const dayOut = 1.0 - smoothstep(0.56, 0.68, t);
        const dayW = dayIn * dayOut;
        const volcanoSkyW = smoothstep(0.58, 0.72, t);
        const peachDim = 1.0;
        const starW = smoothstep(0.58, 0.72, t);
        const fogDuskW = smoothstep(0.58, 0.72, t);

        // Polar dawn lighting arc mid-transition (0.16 -> 0.30): sweeps briefly through cool-amber/rose #F5B88A
        const dawnArc = Math.sin(smoothstep(0.16, 0.30, t) * Math.PI);
        tmpZenith.copy(cArctic).lerp(cDayZenith, dayW);
        tmpMid.copy(cArctic).lerp(cDayMid, dayW);
        tmpHorizon.copy(cArctic).lerp(cDayHorizon, dayW).lerp(cSunsetGlow, dawnArc * 0.36);
        tmpGlow.copy(cDayGlow).lerp(cSunsetGlow, Math.max(sunWarmth * 0.85, dawnArc * 0.90));
        tmpFog.copy(cArctic).lerp(cDayHorizon, dayW).lerp(cVolcHorizon, fogDuskW * 0.85);
        tmpLight.copy(cKeyWhite).lerp(cKeyDay, dayW);

        skyMat.uniforms.uZenithColor.value.copy(tmpZenith);
        skyMat.uniforms.uMidSkyColor.value.copy(tmpMid);
        skyMat.uniforms.uHorizonColor.value.copy(tmpHorizon);
        skyMat.uniforms.uGlowColor.value.copy(tmpGlow);
        skyMat.uniforms.uGlowStrength.value = Math.max(dayW * (0.45 + sunWarmth * 0.22), dawnArc * 0.48);
        skyMat.uniforms.uValleyMistWeight.value = dayW;
        skyMat.uniforms.uVolcanoSkyWeight.value = volcanoSkyW;
        skyMat.uniforms.uPeachDim.value = peachDim;
        skyMat.uniforms.uStarWeight.value = starW;
        if (scene.fog) {
          scene.fog.color.copy(tmpFog);
          if (scene.fog instanceof THREE.FogExp2) {
            // ~65% lighter Scene 2 fog density so lower mountain & distant ranges stay razor-crisp
            const p1FogScale = 1.0 - (1.0 - smoothstep(0.18, 0.28, t)) * 0.42;
            scene.fog.density = 0.042 * p1FogScale * (1.0 - dayW * 0.78);
          }
        }

        // Disconnected crescent moon permanently hidden so volcanic summit & ash column own the silhouette
        moonMat.uniforms.uOpacity.value = 0;
        moonMesh.visible = false;

        const phase1StarW = 1.0 - smoothstep(0.16, 0.24, t);
        const totalStarW = Math.max(phase1StarW, starW);
        starMat.uniforms.uOpacity.value = totalStarW;
        starPoints.visible = totalStarW > 0.004;

        fgRidgeMid.visible = false;
        fgRidgeFront.visible = false;
        volcGroundUniforms.uOpacity.value = fgRidgeWeight;
        volcGround.position.y = -(1.0 - fgRidgeWeight) * 0.45;
        volcGround.visible = t > 0.66 && fgRidgeWeight > 0.004;
        volcBasaltMat.opacity = fgRidgeWeight;
        volcBasaltRocks.position.y = -(1.0 - fgRidgeWeight) * 0.45;
        volcBasaltRocks.visible = volcGround.visible;
        calderaMatMid.uniforms.uOpacity.value = fgRidgeWeight;
        calderaMatFar.uniforms.uOpacity.value = fgRidgeWeight;
        calderaMid.visible = volcGround.visible;
        calderaFar.visible = volcGround.visible;
        // Very thin translucent haze (0.14 max) tucked strictly in distant crease behind foothills
        duskHazeMat.opacity = fgRidgeWeight * 0.14;
        duskHaze.visible = volcGround.visible;

        const p1LightW = 1.0 - smoothstep(0.16, 0.28, t);
        tmpHemiSky.copy(cHemiNightSky).lerp(cHemiDaySky, dayW);
        tmpHemiGround.copy(cHemiNightGround).lerp(cHemiDayGround, dayW);
        indigoHemiLight.color.copy(tmpHemiSky);
        indigoHemiLight.groundColor.copy(tmpHemiGround);
        indigoHemiLight.intensity = 0.88 * p1LightW + 0.95 * dayW;
        phase1KeyLight.intensity = 2.6 * p1LightW;
        directionalLight.color.copy(tmpLight);
        directionalLight.intensity = (1.05 + 1.55 * dayW) * (1.0 - p1LightW); // 2.6 warm-white key in Scene 2
        directionalLight.position.set(5 + dayW * 1.5, 5 + dayW * 0.2, 5 - dayW * 1.0);

        // Update shader uniforms
        material.uniforms.uScroll.value = t;
        material.uniforms.uIceWeight.value = iceWeight;
        material.uniforms.uKeelWeight.value = keelWeight;
        material.uniforms.uKeelUplift.value = keelUplift;
        material.uniforms.uPeaksWeight.value = peaksWeight;
        material.uniforms.uMeltProgress.value = meltProgress;
        material.uniforms.uWaterfallWeight.value = waterfallWeight;
        material.uniforms.uVolcanoWeight.value = volcanoWeight;
        material.uniforms.uLavaWeight.value = lavaWeight;

        // Scene 1 Dark Rippled Polar Reflector -> Scene 2 Calm Glacial Alpine Lake (0.22 -> 0.36, fades out 0.60 -> 0.70)
        const lakeWeight = smoothstep(0.22, 0.36, t) * (1.0 - smoothstep(0.60, 0.70, t));
        const totalWaterOpacity = Math.max(waterWeight, lakeWeight * 0.96);
        waterReflectorMat.uniforms.uOpacity.value = totalWaterOpacity;
        waterReflectorMat.uniforms.uLakeWeight.value = lakeWeight;
        waterReflector.visible = totalWaterOpacity > 0.005;
        const shelfWeight = 1.0 - smoothstep(0.14, 0.22, t);
        for (let i = 0; i < distantShelves.length; i++) {
          distantShelves[i].mat.opacity = 0.85 * shelfWeight;
          distantShelves[i].mesh.visible = shelfWeight > 0.005;
        }
        for (let i = 0; i < mistyAuroraRibbons.length; i++) {
          mistyAuroraRibbons[i].mat.uniforms.uOpacity.value = mistyAuroraRibbons[i].baseOpacity * auroraWeight;
          mistyAuroraRibbons[i].mesh.visible = auroraWeight > 0.005;
        }
        waterMaterial.uniforms.uOpacity.value = 0.0;
        water.visible = false;

        for (let i = 0; i < snowLayers.length; i++) {
          snowLayers[i].mat.opacity = snowLayers[i].baseOpacity * snowWeight;
          snowLayers[i].points.visible = snowWeight > 0.005;
        }

        for (let i = 0; i < bgRidges.length; i++) {
          const r = bgRidges[i];
          r.mat.uniforms.uOpacity.value = ridgeWeight * 0.94;
          r.mat.uniforms.uAlpineWeight.value = peaksWeight;
          r.mesh.position.y = r.baseY - (1.0 - ridgeWeight) * 3.8;
          r.mesh.visible = t > 0.16 && ridgeWeight > 0.005;
        }

        // 2 ultra-thin, slow-drifting valley mist ribbons nestled between far-shore pines & distant ridges (0.20–0.24 opacity)
        for (let i = 0; i < valleyFogPlanes.length; i++) {
          if (i === 0) {
            valleyFogPlanes[i].mat.opacity = 0.20 * peaksWeight;
            valleyFogPlanes[i].mesh.visible = peaksWeight > 0.01;
          } else if (i === 1) {
            valleyFogPlanes[i].mat.opacity = 0.24 * peaksWeight;
            valleyFogPlanes[i].mesh.visible = peaksWeight > 0.01;
          } else {
            valleyFogPlanes[i].mat.opacity = 0;
            valleyFogPlanes[i].mesh.visible = false;
          }
        }

        for (let i = 0; i < clouds.length; i++) {
          const cl = clouds[i];
          cl.mat.opacity = cl.baseOpacity * cloudWeight;
          cl.mesh.visible = cloudWeight > 0.005;
        }

        // Cluttering Phase 2 elements permanently hidden
        rainbow.visible = false;
        waterfallMesh.visible = false;
        waterfallMist.visible = false;
        treelineGroup.visible = false;
        fgDawnRidge.visible = false;

        // Scene 2 continuous meadow terrain & 7-species vertex-colored flora (hidden < 0.24 & > 0.64)
        const s2FoliageW = smoothstep(0.24, 0.34, t) * (1.0 - smoothstep(0.56, 0.64, t));
        s2FoothillMat.opacity = s2FoliageW;
        s2Foothill.position.y = -(1.0 - s2FoliageW) * 0.45;
        s2Foothill.visible = s2FoliageW > 0.005;

        floraUniforms.uReveal.value = s2FoliageW;
        floraUniforms.uOpacity.value = s2FoliageW;
        floraGroup.position.y = -(1.0 - s2FoliageW) * 0.45;
        floraGroup.visible = s2FoliageW > 0.005;
        for (let i = 0; i < floraInstancedMeshes.length; i++) {
          if (!floraInstancedMeshes[i].usesCustomOpacity) {
            floraInstancedMeshes[i].mat.opacity = s2FoliageW;
          }
        }

        // Leftover pink/white sakura petals removed for clean alpine Scene 2
        sakuraMat.uniforms.uOpacity.value = 0.0;
        sakuraInst.visible = false;

        // Snow-dust (#E2F1FA) -> dark drifting volcanic ash flecks (#52525B) across Phase 3
        const ashT = smoothstep(0.60, 0.68, t);
        tmpDust.copy(cDustSnow).lerp(cDustAsh, ashT);
        snowDustMat.color.copy(tmpDust);
        snowDustMat.opacity = (0.55 + (0.42 - 0.55) * ashT) * snowDustWeight;
        snowDust.visible = snowDustWeight > 0.005;

        birdMat.opacity = 0.82 * birdsWeight;
        birdsGroup.visible = t > 0.28 && t < 0.46 && birdsWeight > 0.005;

        // Turbulent cooling embers strictly hidden until progress > 0.52
        emberMat.uniforms.uOpacity.value = emberWeight;
        emberPoints.visible = t > 0.60 && emberWeight > 0.005;
        particlesMesh.visible = false;
        fountainParticles.visible = false;

        // Act 1 keyframes (0.00 -> 1.00; 100% dark basaltic volcano by 0.62, Act 2 enters ~0.667)
        let p = 0;
        if (t <= 0.20) {
          p = (t / 0.20) * 0.35;
        } else if (t <= 0.42) {
          p = 0.35 + ((t - 0.20) / 0.22) * 0.70;
        } else if (t <= 0.62) {
          p = 1.05 + ((t - 0.42) / 0.20) * 0.95;
        } else {
          p = 2.0;
        }

        targetFountainTime = Math.max(0, (p - 1.2) * 2.5) + Math.max(0, (t - 0.62) * 2.2);
        material.uniforms.uPhase.value = p;
        // Lock mountain Y rotation across Phase 2 & Phase 3 to preserve monumental scale
        const phase1Spin = t < 0.22 ? Math.sin((t / 0.22) * Math.PI) * 0.22 : 0.0;
        mesh.rotation.y = phase1Spin;
        onPhaseUpdateRef.current(p);

        // Spiky slope cones permanently disabled on the main massif
        trees.visible = false;
        trees.count = 0;

        // Hard zero-bleed isolation at pure Phase 2 (0.34..0.56) and pure Phase 3 (>= 0.74)
        if (t >= 0.34 && t <= 0.56) {
          if (!fallbackDisposed) mesh.visible = false;
          volcGround.visible = false;
          volcBasaltRocks.visible = false;
          calderaMid.visible = false;
          calderaFar.visible = false;
          duskHaze.visible = false;
          craterHalo.visible = false;
          emberPoints.visible = false;
          for (let i = 0; i < plumeCount; i++) plumeSprites[i].mesh.visible = false;
          for (let i = 0; i < floatingIceFragments.length; i++) floatingIceFragments[i].mesh.visible = false;
          for (let i = 0; i < mistyAuroraRibbons.length; i++) mistyAuroraRibbons[i].mesh.visible = false;
          for (let i = 0; i < distantShelves.length; i++) distantShelves[i].mesh.visible = false;
          for (let i = 0; i < snowLayers.length; i++) snowLayers[i].points.visible = false;
          seaSmoke.visible = false;
        } else if (t >= 0.74) {
          if (!fallbackDisposed) mesh.visible = false;
          s2Foothill.visible = false;
          floraGroup.visible = false;
          waterReflector.visible = false;
          water.visible = false;
          birdsGroup.visible = false;
          sakuraInst.visible = false;
          rainbow.visible = false;
          waterfallMesh.visible = false;
          waterfallMist.visible = false;
          treelineGroup.visible = false;
          fgDawnRidge.visible = false;
          for (let i = 0; i < floatingIceFragments.length; i++) floatingIceFragments[i].mesh.visible = false;
          for (let i = 0; i < bgRidges.length; i++) bgRidges[i].mesh.visible = false;
          for (let i = 0; i < valleyFogPlanes.length; i++) valleyFogPlanes[i].mesh.visible = false;
          for (let i = 0; i < clouds.length; i++) clouds[i].mesh.visible = false;
          for (let i = 0; i < godRays.length; i++) godRays[i].mesh.visible = false;
          for (let i = 0; i < cloudRiver.length; i++) cloudRiver[i].mesh.visible = false;
          for (let i = 0; i < mistyAuroraRibbons.length; i++) mistyAuroraRibbons[i].mesh.visible = false;
          for (let i = 0; i < distantShelves.length; i++) distantShelves[i].mesh.visible = false;
          for (let i = 0; i < snowLayers.length; i++) snowLayers[i].points.visible = false;
          seaSmoke.visible = false;
        }
    };

    const renderFrame = () => {
      glCtx.pixelStorei(glCtx.UNPACK_FLIP_Y_WEBGL, false);
      glCtx.pixelStorei(glCtx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      if (isMobileMode) {
        // EffectComposer sets renderer.autoClear = false; clear color+depth+stencil before direct renders
        renderer.state.buffers.depth.setMask(true);
        renderer.clear(true, true, true);
        renderer.render(scene, camera);
      } else {
        composer.render();
      }
    };

    ScrollTrigger.create({
      trigger: '#scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        if (capturedPhaseProgress !== null) return;
        applyScrollState(self.progress);
      },
    });

    let prevElapsed = 0;
    const animate = () => {
      if (isDisposed || !isLoopRunning) return;
      const elapsedTime = clock.getElapsedTime();
      const delta = Math.min(0.05, Math.max(0.001, elapsedTime - prevElapsed));
      prevElapsed = elapsedTime;
      const tAnim = prefersReducedMotion ? 0 : elapsedTime;
      // Frame-rate-independent damping on mobile touch-flicks (instant when locked for capture or on desktop)
      if (isMobileMode && capturedPhaseProgress === null) {
        currentProgress = THREE.MathUtils.damp(currentProgress, targetProgress, 6, delta);
      } else {
        currentProgress = targetProgress;
      }

      material.uniforms.uTime.value = tAnim;
      particlesMaterial.uniforms.uTime.value = tAnim;
      waterMaterial.uniforms.uTime.value = tAnim;
      waterfallMat.uniforms.uTime.value = tAnim;
      starMat.uniforms.uTime.value = tAnim;
      sakuraMat.uniforms.uTime.value = tAnim;
      skyMat.uniforms.uTime.value = tAnim;
      floraUniforms.uTime.value = tAnim;
      for (let i = 0; i < bgRidges.length; i++) {
        bgRidges[i].mat.uniforms.uTime.value = tAnim;
      }
      waterReflectorMat.uniforms.uTime.value = tAnim;
      archUniforms.uTime.value = tAnim;
      for (let i = 0; i < mistyAuroraRibbons.length; i++) {
        mistyAuroraRibbons[i].mat.uniforms.uTime.value = tAnim;
      }
      // Whisper-thin low waterline mist anchoring iceberg_hero base
      seaSmokeMat.uniforms.uTime.value = tAnim;
      seaSmokeMat.uniforms.uOpacity.value = waterWeight * (1.0 - smoothstep(0.16, 0.24, currentProgress));
      seaSmoke.position.set(archDesktopX, 0.04, archZ);
      seaSmoke.visible = waterWeight > 0.005 && currentProgress <= 0.245;

      // Gentle horizontal mouse parallax (±0.18 in Phase 3) & clamped vertical parallax (±0.05 in Phase 3)
      pointerX += (pointerTargetX - pointerX) * 0.04;
      pointerY += (pointerTargetY - pointerY) * 0.04;
      baseCamX += (targetCamX - baseCamX) * 0.08;
      baseCamY += (targetCamY - baseCamY) * 0.08;
      baseCamZ += (targetCamZ - baseCamZ) * 0.08;
      baseCamPitch += (targetCamPitch - baseCamPitch) * 0.08;

      const phase3Blend = smoothstep(0.46, 0.56, currentProgress);
      const pxScale = isMobileMode ? 0 : 0.35 + (0.18 - 0.35) * phase3Blend;
      const pyScale = isMobileMode ? 0 : 0.35 + (0.05 - 0.35) * phase3Blend;
      const camPx = Math.max(-pxScale, Math.min(pxScale, pointerX * pxScale));
      const camPy = Math.max(-pyScale, Math.min(pyScale, pointerY * pyScale));

      const breathX = prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.4) * 0.08;
      const breathY = prefersReducedMotion ? 0 : Math.cos(elapsedTime * 0.35) * 0.025;
      // Periodic eruptive burst pulse driving fountain droplets & ultra-subtle micro-rumble (±0.002)
      const burstPulse = Math.pow(0.5 + 0.5 * Math.sin(tAnim * 1.15), 3.0);
      const tremorX = !prefersReducedMotion && currentProgress > 0.54 ? Math.sin(elapsedTime * 34.0) * 0.002 * burstPulse : 0;
      const tremorY = !prefersReducedMotion && currentProgress > 0.54 ? Math.cos(elapsedTime * 41.0) * 0.002 * burstPulse : 0;
      camera.position.set(
        baseCamX + breathX + camPx + tremorX,
        baseCamY + breathY + camPy + tremorY,
        baseCamZ
      );
      camera.rotation.set(baseCamPitch, 0, 0);

      volcGroundUniforms.uTime.value = tAnim;
      // Pulsing crater & lower-outflow PointLights casting real orange-amber rim highlights onto foothills & rocks
      const phase3LightAnimW = smoothstep(0.68, 0.80, currentProgress);
      craterLight.intensity =
        lavaWeight > 0.005
          ? lavaWeight * (3.2 + 0.9 * Math.sin(tAnim * 2.1) + 0.45 * Math.sin(tAnim * 4.7))
          : 0;
      outflowLight.intensity =
        phase3LightAnimW > 0.005
          ? phase3LightAnimW * (2.05 + 0.40 * Math.sin(tAnim * 1.85 + 0.9))
          : 0;
      craterHaloMat.uniforms.uTime.value = tAnim;

      // Consistent right-anchor X-offset across all 3 phases (+1.8 desktop, 0 mobile)
      const yBuoy = prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.55) * 0.08;
      const zBuoy = prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.35) * 0.015;
      const currentShiftX = desktopOffsetX * iceWeight + phase23OffsetX * (1.0 - iceWeight);
      const volcAnchorX = archDesktopX + 0.32 * (phase23OffsetX / 1.8);
      if (!fallbackDisposed) {
        mesh.position.x = currentShiftX;
        material.uniforms.uSubjectX.value = currentShiftX;
        mesh.position.y = yBuoy * iceWeight;
        mesh.rotation.z = zBuoy * iceWeight;
      }
      trees.position.x = currentShiftX;
      craterLight.position.set(volcAnchorX, 2.15, archZ);
      craterHalo.position.set(volcAnchorX, 2.22, archZ - 0.12);
      outflowLight.position.set(volcAnchorX + 0.18, 0.36, 2.55);
      volcGroundUniforms.uVentPos.value.set(volcAnchorX - 0.10, 1.35, archZ + 0.35);
      volcGroundUniforms.uOutflowPos.value.set(volcAnchorX + 0.18, 0.36, 2.55);
      volcGroundUniforms.uVolcCenter.value.set(volcAnchorX, archZ);

      // Smooth staggered scale-to-zero dissolve STRICTLY BEFORE waterFadeStart (0.16) — zero submerged ghosts
      const WATER_FADE_START = 0.16;
      const isNarrowMobile = window.innerWidth <= 768;
      const fragCountDenom = Math.max(1, floatingIceFragments.length - 1);
      for (let i = 0; i < floatingIceFragments.length; i++) {
        const frag = floatingIceFragments[i];
        const stagger = (i / fragCountDenom) * 0.03; // staggered organic melt order
        const dissolveStart = 0.04 + stagger;
        const dissolveEnd = WATER_FADE_START - 0.02 - (0.03 - stagger); // all hit 0.0 strictly by 0.14
        const fragScale = 1.0 - smoothstep(dissolveStart, dissolveEnd, currentProgress);
        frag.mesh.scale.setScalar(fragScale);
        frag.mesh.visible = fragScale > 0.001 && !(isNarrowMobile && frag.mobileHide);
        frag.mesh.position.x = archDesktopX + frag.dx * (isNarrowMobile ? 0.58 : 1.0);
        frag.mesh.position.y = -0.03 + (prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.65 + frag.phase) * 0.014);
        frag.mesh.position.z = archZ + frag.z;
        frag.mesh.rotation.z = -0.03 + (prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.40 + frag.phase) * 0.025);
      }

      // Single continuous 3-act morph mesh (Basis iceberg -> massif mountain -> volcano)
      if (heroGroup) {
        if (capturedPhaseProgress !== null) {
          heroUniforms.uReveal.value = 1.0;
        } else if (heroLoadTime !== null) {
          heroUniforms.uReveal.value = prefersReducedMotion
            ? 1.0
            : smoothstep(0.0, 0.30, Math.max(0, elapsedTime - heroLoadTime));
        }

        const massifIn = smoothstep(0.12, 0.42, currentProgress);
        const wVolcano = smoothstep(0.58, 0.74, currentProgress);
        const wMassif = massifIn * (1.0 - wVolcano);
        const wIce = Math.max(0.0, 1.0 - wMassif - wVolcano);
        // Sink volcano deeper (-0.24 on y) so lower flanks plunge solidly into the raised basalt foothill apron
        const volcSettle = wVolcano;

        heroUniforms.uTime.value = tAnim;
        heroUniforms.uProgress.value = currentProgress;
        heroUniforms.uMassifWeight.value = wMassif;
        heroUniforms.uVolcanoWeight.value = wVolcano;
        heroUniforms.uSunDir.value.copy(material.uniforms.uSunDir.value);
        heroUniforms.uLavaWeight.value = lavaWeight;

        // Locked consistent distance, scale, and right-half horizon anchor across ALL 3 acts (sink -0.18 Scene 2, -0.24 Scene 3)
        const desktopRatio = phase23OffsetX / 1.8;
        const anchorX = archDesktopX + 0.32 * desktopRatio;
        const anchorY = HERO_BASE_Y + 0.62;
        heroGroup.position.x = anchorX;
        heroGroup.position.y = anchorY + yBuoy * 0.14 * wIce - wMassif * 0.18 - volcSettle * 0.24;
        heroGroup.position.z = archZ;
        heroGroup.scale.setScalar(currentHeroScale * 0.64);
        heroGroup.rotation.y = 0;
        heroGroup.rotation.z = zBuoy * wIce;
        heroGroup.visible = heroUniforms.uReveal.value > 0.002;

        for (let i = 0; i < heroMeshes.length; i++) {
          const hm = heroMeshes[i];
          if (hm.mesh.morphTargetInfluences) {
            hm.mesh.morphTargetInfluences[hm.massifIdx] = wMassif;
            hm.mesh.morphTargetInfluences[hm.volcanoIdx] = wVolcano;
          }
        }
      }

      // 3-layer snow (Phase 1)
      if (snowWeight > 0.005 && !prefersReducedMotion) {
        for (let l = 0; l < snowLayers.length; l++) {
          const layer = snowLayers[l];
          const posAttr = layer.geo.attributes.position as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          const count = layer.seeds.length;
          for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            arr[i3 + 1] -= layer.speeds[i];
            arr[i3 + 0] += Math.sin(elapsedTime * 0.8 + layer.seeds[i]) * layer.windScale;
            if (arr[i3 + 1] < layer.yMin) {
              arr[i3 + 1] = layer.yMax;
              arr[i3 + 0] = (Math.random() - 0.5) * layer.xSpread * 2;
            }
            if (arr[i3 + 0] > layer.xSpread) arr[i3 + 0] = -layer.xSpread;
            if (arr[i3 + 0] < -layer.xSpread) arr[i3 + 0] = layer.xSpread;
          }
          posAttr.needsUpdate = true;
        }
      }

      // 2 ultra-thin slow-drifting valley mist ribbons nestled between far-shore pines & distant ridges
      if (peaksWeight > 0.01) {
        if (valleyFogPlanes[0]) {
          valleyFogPlanes[0].mesh.position.set(-2.4 + Math.sin(tAnim * 0.06) * 0.85, 0.24, -2.8);
        }
        if (valleyFogPlanes[1]) {
          valleyFogPlanes[1].mesh.position.set(1.8 + Math.cos(tAnim * 0.05) * 0.95, 0.36, -5.6);
        }
      }

      // Multi-depth white clouds scroll parallax + ambient drift
      if (cloudWeight > 0.005) {
        for (let i = 0; i < clouds.length; i++) {
          const cl = clouds[i];
          const rawX = cl.baseX + (currentProgress - 0.32) * cl.parallax + tAnim * cl.driftSpeed;
          cl.mesh.position.x = ((rawX + 12) % 24) - 12;
        }
      }

      // Cloud-coupled volumetric god rays
      if (godRayWeight > 0.005) {
        for (let i = 0; i < godRays.length; i++) {
          const gr = godRays[i];
          const pulse = 0.58 + 0.42 * Math.sin(currentProgress * 10.0 + tAnim * 0.4 + gr.phase);
          gr.mat.uniforms.uOpacity.value = gr.baseOpacity * godRayWeight * pulse;
          gr.mesh.visible = true;
        }
      } else {
        for (let i = 0; i < godRays.length; i++) {
          godRays[i].mesh.visible = false;
        }
      }

      // Grounded organic pine treeline anchored solidly below bottom edge (tallest tips ~8–10% height)
      if (treelineGroup.visible) {
        const tlZ = 1.95;
        const distToCam = Math.max(1.2, baseCamZ - tlZ);
        const tlScale = distToCam * 0.080;
        const bottomEdgeY = (baseCamY + breathY + pointerY * 0.35) - distToCam * 0.4142;
        treelineGroup.scale.setScalar(tlScale);
        treelineGroup.position.set(
          (baseCamX + breathX + pointerX * 0.35) * 0.32,
          bottomEdgeY - (1.0 - treelineWeight) * (distToCam * 0.14),
          tlZ
        );
      }

      // Waterfall base mist gentle breathing
      if (waterfallWeight > 0.005 && !prefersReducedMotion) {
        const pulse = 1.0 + Math.sin(elapsedTime * 1.6) * 0.08;
        waterfallMist.scale.set(0.72 * pulse, 0.46 * (1.0 + Math.cos(elapsedTime * 1.3) * 0.07), 1);
      }

      // Heavy Phase 2 cloud sprites permanently disabled (analytical valley mist runs in shader)
      for (let i = 0; i < riverCount; i++) {
        cloudRiver[i].mesh.visible = false;
      }

      // Smooth bottom-left foreground pine-slate ridge (sinks cleanly out by 0.48)
      if (fgDawnRidge.visible) {
        const d = Math.max(1.2, baseCamZ - 2.12);
        const bottomEdgeY = (baseCamY + breathY + pointerY * 0.35) - d * 0.4142;
        fgDawnRidge.position.y = bottomEdgeY + 0.04 - (1.0 - fgDawnWeight) * 1.15;
      }

      // Anchor summit snow spindrift plume directly off the locked right-side summit ridge
      snowDust.position.x = archDesktopX * 0.85;
      if (snowDustWeight > 0.005 && !prefersReducedMotion) {
        const ashSlow = 1.0 - smoothstep(0.48, 0.58, currentProgress) * 0.45;
        const posAttr = snowDustGeo.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < snowDustCount; i++) {
          const i3 = i * 3;
          arr[i3 + 0] += snowDustSpeed[i] * ashSlow;
          arr[i3 + 1] += Math.sin(elapsedTime * 0.45 + snowDustSeed[i]) * 0.0007 + 0.0008 * ashSlow;
          if (arr[i3 + 0] > 3.2 || arr[i3 + 1] > 3.3) {
            arr[i3 + 0] = -0.3 + Math.random() * 0.9;
            arr[i3 + 1] = 1.45 + Math.random() * 0.65;
          }
        }
        posAttr.needsUpdate = true;
      }

      // Seamless turbulent volcanic ash column tightly centered inside central crater vent with clean top-8% viewport fade
      if (plumeWeight > 0.005) {
        const dtPlume = prefersReducedMotion ? 0 : 0.016;
        for (let i = 0; i < plumeCount; i++) {
          const pm = plumeSprites[i];
          pm.age = (pm.age + pm.speed * dtPlume) % 1.0;
          const a = pm.age;
          const hEase = 1.0 - Math.pow(1.0 - a, 1.45);
          pm.mesh.visible = true;
          pm.mesh.position.set(
            volcAnchorX + (pm.seed - 0.5) * 0.12 + Math.pow(a, 1.38) * 1.65,
            1.98 + hEase * 2.75,
            archZ + (pm.seed - 0.5) * 0.16
          );
          const sc = 0.82 + a * 2.85; // wider overlapping turbulent sheets (no stacked spheres)
          pm.mesh.scale.set(sc * 1.24, sc * 0.90, 1);
          const fade = smoothstep(0.0, 0.14, a) * (1.0 - smoothstep(0.68, 1.0, a));
          pm.mat.uniforms.uOpacity.value = 0.92 * fade * plumeWeight;
          pm.mat.uniforms.uAge.value = a;
          pm.mat.uniforms.uTime.value = tAnim;
          pm.mat.uniforms.uRot.value = pm.rotOffset + tAnim * pm.rotSpeed;
        }
      } else {
        for (let i = 0; i < plumeCount; i++) {
          plumeSprites[i].mesh.visible = false;
        }
      }

      // Distant crease haze stays anchored strictly behind foothills (VolcanicGround + outcrops sit directly on getVolcanicHeight)
      if (duskHaze.visible) {
        duskHaze.position.set(1.2, 0.30, -3.8);
      }

      // Sparse slow-rising embers (30 from crater rim + 15 from right-side midground fissures; zero clutter over left text)
      if (emberPoints.visible && !prefersReducedMotion) {
        emberMat.uniforms.uOpacity.value = emberWeight * (0.42 + 0.58 * burstPulse);
        const dtSpark = 0.012;
        const posAttr = emberGeo.attributes.position as THREE.BufferAttribute;
        const lifeAttr = emberGeo.attributes.aLife as THREE.BufferAttribute;
        const pArr = posAttr.array as Float32Array;
        const lArr = lifeAttr.array as Float32Array;
        for (let i = 0; i < emberCount; i++) {
          const i3 = i * 3;
          emberAge[i] += dtSpark;
          if (emberAge[i] >= emberMaxAge[i]) {
            emberAge[i] -= emberMaxAge[i];
          }
          const age = emberAge[i];
          lArr[i] = age / emberMaxAge[i];
          if (i >= craterEmberCap) {
            // Fissure embers rising gently strictly from the localized lower-right cooling lava veins
            const fx = 1.65 + ((i * 0.29) % 1.45);
            const fz = 3.15 + ((i * 0.23) % 0.85);
            pArr[i3 + 0] = fx + Math.sin(tAnim * 0.7 + i) * 0.10;
            pArr[i3 + 1] = getVolcanicHeight(fx, fz) + 0.05 + age * 0.58;
            pArr[i3 + 2] = fz + Math.cos(tAnim * 0.55 + i) * 0.06;
          } else {
            pArr[i3 + 0] = volcAnchorX + emberBaseX[i] + Math.abs(emberVx[i]) * 0.48 * age + 0.14 * age * age;
            pArr[i3 + 1] = 2.02 + emberVy[i] * 0.72 * age - 0.5 * 1.45 * age * age;
            pArr[i3 + 2] = archZ + emberBaseZ[i] + emberVz[i] * 0.55 * age;
          }
        }
        posAttr.needsUpdate = true;
        lifeAttr.needsUpdate = true;
      }

      // Distant soaring birds
      if (birdsWeight > 0.005 && !prefersReducedMotion) {
        for (let i = 0; i < birds.length; i++) {
          const b = birds[i];
          const bx = b.baseX + ((elapsedTime * b.speed) % 7.5);
          b.group.position.set(bx > 3.8 ? bx - 7.5 : bx, b.baseY + Math.sin(elapsedTime * 0.8 + b.phase) * 0.14, b.baseZ);
          const flap = Math.sin(elapsedTime * 4.5 + b.phase) * 0.42;
          b.leftWing.rotation.z = -flap;
          b.rightWing.rotation.z = flap;
        }
      }

      if (particlesMaterial.uniforms.uWeatherOpacity.value > 0.005) {
        particlesMesh.rotation.y = tAnim * 0.05;
      }

      // Legacy fountain physics retired (upgraded cooling embers replace it)
      currentFountainTime += (targetFountainTime - currentFountainTime) * 0.05;

      renderFrame();
      animationFrameId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (isLoopRunning || isDisposed) return;
      isLoopRunning = true;
      animationFrameId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (!isLoopRunning) return;
      isLoopRunning = false;
      cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    };

    const updateCameraTargets = (t: number) => {
      // Locked desktop (>= 768px landscape) camera vs. portrait-aware mobile framing (lower 55% of screen, centered)
      const morphArc = Math.sin(smoothstep(0.10, 0.36, t) * Math.PI);
      const s2CamW = smoothstep(0.24, 0.34, t) * (1.0 - smoothstep(0.58, 0.66, t));
      if (isMobileMode) {
        targetCamX = 0;
        targetCamY = 1.05 + morphArc * 0.06 + s2CamW * 0.35;
        targetCamZ = 10.6;
        targetCamPitch = 0.135 + morphArc * 0.015 - s2CamW * 0.065;
      } else {
        targetCamX = morphArc * 0.28;
        targetCamY = 0.65 + morphArc * 0.08 + s2CamW * 0.52;
        targetCamZ = 7.6;
        targetCamPitch = 0.125 + morphArc * 0.022 - s2CamW * 0.092;
      }
    };

    const handleExitScroll = () => {
      if (capturedPhaseProgress !== null) return;
      const container = containerRef.current;
      if (!container) return;
      const sc = document.getElementById('scroll-container');
      const act1Height = sc ? Math.max(1, sc.offsetHeight) : Math.max(1, (window.innerHeight || 900) * 4.8);
      const maxPinScroll = Math.max(1, act1Height - (window.innerHeight || 900));
      const t = Math.max(0, Math.min(1, window.scrollY / maxPinScroll));
      targetProgress = t;
      if (!isMobileMode) {
        currentProgress = t;
      }

      updateCameraTargets(t);

      container.style.opacity = '1';
      if (window.scrollY >= act1Height + 140) {
        container.style.visibility = 'hidden';
        stopLoop();
      } else {
        container.style.visibility = 'visible';
        startLoop();
      }
    };

    window.addEventListener('scroll', handleExitScroll, { passive: true });
    window.addEventListener('resize', handleExitScroll, { passive: true });
    handleExitScroll();
    precompileAllShaders();

    // Dev-only isolated phase capture helper (locks pure phase, waits 2 rAFs, exports 0.92 WebP)
    if (import.meta.env.DEV) {
      const PHASE_PROGRESS: Record<HeroCapturePhase, number> = {
        glacier: 0.0,
        alpine: 0.45,
        volcano: 1.0,
      };
      const waitRaf = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

      window.__releaseHeroPhase = () => {
        capturedPhaseProgress = null;
        handleExitScroll();
        const sc = document.getElementById('scroll-container');
        const act1Height = sc ? Math.max(1, sc.offsetHeight) : Math.max(1, (window.innerHeight || 900) * 4.8);
        const maxPinScroll = Math.max(1, act1Height - (window.innerHeight || 900));
        applyScrollState(Math.max(0, Math.min(1, window.scrollY / maxPinScroll)));
      };

      window.__captureHeroPhase = async (phase: HeroCapturePhase) => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container || !(phase in PHASE_PROGRESS)) return;

        const lockedT = PHASE_PROGRESS[phase];
        capturedPhaseProgress = lockedT;
        targetProgress = lockedT;
        currentProgress = lockedT;
        heroUniforms.uReveal.value = 1.0;

        container.style.opacity = '1';
        container.style.visibility = 'visible';
        updateCameraTargets(lockedT);
        baseCamX = targetCamX;
        baseCamY = targetCamY;
        baseCamZ = targetCamZ;
        baseCamPitch = targetCamPitch;
        applyScrollState(lockedT);
        startLoop();

        await waitRaf();
        await waitRaf();

        renderFrame();

        const dataUrl = canvas.toDataURL('image/webp', 0.92);
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `hero-${phase}.webp`;
        document.body.appendChild(link);
        link.click();
        link.remove();
      };
    }

    if (isLoopRunning) {
      renderFrame();
    }

    return () => {
      isDisposed = true;
      stopLoop();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('resize', handleExitScroll);
      window.removeEventListener('scroll', handleExitScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (import.meta.env.DEV) {
        delete window.__captureHeroPhase;
        delete window.__releaseHeroPhase;
      }

      snowLayers.forEach((l) => {
        l.geo.dispose();
        l.mat.dispose();
      });
      snowTexture.dispose();
      valleyFogGeo.dispose();
      valleyFogTexture.dispose();
      valleyFogPlanes.forEach((vf) => vf.mat.dispose());
      cloudGeo.dispose();
      cloudTexture.dispose();
      clouds.forEach((cl) => cl.mat.dispose());
      godRayGeo.dispose();
      godRays.forEach((gr) => gr.mat.dispose());
      rainbowGeo.dispose();
      rainbowMat.dispose();
      waterfallGeo.dispose();
      waterfallMat.dispose();
      waterfallMistMat.dispose();
      riverGeo.dispose();
      cloudRiver.forEach((cr) => cr.mat.dispose());
      fgDawnGeo.dispose();
      fgDawnMat.dispose();
      sakuraGeo.dispose();
      sakuraMat.dispose();
      moonGeo.dispose();
      moonMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      duskHazeGeo.dispose();
      duskHazeMat.dispose();
      fgRidgeMidGeo.dispose();
      fgRidgeMidMat.dispose();
      fgRidgeFrontGeo.dispose();
      fgRidgeFrontMat.dispose();
      volcBasaltGeo.dispose();
      volcBasaltMat.dispose();
      volcGroundGeo.dispose();
      volcGroundMat.dispose();
      calderaGeoMid.dispose();
      calderaMatMid.dispose();
      calderaGeoFar.dispose();
      calderaMatFar.dispose();
      craterHaloGeo.dispose();
      craterHaloMat.dispose();
      plumeGeo.dispose();
      plumeSprites.forEach((pm) => pm.mat.dispose());
      emberGeo.dispose();
      emberMat.dispose();
      pineSilGeo.dispose();
      pineBackMat.dispose();
      pineFrontMat.dispose();
      s2ValleyGeo.dispose();
      s2FoothillMat.dispose();
      floraDisposables.geometries.forEach((g) => g.dispose());
      floraDisposables.materials.forEach((m) => m.dispose());
      snowDustGeo.dispose();
      snowDustMat.dispose();
      wingGeo.dispose();
      birdMat.dispose();
      bgRidges.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
      });
      seaSmokeGeo.dispose();
      seaSmokeMat.dispose();
      waterReflector.dispose();
      reflectorGeo.dispose();
      distantShelves.forEach((s) => {
        s.geo.dispose();
        s.mat.dispose();
      });
      mistyAuroraRibbons.forEach((a) => {
        a.geo.dispose();
        a.mat.dispose();
      });
      archDisposables.geometries.forEach((g) => g.dispose());
      archDisposables.materials.forEach((m) => m.dispose());

      composer.dispose();
      bloomEffect.dispose();
      noiseEffect.dispose();
      vignetteEffect.dispose();
      toneMappingEffect.dispose();
      envRenderTarget.dispose();
      scene.environment = null;
      renderer.dispose();
      skyGeo.dispose();
      skyMat.dispose();
      if (!fallbackDisposed) {
        geometry.dispose();
        material.dispose();
      }
      heroDisposables.geometries.forEach((g) => g.dispose());
      heroDisposables.materials.forEach((m) => m.dispose());
      heroDisposables.textures.forEach((tex) => tex.dispose());
      waterGeometry.dispose();
      waterMaterial.dispose();
      treeGeometry.dispose();
      treeMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      fountainGeometry.dispose();
      fountainMaterial.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default GlacierScene;
