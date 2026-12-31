# FAQ

## English

**Why does my car look different from the video?** The public demo uses a generic EV. The licensed vehicle in the personal video is optional. See [model preparation](MODEL-PREPARATION.md).

**Can I try it without Home Assistant?** Yes. Run the local server described in [Installation](README.md#installation). Opening demo.html directly from disk may block JavaScript modules.

**Unknown custom element?** Confirm the resource path ends in polestar-3d-card.js?v=1, use JavaScript module and reload. The YAML type is custom:polestar-3d-card. The documentation release does not change the JavaScript version.

**Buttons missing or disabled?** Rotate the car. Check hotspots, vehicle availability and the prefix. Demo mode blocks actions. Live mode defaults to read-only for vehicle commands. Charging opens a sensor, not a charge controller.

**Can I set seat heating or a specific temperature?** This edition only starts and stops preconditioning. The reported target is not a cabin thermometer. A connected cable does not imply active charging.

**Where can I get help?** [Copy the AI prompt](AI-ASSISTANT-PROMPT.md) or ask a community forum with redacted examples. No personal support, issue queue or update schedule. Fork the project to make changes.

## FR

**Pourquoi la voiture diffère-t-elle de la vidéo ?** La démo inclut un véhicule générique. Le modèle commercial est facultatif. Voir le [guide 3D](MODEL-PREPARATION.md#fr).

**Puis-je essayer sans Home Assistant ?** Oui. Suivez la [procédure locale](FR.md). Une ouverture directe depuis le disque peut bloquer les modules JavaScript.

**Carte inconnue ?** Vérifiez le chemin polestar-3d-card.js?v=1, le type Module JavaScript et le YAML custom:polestar-3d-card. Rechargez le navigateur. Cette mise à jour documentaire conserve la version du JavaScript.

**Boutons absents ou grisés ?** Faites pivoter la voiture. Vérifiez hotspots, la disponibilité du véhicule et le préfixe. La démo bloque les actions. Les commandes réelles sont désactivées par défaut. Recharge ouvre un capteur.

**Peut-on régler les sièges et la température ?** Cette édition démarre ou arrête le préconditionnement. La consigne ne mesure pas la température intérieure. Une voiture branchée ne recharge pas forcément.

**Où trouver de l’aide ?** [Copiez le prompt IA](PROMPT-IA-FR.md) ou consultez un forum avec des exemples anonymisés. Aucune assistance individuelle ni mise à jour garantie. Vous pouvez créer votre propre copie du dépôt.
