---
title: "Webcam do computador de casa"
heading: "Como usar a webcam do computador de casa como câmera de segurança"
description: "Use uma webcam USB ou integrada ao computador de casa com Linux como câmera de segurança. Ela inicia com o computador e grava com a tela desligada."
job: camera
icon: webcam
weight: 30
gain: "Inicia com o computador, funciona sem Wi-Fi e grava sem precisar de uma página aberta."
---
Um computador faz as duas coisas: grava com a própria webcam e guarda os vídeos de todas as câmeras.

## O que a webcam faz

- Começa a gravar quando o computador liga.
- Grava sem Wi-Fi, porque a webcam está ligada diretamente ao computador de casa.
- Funciona sem deixar uma página aberta. Na área de trabalho, um ponto vermelho na barra indica que a webcam está gravando. Você pode parar a gravação com um clique.

## O que você precisa

- [O computador de casa](/install/home-computer/), com uma webcam integrada ou USB. No Raspberry Pi, o próprio módulo de câmera também funciona.

## Se você ainda está instalando o computador de casa

Responda **sim** quando o instalador perguntar sobre a webcam deste computador. Dê à câmera um nome de acordo com o lugar, como “Escritório”. Se estiver usando um agente de IA, diga que você quer usar a webcam também.

## Se o computador de casa já está funcionando

1. Confira se o computador reconhece a webcam. O comando precisa listar `/dev/video0`. Para a câmera do próprio Raspberry Pi, pule este passo e use `INPUT_DEV=rpicam` mais adiante:

   ```sh
   ls /dev/video*
   ```

2. Na pasta `oldphonehomecam`, adicione a webcam às configurações da casa e inicie a câmera:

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

3. Na página da sua casa, entre como dono e aprove a câmera.

## Confira se está funcionando

Mexa-se na frente da webcam e veja a página da sua casa. Este comando também mostra se a câmera está em funcionamento:

```sh
systemctl --user status homecam-camera
```

## Se algo der errado

- **A câmera fica reiniciando.** Outro programa está usando a webcam ou ela não funciona em 1280x720. Tente `SIZE=640x480` e depois rode `systemctl --user restart homecam-camera`.
- **Para desligar a câmera,** rode `systemctl --user disable --now homecam-camera`.
