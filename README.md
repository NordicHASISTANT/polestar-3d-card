# Polestar 3D Card for Home Assistant

**Community snapshot · No support or scheduled updates.** Fork it for changes. Please do not send private support requests.

[Guide français](FR.md) · [Troubleshooting and setup](#installation)

![Interactive demo with fictional data and the included generic EV](preview.png)

Rotate a vehicle, inspect range, battery and charging power, and optionally request door locking, unlocking, trunk release and preconditioning. The simplified EV is original. The commercial Polestar mesh seen in the author's personal dashboard is excluded. This independent project is unaffiliated with Polestar or Home Assistant.

## Customize your dashboard with AI

**Built with AI. Shared for everyone.** Copy the [English prompt](AI-ASSISTANT-PROMPT.md) or [prompt français](PROMPT-IA-FR.md) into your preferred assistant. Start with the free demo and work one step at a time. Keep credentials and personal details private.

[FAQ](FAQ.md) · [Model preparation](MODEL-PREPARATION.md) · [Optional commercial model from the video](https://3dexport.com/3d-model-polestar-2-2024-686243)

The purchased model requires conversion and calibration. No individual support is provided.

## Installation

1. Download the repository ZIP and extract it. Copy the **contents** of `card/` to `/config/www/polestar-3d/`. Keep all filenames and notices together. If you just created www, restart Home Assistant.
2. Under Settings → Dashboards → ⋮ → Resources add **JavaScript module** `/local/polestar-3d/polestar-3d-card.js?v=1`. Enable advanced mode if Resources is hidden. Reload the browser.
3. Add a manual card, ideally in a panel view. Start with this configuration.

```yaml
type: custom:polestar-3d-card
demo: true
language: en
```

For a standalone preview, run `python -m http.server 8080 --bind 127.0.0.1` in this extracted repository and open http://127.0.0.1:8080/demo.html. No account or vehicle required. Demo values are fictional and service calls are blocked.

## Live mode

Install and configure [Unofficial Polestar](https://github.com/kildahldev/unofficial-polestar-api) separately. Find your battery sensor in Developer Tools → States. For `sensor.example_ev_battery_level`, use the prefix below. All entities must share that prefix. Use **one** vehicle per card.

```yaml
type: custom:polestar-3d-card
language: en
demo: false
vehicle_prefix: example_ev
commands: false
```

Compare states with the official app before opting into `commands: true`. This allows real commands after confirmation. The top line shows reported lock state. The bottom button names the next action. Trunk requests unlocking only. Charging opens the power sensor. Preconditioning is on/off. Availability, delays and behavior depend on the integration and car. Check physical results independently. Use only with trusted users. Frontend controls do not enforce authorization.

Expected suffixes after the prefix and underscore

| Domain | Suffixes |
| --- | --- |
| sensor | battery_level, range, outside_temperature, charging_power |
| binary_sensor | charging, plugged_in, available |
| lock | lock |
| switch | climate |
| button | unlock_trunk |
| device_tracker | location |

Display assumes %, km, °C and W. Missing readings may appear as dashes. No polling or external account credentials are needed by the card.

## Model and privacy

To substitute a legally shareable, self-contained GLB, place it in the card folder and set `model: vehicle.glb`. Use a simple filename. Default hotspots fit the included mesh. Use `hotspots: false` to hide them or supply five XYZ points in model coordinates, ordered as in this example.

```yaml
points:
  - [2, 2, 0.2]       # left lock
  - [-2, 2, 0.2]      # right lock
  - [0, 1.9, -5]      # trunk
  - [0, 2.7, 1.8]     # windshield
  - [2, 2, -3.5]      # charging
```

Keep the nose toward +Z and up toward +Y. [Files under www are served without HA authentication](https://www.home-assistant.io/integrations/http/). Never put secrets, private models or backups there.

## Troubleshooting

- Unknown custom element — open the module URL on your HA host, check spelling, remove duplicate resources and hard reload.
- Missing car — check WebGL 2 and the browser Network tab for failed GLB, HDR or model-viewer.js requests.
- Disabled controls — demo mode, commands disabled, missing entities or unavailable vehicle. The mock preview has no HA history.
- Manual install only. No HACS listing. Test locally before enabling controls. No automated updates.

## Credits

MIT for original code and demo geometry. The winter background is AI-generated and the lighting map was derived from it. Both may be reused to the extent rights are held by the contributors. Google [model-viewer 4.0.0](https://www.npmjs.com/package/@google/model-viewer/v/4.0.0) is bundled locally, with its own notices including Lit and Three.js. See card/LICENSE-*.txt and embedded notices. Trademarks belong to their owners.
