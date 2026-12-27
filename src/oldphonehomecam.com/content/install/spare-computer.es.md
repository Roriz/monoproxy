---
title: "Una segunda computadora de respaldo"
heading: "Agrega una computadora de respaldo para tus cámaras de seguridad"
description: "Agrega una segunda computadora con Linux a tu casa. Guarda una copia de todos los videos y sustituye a la principal en unos 30 segundos si esta se apaga."
job: home
icon: copies
weight: 30
gain: "Guarda una copia de todo y sustituye a la computadora principal en unos 30 segundos si esta se apaga."
---
Si una computadora falla o se desenchufa, la otra sigue funcionando.

## Qué puedes hacer

- Tienes una segunda copia de cada video, cada foto y la configuración.
- Cuando se apaga la computadora principal, la de respaldo entra en funcionamiento en unos 30 segundos y las cámaras se conectan a ella.
- Cuando vuelve la principal, primero se pone al día y luego vuelve a encargarse de las cámaras. Tú no tienes que hacer nada.

## Qué necesitas

- Una casa [ya configurada](/install/home-computer/), con el programa actualizado y la contraseña del dueño.
- Otra computadora con Linux que se quede encendida, conectada a la misma red y con espacio para su propia copia de los videos.

## Cómo instalarlo

1. En la computadora **principal**, actualiza el programa desde la carpeta `oldphonehomecam`:

   ```sh
   git pull && ./install.sh
   ```

2. En la **segunda** computadora:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ./install.sh --join
   ```

   Instala lo que indica `--check` antes de ejecutar el último comando. Ese comando busca tu casa en el Wi-Fi y muestra un código.

3. Abre la página de tu casa e inicia sesión como dueño. La página te avisa que esa computadora quiere unirse. **Acéptala solo si las dos muestran el mismo código.**

## Comprueba que funciona

En Ajustes, la lista «Computadoras de la casa» muestra las dos. La primera copia puede tardar si tienes muchos videos.

## Si algo falla

- **«No se encontró ninguna casa».** La computadora principal está apagada o desactualizada, o un firewall bloquea el puerto UDP 5353.
- **La rechazaste por error.** Vuelve a ejecutar `./install.sh --join` en esa computadora.
