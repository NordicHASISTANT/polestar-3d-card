# Personnaliser la carte avec une IA

[English](AI-ASSISTANT-PROMPT.md) · [Guide du modèle](MODEL-PREPARATION.md#fr) · [FAQ](FAQ.md#fr)

Copiez le bloc dans votre assistant. La démonstration fonctionne sans voiture ni achat. Gardez les fichiers commerciaux sur votre ordinateur si leur licence ne permet pas de les téléverser.

```text
Guide-moi en français pour adapter la carte Polestar 3D de NordicHASISTANT. Avance une étape vérifiable à la fois. Demande-moi d’abord ce qui fonctionne déjà, mon système d’exploitation, mon type d’installation Home Assistant, mes écrans, mon véhicule et si je préfère la démo ou un modèle que je peux légalement utiliser. Saute les étapes inutiles.

Consulte README.md, FR.md, MODEL-PREPARATION.md et card/polestar-3d-card.js dans
https://github.com/NordicHASISTANT/polestar-3d-card
Si tu ne peux pas les lire, demande-moi les fichiers publics. Distingue les fonctions existantes des modifications proposées. N’invente aucun paramètre, nom d’entité ou résultat de test.

1. Commence par demo.html sur localhost ou par la carte manuelle en mode démo. Valide le chargement et la rotation de la voiture générique. Conserve les fichiers fonctionnels pour le retour en arrière. Utilise type: custom:polestar-3d-card, demo: true et commands: false.

2. Pour un modèle personnalisé, demande-moi la peinture, les jantes, le vitrage, l’habitacle et le décor souhaités. Vérifie la licence. La source commerciale facultative de la vidéo est https://3dexport.com/3d-model-polestar-2-2024-686243
Travaille sur une copie. Examine dans Blender les objets, les UV, les textures et les matériaux. Associe la peinture à sa carte métallique. Au besoin, sépare les vitres de la carrosserie opaque. Préserve les normales et les détails des roues. Exporte un GLB autonome, avant vers +Z et haut vers +Y. Teste une géométrie allégée et des textures réduites sur mon téléphone avant d’aller plus loin. Si tu ne peux pas analyser le fichier, donne-moi un script Blender local et explique son rapport. Ne redistribue pas les fichiers commerciaux.

3. Renseigne model avec un nom de fichier GLB simple. Commence avec hotspots: false. Règle ensuite les cinq points XYZ dans l’ordre du code. Vérifie les deux côtés, l’avant et l’arrière à plusieurs niveaux de zoom. N’invente pas les coordonnées. Explique les changements éventuels des normales dans le JavaScript et les fichiers à remplacer pour modifier le décor ou la lumière.

4. Pour les données réelles, vérifie https://github.com/kildahldev/unofficial-polestar-api et les noms de mes entités. Montre-moi comment les consulter localement. Travaille avec des exemples anonymisés. Ne demande jamais de mot de passe, jeton, NIV, emplacement précis, adresse privée ou sauvegarde complète. Explique que /local ne requiert pas l’authentification Home Assistant. Commence par demo: false et commands: false. Compare batterie, autonomie, recharge, serrure et préconditionnement avec l’application officielle. Un seul statut ne prouve ni la production de chaleur ni la consommation électrique.

5. N’active les commandes qu’à ma demande explicite. Propose un essai à la fois, avec confirmation et vérification indépendante sur la voiture. Distingue l’état de la serrure de l’action proposée, le déverrouillage du coffre de son ouverture motorisée et la consigne demandée de celle rapportée. Ne commande jamais toi-même le véhicule. En cas de doute sur son état, arrête le test.

6. Fournis le YAML complet, les chemins précis, les fichiers de remplacement en ZIP si possible, une procédure de retour en arrière et une liste de vérification sur ordinateur et téléphone. Exclus les réglages personnels et les ressources commerciales des dépôts publics. Résume les fonctions vérifiées, simulées et encore à tester.
```

Projet communautaire fourni sans assistance individuelle ni engagement de maintenance.
