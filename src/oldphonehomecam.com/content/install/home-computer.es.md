---
title: "Una computadora con Linux"
heading: "Configura la computadora de la casa para tus cámaras de seguridad"
description: "Usa una laptop vieja o una mini PC con Linux para guardar el video de tus cámaras de seguridad. Instálalo con un agente de programación con IA o a mano con el paquete listo para usar."
job: home
icon: computer
weight: 10
gain: "Guarda todos tus videos en casa, gratis, y funciona sin internet. Basta con una laptop vieja."
---
La computadora de la casa guarda los videos, le permite a tu familia acceder a la página y prepara el resumen del día. Configúrala antes de agregar cámaras.

## Qué puedes hacer

- Tus videos se quedan en casa, como archivos normales en carpetas por cámara y por día.
- Puedes grabar, ver las cámaras en vivo y consultar los resúmenes gratis, con tantas cámaras como permitan tu computadora y su disco.
- Para grabar y ver las cámaras en casa basta con tu Wi-Fi. Funciona aunque se corte internet.
- El programa vuelve a iniciarse después de reiniciar la computadora. Cuando queda poco espacio, borra primero los videos más antiguos.

## Qué necesitas

- Una computadora con Linux que se quede encendida y tenga 1 GB de memoria. Si compilas el programa, necesitas unos 2 GB.
- Entre 0.5 y 0.9 GB de espacio en disco por cámara y por día, aproximadamente.
- El Wi-Fi de tu casa o un cable de red.

## Instálalo con un agente de programación con IA

En esa computadora, pega estas instrucciones en Claude Code, Codex o cualquier agente de programación con IA:

```prompt
Configura Old Phone Home Cam en esta computadora con Linux para que gestione las cámaras de mi casa. Clona https://github.com/oldphonehomecam/oldphonehomecam y sigue paso a paso la sección "Setting up a home" de su AGENTS.md. Háblame en español neutro de Latinoamérica, que también suene natural en España.
```

El agente te pregunta cómo quieres llamar a tu casa y dónde guardar los videos. También instala lo que falta. Tú ejecutas los comandos que requieren la contraseña de la computadora y eliges la contraseña del dueño. La IA nunca la ve.

## O instálalo a mano {#or-by-hand}

Si tienes Debian 12, Ubuntu 24.04 o una versión más reciente de cualquiera de los dos, descarga el paquete listo para instalar:

```sh
sudo apt update && sudo apt install -y ffmpeg curl
curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-x86_64.tar.gz
tar xzf oldphonehomecam-linux-x86_64.tar.gz
cd oldphonehomecam
./install.sh
```

El instalador te pide el nombre de la casa, dónde guardar los videos y la contraseña del dueño. Luego, en un celular conectado al mismo Wi-Fi, abre la dirección que muestra, por ejemplo, `http://192.168.1.10:8766/`.

## O compílalo tú

Si usas otra distribución de Linux o quieres tener siempre el código más reciente:

1. Descarga el código y comprueba qué falta:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ```

2. Instala lo que indica y ejecuta:

   ```sh
   ./install.sh
   ```

   En una computadora pequeña, la primera compilación tarda entre 10 y 30 minutos.

## Comprueba que funciona

La página muestra el nombre de tu casa y las opciones «Ver las cámaras» y «Usar este dispositivo como cámara». Ahora [agrega tu primera cámara](/install/#cameras).

## Si algo falla

- **Los celulares no pueden abrir la página.** Puede que el firewall de la computadora esté activo. El instalador muestra el comando para permitir el acceso solo desde la red de tu casa. El Wi-Fi de invitados también aísla los dispositivos entre sí.
- **La laptop vieja se suspende al cerrar la tapa.** En sus ajustes de energía, configura la laptop para que siga funcionando con la tapa cerrada.
- **Para actualizar más adelante,** descomprime un [paquete nuevo](https://github.com/oldphonehomecam/oldphonehomecam/releases) sobre el anterior. Si lo compilaste tú, ejecuta `git pull`. Luego vuelve a ejecutar `./install.sh`. Esta vez no te pide nada.
