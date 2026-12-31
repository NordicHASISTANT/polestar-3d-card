# Preparing a vehicle model / Préparer un modèle 3D

[English AI prompt](AI-ASSISTANT-PROMPT.md) · [Prompt français](PROMPT-IA-FR.md) · [FAQ](FAQ.md)

## English

**No purchase required.** The included demo.glb is a simplified original EV. The personal video used [Polestar 2 2024 by WmodelingStudio on 3DExport](https://3dexport.com/3d-model-polestar-2-2024-686243). That purchase supplies source assets. The custom conversion, reflections on the vehicle and button coordinates in the video are not included in the purchase.

1. **Rights first.** Review the licence before uploading, converting or hosting. A GLB remains downloadable. Keep licensed models out of public repositories and out of any web directory unless your licence permits that use. [Home Assistant serves www without authentication](https://www.home-assistant.io/integrations/http/).
2. **Prepare a copy.** In Blender, inspect object names, transforms and UVs. The grouped version is convenient for a static car. Use separate objects if you plan to build your own animations. The community card does not animate doors. Keep a source backup.
3. **Materials.** For Midnight, connect the matching colour and metallic maps to Principled BSDF. Use sRGB for base colour, Non-Color for metallic, roughness and normals. Check the alpha mask on glass. A single transparent body material can make seats visible through doors.
4. **Export.** Export glTF 2.0 as GLB, with +Y up. Aim the nose toward +Z in the exported scene. Start with 2K body and 1K interior textures. Check seams and wheel arches before simplifying further. Avoid external textures and optional compression that requires extra decoders.
5. **Test offline.** Put a permitted file named vehicle.glb alongside demo.glb. In a local copy of demo.html set the configuration to {demo:true, model:'vehicle.glb', hotspots:false}. Follow the [localhost instructions](README.md#installation). Rotate all the way around and check reflections on a phone.
6. **Calibrate.** Use the exported model coordinates, not pixel positions. Supply points in this order — left lock, right lock, trunk, windshield, charge port. The five outward directions are fixed in the JavaScript. A reversed or mirrored car may need reorientation. Remove hotspots: false to test the buttons.

## FR

**Aucun achat requis.** Le véhicule fourni est générique. La vidéo personnelle utilise [Polestar 2 2024 de WmodelingStudio sur 3DExport](https://3dexport.com/3d-model-polestar-2-2024-686243). L’achat fournit les fichiers sources. La conversion, le rendu et les coordonnées des boutons de la vidéo restent à réaliser.

1. Vérifiez les droits de conversion, de téléversement et d’hébergement. Un GLB reste téléchargeable. Gardez les modèles sous licence hors des dépôts publics. Les fichiers de www sont accessibles sans authentification Home Assistant. Utilisez uniquement les ressources dont la licence permet cet usage.
2. Ouvrez une copie dans Blender. Vérifiez les objets, les transformations et les UV. La version regroupée convient à la carte. Les objets séparés facilitent le développement d’animations futures. La carte communautaire n’anime pas les portières.
3. Pour Midnight, reliez les textures de couleur et de métal correspondantes au shader Principled BSDF. Utilisez sRGB pour la couleur et Non-Color pour les données de métal, de rugosité et de normales. Vérifiez le masque alpha des vitres pour éviter de voir les sièges à travers les portes.
4. Exportez en glTF 2.0, format GLB autonome, haut vers +Y et nez vers +Z dans la scène exportée. Commencez avec des textures 2K pour la carrosserie et 1K pour l’intérieur. Vérifiez les joints et les roues avant toute réduction supplémentaire. Évitez les décodeurs externes.
5. Pour un essai local, placez vehicle.glb à côté de demo.glb et utilisez {demo:true, model:'vehicle.glb', hotspots:false} dans une copie de demo.html. Suivez le [guide local](FR.md). Testez la rotation sur téléphone.
6. Réglez les points XYZ du modèle exporté dans cet ordre — serrure gauche, serrure droite, coffre, pare-brise, trappe de recharge. Les normales sont fixes dans le JavaScript. Réorientez le modèle si les boutons apparaissent du mauvais côté. Retirez hotspots: false pour les vérifier.

### Example / Exemple

```yaml
type: custom:polestar-3d-card
language: fr
demo: true
commands: false
model: vehicle.glb
hotspots: false
```

**Rollback / Retour en arrière** — Remove model, points and hotspots to restore the included car. Retirez model, points et hotspots pour retrouver le véhicule fourni.
