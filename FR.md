# Carte 3D pour Home Assistant

Version communautaire fournie telle quelle, sans assistance ni mises à jour promises. Pour modifier le projet, créez votre propre copie GitHub. Merci de ne pas envoyer de demandes privées.

Le véhicule simplifié inclus sert à la démonstration. Le modèle commercial de la vidéo personnelle est exclu.

## Personnaliser la carte avec une IA

Copiez le [prompt français](PROMPT-IA-FR.md) ou le [prompt anglais](AI-ASSISTANT-PROMPT.md) dans votre assistant. Commencez avec la démo gratuite. Conservez vos identifiants et vos renseignements personnels hors de la conversation.

[FAQ](FAQ.md#fr) · [Préparation 3D](MODEL-PREPARATION.md#fr) · [Modèle commercial facultatif de la vidéo](https://3dexport.com/3d-model-polestar-2-2024-686243)

Le modèle acheté demande une conversion et un réglage des boutons. Aucune assistance individuelle n’est fournie.

## Installation manuelle

1. Décompressez le ZIP et copiez le contenu de `card/` dans `/config/www/polestar-3d/`. Si vous venez de créer www, redémarrez Home Assistant.
2. Paramètres → Tableaux de bord → ⋮ → Ressources. Ajoutez le module JavaScript `/local/polestar-3d/polestar-3d-card.js?v=1`. Activez le mode avancé si nécessaire. Rechargez la page.
3. Ajoutez une carte manuelle dans une vue Panneau.

```yaml
type: custom:polestar-3d-card
language: fr
demo: true
```

La démonstration utilise des données fictives et bloque les commandes. Sur ordinateur, vous pouvez aussi lancer `python -m http.server 8080 --bind 127.0.0.1` depuis la racine du projet et ouvrir http://127.0.0.1:8080/demo.html.

## Connexion à une voiture

Configurez [Unofficial Polestar](https://github.com/kildahldev/unofficial-polestar-api). Dans Outils de développement → États, trouvez le capteur de batterie. Si son nom est `sensor.exemple_auto_battery_level`, utilisez le YAML complet suivant en adaptant le préfixe.

```yaml
type: custom:polestar-3d-card
language: fr
demo: false
vehicle_prefix: exemple_auto
commands: false
```

Vérifiez que toutes les entités partagent ce préfixe et que les valeurs correspondent à l’application officielle. Les unités attendues sont %, km, °C et W. Voir le [tableau des entités et les coordonnées des boutons](README.md).

Avec `commands: true`, les actions confirmées agissent sur la voiture. Le haut indique l’état rapporté, le bas l’action proposée. Le coffre se déverrouille. Le préconditionnement se démarre ou s’arrête. Recharge ouvre le détail de la puissance. Vérifiez le résultat sur le véhicule. Réservez l’accès aux personnes autorisées. La confirmation ne remplace pas les permissions.

## Dépannage

- Carte inconnue — vérifiez l’URL du module, supprimez les doublons et faites Ctrl + F5.
- Véhicule absent — vérifiez WebGL 2 et la présence des fichiers GLB, HDR et JavaScript dans le même dossier.
- Commandes grisées — vérifiez les options, les entités et la disponibilité de la voiture.
- Autre modèle — utilisez `model: voiture.glb` et `hotspots: false` si les boutons sont mal positionnés. Utilisez un modèle autonome que vous pouvez diffuser. Les fichiers de www sont accessibles sans authentification à toute personne pouvant joindre leur URL. Aucun secret, modèle privé ou fichier de sauvegarde dans ce dossier.
