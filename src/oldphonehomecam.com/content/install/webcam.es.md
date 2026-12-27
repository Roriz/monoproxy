---
title: "La cámara web de la computadora de la casa"
heading: "Usa la cámara web de tu computadora como cámara de seguridad"
description: "Usa la cámara web USB o integrada de la computadora de la casa con Linux. La cámara se inicia con la computadora y graba con la pantalla apagada."
job: camera
icon: webcam
weight: 30
gain: "Se inicia con la computadora, no necesita Wi-Fi y no tienes que dejar una página abierta."
---
La misma computadora graba con su propia cámara y guarda los videos de todas las cámaras.

## Qué puedes hacer

- La cámara se inicia cuando enciendes la computadora.
- Graba sin Wi-Fi, porque está conectada a la misma computadora que guarda los videos.
- No tienes que dejar una página abierta. En el escritorio, un punto rojo en la barra indica que está grabando. Puedes detenerla con un clic.

## Qué necesitas

- [La computadora de la casa](/install/home-computer/), con una cámara web integrada o USB. También funciona el módulo de cámara de una Raspberry Pi.

## Si estás configurando la casa ahora

Responde que **sí** cuando el instalador pregunte por la cámara web de esta computadora. Ponle un nombre según dónde esté, como «Oficina». Si usas un agente de IA, dile que también quieres usar la cámara web.

## Si tu casa ya está configurada

1. Comprueba que la computadora detecta la cámara web. Este comando debe mostrar `/dev/video0`. Si usas la propia cámara de una Raspberry Pi, omite este paso y usa `INPUT_DEV=rpicam` más abajo.

   ```sh
   ls /dev/video*
   ```

2. Desde la carpeta `oldphonehomecam`, agrega la cámara web a la configuración de tu casa e iníciala:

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

3. En la página de tu casa, inicia sesión como dueño y aprueba la cámara.

## Comprueba que funciona

Muévete frente a la cámara y luego mira la página de tu casa. Este comando también te dice si la cámara está funcionando:

```sh
systemctl --user status homecam-camera
```

## Si algo falla

- **La cámara se reinicia una y otra vez.** Otro programa está usando la cámara web o la cámara no admite 1280x720. Prueba con `SIZE=640x480` y luego ejecuta `systemctl --user restart homecam-camera`.
- **Para detenerla,** ejecuta `systemctl --user disable --now homecam-camera`.
