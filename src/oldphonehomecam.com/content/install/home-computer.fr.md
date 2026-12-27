---
title: "Un ordinateur Linux"
heading: "Installer l’ordinateur de la maison sous Linux"
description: "Utilisez un vieil ordinateur portable ou un mini PC sous Linux pour garder les vidéos de vos caméras de surveillance. Installez le logiciel avec un assistant de programmation par IA ou à la main, à partir d’un paquet prêt à installer."
job: home
icon: computer
weight: 10
gain: "Garde toutes vos vidéos chez vous, gratuitement, et fonctionne sans Internet. Un vieil ordinateur portable suffit."
---
L’ordinateur de la maison garde les vidéos, permet à votre famille d’ouvrir la page des caméras et prépare le résumé du jour. Installez-le avant d’ajouter une caméra.

## Ce que vous pouvez faire

- Garder vos vidéos chez vous, sous forme de simples fichiers dans des dossiers par caméra et par jour.
- Enregistrer, regarder en direct et voir les résumés gratuitement, avec autant de caméras que votre ordinateur et son disque peuvent en gérer.
- Enregistrer et regarder chez vous avec le Wi-Fi, même en cas de panne d’Internet.
- Laisser le logiciel se relancer automatiquement au redémarrage. Quand la place manque, il efface d’abord les vidéos les plus anciennes.

## Ce qu’il vous faut

- Un ordinateur Linux qui reste allumé, avec 1 Go de mémoire. Comptez environ 2 Go si vous compilez le logiciel vous-même.
- Environ 0,5 à 0,9 Go d’espace disque par caméra et par jour.
- Le Wi-Fi de la maison ou un câble réseau.

## Installer le logiciel avec un assistant de programmation par IA

Sur cet ordinateur, collez le texte ci-dessous dans Claude Code, Codex ou un autre assistant de programmation par IA.

```prompt
Installe Old Phone Home Cam sur cet ordinateur Linux pour qu’il centralise les caméras de ma maison. Clone https://github.com/oldphonehomecam/oldphonehomecam et suis pas à pas la section "Setting up a home" de son fichier AGENTS.md. Parle-moi en français.
```

L’assistant vous demande le nom de la maison et où garder les vidéos, puis installe ce qui manque. Vous lancez les commandes qui demandent le mot de passe de votre ordinateur. Vous choisissez vous-même le mot de passe du propriétaire. L’IA ne le voit jamais.

## Installer le paquet à la main {#or-by-hand}

Si vous utilisez Debian 12, Ubuntu 24.04 ou une version plus récente, téléchargez le paquet prêt à installer.

```sh
sudo apt update && sudo apt install -y ffmpeg curl
curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-x86_64.tar.gz
tar xzf oldphonehomecam-linux-x86_64.tar.gz
cd oldphonehomecam
./install.sh
```

Le programme vous demande le nom de la maison, où garder les vidéos et le mot de passe du propriétaire. Sur un téléphone connecté au même Wi-Fi, ouvrez l’adresse qu’il affiche, par exemple `http://192.168.1.10:8766/`.

## Compiler le logiciel vous-même

Pour une autre distribution Linux ou pour toujours avoir le code le plus récent, suivez ces étapes.

1. Récupérez le code et vérifiez ce qui manque.

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ```

2. Installez ce que le programme indique, puis lancez cette commande.

   ```sh
   ./install.sh
   ```

   Sur un petit ordinateur, la première compilation prend 10 à 30 minutes.

## Vérifier que l’installation fonctionne

La page affiche le nom de votre maison et les options « Voir les caméras » et « Utiliser cet appareil comme caméra ». Vous pouvez maintenant [ajouter votre première caméra](/install/#cameras).

## En cas de problème

- **La page ne s’ouvre pas sur les téléphones.** Le pare-feu de l’ordinateur est peut-être activé. Le programme d’installation affiche la commande qui autorise l’accès depuis le réseau de la maison uniquement. Un Wi-Fi invité empêche aussi les appareils de communiquer entre eux.
- **Un vieil ordinateur portable s’arrête quand vous rabattez l’écran.** Dans les réglages d’alimentation, configurez-le pour qu’il reste allumé quand l’écran est rabattu.
- **Pour faire une mise à jour plus tard,** décompressez un [nouveau paquet](https://github.com/oldphonehomecam/oldphonehomecam/releases) au même endroit pour remplacer l’ancien, ou lancez `git pull` si vous avez compilé le logiciel vous-même. Relancez ensuite `./install.sh`. Le programme ne vous pose aucune question.
