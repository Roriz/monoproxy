---
title: "Un deuxième ordinateur de secours"
heading: "Ajouter un ordinateur de secours pour vos caméras"
description: "Ajoutez un deuxième ordinateur Linux à votre maison. Il garde une copie de toutes les vidéos et prend le relais en environ 30 secondes si l’ordinateur principal s’éteint."
job: home
icon: copies
weight: 30
gain: "Garde une copie de tout et prend le relais en environ 30 secondes si l’ordinateur principal s’éteint."
---
Si un ordinateur tombe en panne ou est débranché, l’autre prend le relais.

## Ce que fait l’ordinateur de secours

- Il garde une copie de toutes les vidéos, de toutes les images et de tous les réglages.
- Si l’ordinateur principal est éteint, le deuxième prend le relais en environ 30 secondes et les caméras s’y connectent.
- Quand l’ordinateur principal est de nouveau disponible, il récupère d’abord ce qui lui manque, puis reprend le relais. Vous n’avez rien à faire.

## Ce qu’il vous faut

- Une maison [déjà configurée](/install/home-computer/) et à jour, avec son mot de passe de propriétaire.
- Un deuxième ordinateur Linux qui reste allumé, sur le même réseau, avec assez de place pour sa propre copie des vidéos.

## Installer l’ordinateur de secours

1. Sur l’ordinateur **principal**, lancez la mise à jour depuis son dossier `oldphonehomecam`.

   ```sh
   git pull && ./install.sh
   ```

2. Sur le **deuxième** ordinateur, lancez ces commandes.

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ./install.sh --join
   ```

   Installez les éléments indiqués par `--check` avant de lancer la dernière commande. Le programme trouve alors votre maison sur le Wi-Fi et affiche un code.

3. Ouvrez la page de votre maison et connectez-vous en tant que propriétaire. La page vous indique que cet ordinateur veut rejoindre la maison. **Acceptez seulement si les deux affichent le même code.**

## Vérifier que l’installation fonctionne

Dans les réglages, la rubrique « Ordinateurs de la maison » affiche les deux appareils. La première copie peut prendre du temps si la maison a beaucoup de vidéos.

## En cas de problème

- **« Aucune maison trouvée. »** L’ordinateur principal est éteint ou n’est pas à jour, ou un pare-feu bloque le port UDP 5353.
- **Vous avez refusé la demande par erreur.** Relancez `./install.sh --join` sur le deuxième ordinateur.
