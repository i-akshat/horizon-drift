# 3D Production Pipeline

## Purpose and authority

The current Deccan Ridge world is primarily procedural in the existing Three.js engine. Blender-authored GLB is an incremental asset source, not a renderer migration. First targets should be hero vehicles, signature roadside landmarks and garage props where silhouette and material detail create visible value. Keep existing procedural fallbacks until a replacement passes visual, performance, loading and licensing checks.

## Asset brief and authoring

Every asset starts with a one-page brief: gameplay/view distance, silhouette, dimensions, material response, lighting conditions (day/night/wet), quality tiers, collision needs, owner, source and license. Use metric scale and a project convention for forward/up axes; define the car origin at ground-plane center and named wheel/door/light attachment points. Separate visual meshes from simple collision proxies. Name nodes predictably (for example `vehicle_body`, `wheel_fl`, `lamp_head_left`); avoid Blender-generated numeric suffixes as API.

Model for target view, not close-up marketing alone. Keep topology clean around silhouette and articulation, remove hidden faces, avoid unnecessary modifiers in export, apply transforms, use consistent normals, UV unwrap, and pack only required textures. Materials use glTF metallic-roughness PBR with restrained emissive values and correct color spaces. Validate paint under neutral studio, direct sun, dusk and rain lighting. Do not bake lighting that conflicts with dynamic time/weather.

## Export and optimization gates

1. Save editable `.blend` source outside runtime payload where practical; version it with the asset and record Blender/exporter version.
2. Export binary `.glb` with only required scene, meshes, materials, textures and animations. Confirm scale, orientation, pivots, names, tangents and texture paths in a clean import.
3. Establish LOD0/LOD1/LOD2 or a documented distance simplification plan for repeated trackside assets. Batch repeated vegetation and props where the renderer permits; do not use a high-poly unique draw call for every tree.
4. Benchmark texture dimensions and GPU memory. Try KTX2/Basis only with a supported transcoder path and fallback. Try Draco or Meshopt only after measuring download and decode tradeoffs on target browsers.
5. Load through an explicit adapter with progress/error callbacks, dispose geometries/materials/textures on teardown, and keep a procedural fallback for optional presentation assets.
6. Compare the asset to the procedural incumbent at actual game camera distances and device quality tiers.

## Validation and manifest

`assets/manifest.json` is the runtime integrity manifest. It currently covers brand images and audio entries; it does not yet provide full 3D provenance or technical budgets. Extend it per asset with stable ID, runtime path, source URL, creator, exact license, attribution requirement, acquisition date, file bytes, format, dimensions/texture sizes, intended tier, hash and review status. Do not mark license as verified without a source record. CI should reject missing/zero-byte files and budget overruns; add GLB structural checks (magic/version, node/material/texture counts and expected named anchors) before accepting authored models.

## Release gate

A model is accepted only when it (a) improves the target shot, (b) loads and disposes cleanly, (c) is within a stated network and memory budget, (d) retains lower-tier fallback, (e) passes browser checks on at least Chromium, and (f) has a complete license record. No proprietary car badge, livery or branded mark is imported without rights. For candidate public assets, [Poly Haven states its library assets are CC0](https://polyhaven.com/license); retain the specific asset page and download details anyway. Blender's [glTF exporter guide](https://docs.blender.org/manual/en/3.3/addons/import_export/scene_gltf2.html) is the export reference.
