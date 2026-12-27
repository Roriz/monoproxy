---
title: "Raspberry Pi para as câmeras"
heading: "Como instalar o computador de casa em um Raspberry Pi"
description: "Use um Raspberry Pi com sistema de 64 bits como o computador de casa do Old Phone Home Cam. Ele também pode gravar com o próprio módulo de câmera."
job: home
icon: board
weight: 20
gain: "Um computador pequeno e silencioso para deixar ligado o ano todo. A câmera dele também pode gravar."
---
Um Raspberry Pi faz tudo que o computador de casa faz e cabe atrás do roteador. Se ele tiver uma câmera, ela também pode ser uma das câmeras da casa.

## O que o Raspberry Pi oferece

- Seus vídeos em casa, câmeras ao vivo e um resumo de cada dia, sem assinatura.
- Um computador que consome pouca energia e pode ficar ligado o ano todo.
- Mais uma câmera, se você conectar o módulo de câmera do Pi ou uma webcam USB.

## O que você precisa

- Um Raspberry Pi com Raspberry Pi OS de **64 bits**. No terminal, `getconf LONG_BIT` precisa mostrar `64`.
- Pelo menos 1 GB de memória.
- Um disco USB de pelo menos 64 GB para os vídeos. O programa sempre deixa 20 GB livres, e cartões de memória se desgastam quando recebem dados o dia todo.

## Como instalar no Raspberry Pi

1. Conecte o disco USB e configure para que fique disponível toda vez que o Pi reiniciar. Neste exemplo, o disco tem uma partição Linux, que aparece como `/dev/sda1` na lista do `lsblk`:

   ```sh
   sudo mkdir -p /mnt/video
   echo "UUID=$(lsblk -no UUID /dev/sda1) /mnt/video ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
   sudo mount -a && sudo chown $USER /mnt/video
   ```

2. Baixe o pacote e instale:

   ```sh
   sudo apt update && sudo apt install -y ffmpeg curl
   curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-arm64.tar.gz
   tar xzf oldphonehomecam-linux-arm64.tar.gz
   cd oldphonehomecam
   ./install.sh
   ```

3. Informe o nome da casa, onde guardar os vídeos (`/mnt/video`) e a senha de dono. Para usar a câmera do Pi, responda **sim** quando o instalador perguntar sobre a webcam.
4. Abra o endereço que o instalador mostrar, como `http://192.168.1.10:8766/`, em um celular no mesmo Wi-Fi.

## Confira se está funcionando

A página mostra o nome da sua casa. Se você adicionou a câmera do Pi, entre como dono para ver a câmera. Passe na frente dela e um vídeo aparece na página.

## Se algo der errado

- **“Este sistema é de 32 bits.”** Instale o Raspberry Pi OS de 64 bits.
- **O instalador diz que não encontrou a webcam.** O comando `rpicam-hello --list-cameras` precisa listar sua câmera. Se ela não aparecer, confira o cabo.
- **Para atualizar depois,** baixe o pacote novo, descompacte por cima do atual e rode `./install.sh` de novo. Ele não faz nenhuma pergunta.
- **É outro problema?** [Pergunte no GitHub](https://github.com/oldphonehomecam/oldphonehomecam/issues) e diga qual Pi você tem.
