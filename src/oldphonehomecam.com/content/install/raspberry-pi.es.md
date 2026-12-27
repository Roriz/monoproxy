---
title: "Una Raspberry Pi"
heading: "Configura una Raspberry Pi para tus cámaras de seguridad"
description: "Usa una Raspberry Pi con un sistema de 64 bits como la computadora de la casa para Old Phone Home Cam. También puede grabar con su propio módulo de cámara."
job: home
icon: board
weight: 20
gain: "Una computadora pequeña y silenciosa para tu casa, que puedes dejar encendida todo el año. Su propia cámara también puede grabar."
---
Una Raspberry Pi hace todo lo que hace la computadora de la casa y cabe detrás del router. Si tiene cámara, puedes usarla como una de tus cámaras.

## Qué te ofrece

- Tus videos en casa, video en vivo y un resumen de cada día, sin suscripción.
- Una computadora que consume poca energía y que puedes dejar encendida todo el año.
- Una cámara más si conectas el módulo de cámara de la Pi o una cámara web USB.

## Qué necesitas

- Una Raspberry Pi con Raspberry Pi OS de **64 bits**. En una terminal, `getconf LONG_BIT` debe mostrar `64`.
- 1 GB de memoria o más.
- Un disco USB de al menos 64 GB para los videos. El sistema siempre deja 20 GB libres. Las tarjetas de memoria se desgastan si guardas datos en ellas todo el día.

## Cómo instalarlo

1. Conecta el disco USB y configúralo para que esté disponible después de cada reinicio. Para un disco con una sola partición de Linux que aparece como `/dev/sda1` en la lista de `lsblk`:

   ```sh
   sudo mkdir -p /mnt/video
   echo "UUID=$(lsblk -no UUID /dev/sda1) /mnt/video ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
   sudo mount -a && sudo chown $USER /mnt/video
   ```

2. Descarga el paquete e instálalo:

   ```sh
   sudo apt update && sudo apt install -y ffmpeg curl
   curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-arm64.tar.gz
   tar xzf oldphonehomecam-linux-arm64.tar.gz
   cd oldphonehomecam
   ./install.sh
   ```

3. Responde lo que te pide el instalador: el nombre de la casa, dónde guardar los videos (`/mnt/video`) y la contraseña del dueño. Si quieres usar la cámara de la Pi, responde que **sí** cuando pregunte por la cámara web.
4. En un celular conectado al mismo Wi-Fi, abre la dirección que muestra el instalador, por ejemplo, `http://192.168.1.10:8766/`.

## Comprueba que funciona

La página muestra el nombre de tu casa. Si agregaste la cámara de la Pi, inicia sesión como dueño para verla. Luego, pasa frente a ella. Aparecerá un video en la página.

## Si algo falla

- **«Este sistema es de 32 bits».** Instala Raspberry Pi OS de 64 bits.
- **Dice que no encontró ninguna cámara web.** Tu cámara debe aparecer en la lista de `rpicam-hello --list-cameras`. Si no aparece, revisa el cable.
- **Para actualizar más adelante,** descarga el paquete nuevo, descomprímelo sobre el anterior y vuelve a ejecutar `./install.sh`. Esta vez no te pide nada.
- **¿Otro problema?** [Pregunta en GitHub](https://github.com/oldphonehomecam/oldphonehomecam/issues) e indica qué modelo de Pi tienes.
