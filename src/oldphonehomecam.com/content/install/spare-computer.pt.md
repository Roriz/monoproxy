---
title: "Um segundo computador, de reserva"
heading: "Como adicionar um computador de reserva para as câmeras"
description: "Adicione um segundo computador com Linux à sua casa. Ele guarda uma cópia de todos os vídeos e assume em cerca de 30 segundos quando o principal desliga."
job: home
icon: copies
weight: 30
gain: "Guarda uma cópia de tudo e assume em cerca de 30 segundos quando o computador principal desliga."
---
Se um computador quebrar ou alguém o desligar da tomada, o outro assume.

## O que o computador de reserva faz

- Guarda uma segunda cópia de todos os vídeos, fotos e configurações.
- Quando o computador principal desliga, o reserva assume em cerca de 30 segundos, e as câmeras passam a enviar vídeos para ele.
- Quando o principal volta, ele se atualiza primeiro e depois reassume. Você não precisa fazer nada.

## O que você precisa

- Uma casa [já configurada](/install/home-computer/) e atualizada, com a senha de dono.
- Outro computador com Linux que fique ligado na mesma rede e tenha espaço para guardar uma cópia dos vídeos.

## Como instalar o computador de reserva

1. No computador **principal**, atualize o programa na pasta `oldphonehomecam`:

   ```sh
   git pull && ./install.sh
   ```

2. No **segundo** computador:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ./install.sh --join
   ```

   Antes do último comando, instale o que o `--check` listar. Depois, o instalador encontra sua casa pelo Wi-Fi e mostra um código.

3. Abra a página da sua casa e entre como dono. A página avisa que o segundo computador pediu para se juntar à sua casa. **Só aprove se os dois mostrarem o mesmo código.**

## Confira se está funcionando

Em Configurações, veja se os dois aparecem em “Computadores de casa”. A primeira cópia pode demorar se a casa tiver muito vídeo.

## Se algo der errado

- **“Nenhuma casa encontrada.”** O computador principal está desligado ou desatualizado, ou um firewall está bloqueando a porta UDP 5353.
- **Você recusou o computador por engano.** Rode `./install.sh --join` nele de novo.
