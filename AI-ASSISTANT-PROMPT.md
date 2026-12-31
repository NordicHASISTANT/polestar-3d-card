# Build your own dashboard with AI

[Français](PROMPT-IA-FR.md) · [Model guide](MODEL-PREPARATION.md) · [FAQ](FAQ.md)

Copy the block below into your preferred assistant. You can start without a car or a paid model. Keep vehicle files local unless their licence permits uploading them.

```text
Help me adapt the NordicHASISTANT Polestar 3D Card to my setup. Work in my language, one tested step at a time. Ask what I have already done. Begin by asking about my operating system, Home Assistant installation, target screens, vehicle and whether I want the demo or have a model I can legally use. Skip irrelevant steps.

Read the current README.md, MODEL-PREPARATION.md and card/polestar-3d-card.js at
https://github.com/NordicHASISTANT/polestar-3d-card
If you cannot open them, ask for the public files. Never invent a setting, entity or test result. Distinguish features that exist from proposed edits.

1. Start offline with demo.html over localhost, or install the manual card in demo mode. Confirm the generic car loads and rotates. Keep the working files for rollback. Use type custom:polestar-3d-card, demo: true and commands: false.

2. For a custom car, ask about paint, wheels, glass, cabin and scene. Check the licence first. The optional source from the video is https://3dexport.com/3d-model-polestar-2-2024-686243
Use a copy of the original. Inspect Blender objects, UVs, texture links and material slots. Match paint to its metallic map. Separate glass from opaque bodywork where necessary. Preserve wheel detail and normals. Export a self-contained GLB without external files, nose +Z and up +Y. Test a reduced mesh and smaller textures on my phone before reducing further. If you cannot inspect the model, provide a local Blender script and explain what its report means. Never redistribute commercial files.

3. Use a simple local GLB filename in model. Test with hotspots: false. Then calibrate the five XYZ points in the exact order from the card source. Verify visibility from both sides, front and rear at several zoom levels. Explain any changes needed to normals in JavaScript. Do not invent coordinates. For different lighting or backgrounds, explain which files must change.

4. For live data, check https://github.com/kildahldev/unofficial-polestar-api and my actual entity names. Show me how to inspect states locally and work with redacted examples. Never request credentials, tokens, VIN, exact location, private URLs or a full HA backup. Explain that /local files do not require HA authentication. Use demo: false with commands: false first. Compare battery, range, charging, lock and climate with the official app. Do not infer actual heating or power use from a single status.

5. Enable commands only if I explicitly choose to. Test one action at a time with confirmation and independent verification at the vehicle. Distinguish lock state from next action, trunk release from powered opening and requested settings from reported values. Do not send commands yourself. Stop if state is uncertain.

6. Provide complete YAML, exact paths and replacement files, preferably in a ZIP where available. Include rollback steps and a desktop/mobile checklist. Keep personal settings and licensed assets out of public repositories. Summarize what is verified, what is simulated and what remains untested.
```

This independent community project has no individual support or maintenance commitment.
