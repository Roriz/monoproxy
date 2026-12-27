---
title: "Un Raspberry Pi"
heading: "Installer l’ordinateur de la maison sur un Raspberry Pi"
description: "Utilisez un Raspberry Pi avec un système 64 bits comme ordinateur de la maison pour Old Phone Home Cam. Il peut aussi enregistrer avec son propre module caméra."
job: home
icon: board
weight: 20
gain: "Un petit ordinateur silencieux que vous pouvez laisser allumé toute l’année. Il peut aussi enregistrer avec sa propre caméra."
---
Un Raspberry Pi fait tout ce que fait l’ordinateur de la maison, dans un boîtier qui tient derrière le routeur. Si vous y raccordez une caméra, elle peut servir de caméra de surveillance.

## Ce que vous pouvez faire

- Garder vos vidéos chez vous, regarder en direct et voir le résumé du jour, sans abonnement.
- Laisser l’ordinateur allumé toute l’année. Il consomme peu.
- Ajouter une caméra en branchant le module caméra du Pi ou une webcam USB.

## Ce qu’il vous faut

- Un Raspberry Pi avec Raspberry Pi OS **64 bits**. Dans un terminal, `getconf LONG_BIT` doit afficher `64`.
- Au moins 1 Go de mémoire.
- Un disque USB d’au moins 64 Go pour les vidéos. Le logiciel laisse toujours 20 Go libres. Les cartes mémoire s’usent quand on y écrit toute la journée.

## Installer le logiciel sur le Raspberry Pi

1. Branchez le disque USB et configurez-le pour qu’il soit monté à chaque redémarrage. Voici les commandes pour un disque avec une seule partition Linux, `/dev/sda1`, repérée avec `lsblk`.

   ```sh
   sudo mkdir -p /mnt/video
   echo "UUID=$(lsblk -no UUID /dev/sda1) /mnt/video ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
   sudo mount -a && sudo chown $USER /mnt/video
   ```

2. Téléchargez le paquet et installez-le.

   ```sh
   sudo apt update && sudo apt install -y ffmpeg curl
   curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-arm64.tar.gz
   tar xzf oldphonehomecam-linux-arm64.tar.gz
   cd oldphonehomecam
   ./install.sh
   ```

3. Répondez aux questions du programme. Il vous demande le nom de la maison, où garder les vidéos (`/mnt/video`) et le mot de passe du propriétaire. Pour utiliser la caméra du Pi, répondez **oui** à la question sur la webcam.
4. Sur un téléphone connecté au même Wi-Fi, ouvrez l’adresse que le programme affiche, par exemple `http://192.168.1.10:8766/`.

## Vérifier que l’installation fonctionne

La page affiche le nom de votre maison. Si vous avez ajouté la caméra du Pi, connectez-vous en tant que propriétaire pour la voir. Passez ensuite devant la caméra. Une vidéo apparaît sur la page.

## En cas de problème

- **« Ce système est en 32 bits. »** Installez Raspberry Pi OS en 64 bits.
- **Le programme indique qu’il n’a trouvé aucune webcam.** La commande `rpicam-hello --list-cameras` doit afficher la caméra. Si elle n’apparaît pas, vérifiez son câble.
- **Pour faire une mise à jour plus tard,** téléchargez le nouveau paquet, décompressez-le au même endroit pour remplacer l’ancien et relancez `./install.sh`. Le programme ne vous pose aucune question.
- **Un autre problème ?** [Posez votre question sur GitHub](https://github.com/oldphonehomecam/oldphonehomecam/issues) en indiquant votre modèle de Pi.
