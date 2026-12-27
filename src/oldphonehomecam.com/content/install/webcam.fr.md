---
title: "Une webcam sur l’ordinateur de la maison"
heading: "Utiliser la webcam de l’ordinateur comme caméra de surveillance"
description: "Utilisez une webcam USB ou intégrée sur l’ordinateur de la maison sous Linux. Elle démarre avec l’ordinateur et enregistre même quand l’écran est éteint."
job: camera
icon: webcam
weight: 30
gain: "Démarre avec l’ordinateur et fonctionne sans Wi-Fi ni page à garder ouverte."
---
Un seul ordinateur fait les deux. Il enregistre et garde les vidéos de toutes les caméras.

## Ce que fait la webcam

- Elle démarre en même temps que l’ordinateur.
- Elle enregistre sans Wi-Fi, puisque la caméra est sur l’ordinateur de la maison.
- Vous n’avez pas à garder de page ouverte. Dans un environnement de bureau, un point rouge dans la barre indique que la caméra enregistre. Un clic l’arrête.

## Ce qu’il vous faut

- [L’ordinateur de la maison](/install/home-computer/), avec une webcam intégrée ou USB. Le module caméra du Raspberry Pi fonctionne aussi.

## Si vous configurez votre maison pour la première fois

Répondez **oui** quand le programme vous demande si vous voulez utiliser la webcam de cet ordinateur. Donnez-lui le nom de l’endroit où elle se trouve, par exemple « Bureau ». Si vous utilisez un assistant IA, dites-lui que vous voulez aussi utiliser la webcam.

## Si votre maison fonctionne déjà

1. Vérifiez que l’ordinateur détecte la webcam. La commande doit afficher `/dev/video0`. Pour le module caméra d’un Raspberry Pi, passez cette étape et utilisez `INPUT_DEV=rpicam` ci-dessous.

   ```sh
   ls /dev/video*
   ```

2. Dans le dossier `oldphonehomecam`, ajoutez la webcam aux réglages de votre maison et démarrez-la.

   ```sh
   cat >> ~/.config/homecam/homecam.env <<'END'
   CAM_NAME="Office"
   INPUT_DEV=/dev/video0
   SIZE=1280x720
   END
   sed "s#%h/projects/homecam#$PWD#g" systemd/homecam-camera.service > ~/.config/systemd/user/homecam-camera.service
   systemctl --user daemon-reload
   systemctl --user enable --now homecam-camera
   ```

3. Sur la page de votre maison, connectez-vous en tant que propriétaire et approuvez la webcam.

## Vérifier que la webcam fonctionne

Bougez devant la webcam, puis regardez la page de votre maison. Cette commande indique aussi si la webcam fonctionne.

```sh
systemctl --user status homecam-camera
```

## En cas de problème

- **La webcam redémarre sans arrêt.** Un autre programme l’utilise ou elle ne prend pas en charge la résolution 1280x720. Essayez `SIZE=640x480`, puis `systemctl --user restart homecam-camera`.
- **Pour l’arrêter,** lancez `systemctl --user disable --now homecam-camera`.
