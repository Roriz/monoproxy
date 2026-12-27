---
title: "Computador com Linux para as câmeras"
heading: "Como preparar o computador de casa com Linux"
description: "Use um notebook antigo ou mini PC com Linux para guardar os vídeos das câmeras de segurança da sua casa. Instale com um agente de programação com IA ou à mão, com um pacote pronto."
job: home
icon: computer
weight: 10
gain: "Guarda todos os vídeos na sua casa de graça e funciona sem internet. Um notebook antigo já serve."
---
O computador de casa guarda os vídeos, mantém no ar a página que sua família usa para ver as câmeras e monta o resumo do dia. Instale o programa antes de adicionar qualquer câmera.

## O que o computador de casa faz

- Seus vídeos ficam na sua casa como arquivos comuns, em pastas por câmera e por dia.
- Você pode gravar, ver as câmeras ao vivo e ver os resumos de graça, com quantas câmeras o computador e o disco aguentarem.
- Para gravar e ver as câmeras em casa, basta o Wi-Fi. Funciona mesmo quando a internet cai.
- O programa abre sozinho quando o computador reinicia. Quando falta espaço, ele apaga primeiro os vídeos mais antigos.

## O que você precisa

- Um computador com Linux que fique ligado, com 1 GB de memória. Para compilar o programa, você precisa de cerca de 2 GB.
- Cerca de 0,5 a 0,9 GB de espaço em disco por câmera por dia.
- O Wi-Fi de casa ou um cabo de rede.

## Como instalar com um agente de programação com IA

Nesse computador, cole o texto abaixo no Claude Code, no Codex ou em outro agente de programação com IA:

```prompt
Configure o Old Phone Home Cam neste computador com Linux para que ele seja a central de câmeras da minha casa. Clone https://github.com/oldphonehomecam/oldphonehomecam e siga a seção "Setting up a home" do arquivo AGENTS.md, passo a passo. Fale comigo em português do Brasil.
```

Ele pergunta o nome da casa e onde guardar os vídeos, e instala o que estiver faltando. Você roda os comandos que pedem a senha do computador e escolhe a senha de dono por conta própria. A IA nunca vê essa senha.

## Como instalar à mão {#or-by-hand}

No Debian 12, no Ubuntu 24.04 ou em versões mais recentes, baixe o pacote pronto:

```sh
sudo apt update && sudo apt install -y ffmpeg curl
curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-x86_64.tar.gz
tar xzf oldphonehomecam-linux-x86_64.tar.gz
cd oldphonehomecam
./install.sh
```

O instalador pergunta o nome da casa, onde guardar os vídeos e a senha de dono. Depois, abra o endereço que ele mostrar, como `http://192.168.1.10:8766/`, em um celular no mesmo Wi-Fi.

## Como compilar o programa

Siga estes passos se usar outra distribuição Linux ou quiser ter sempre o código mais recente:

1. Baixe o código e confira o que falta:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ```

2. Instale o que aparecer na lista e rode:

   ```sh
   ./install.sh
   ```

   A primeira compilação leva de 10 a 30 minutos em um computador pequeno.

## Confira se está funcionando

A página mostra o nome da sua casa, com as opções “Ver as câmeras” e “Usar este dispositivo como câmera”. Agora, [adicione sua primeira câmera](/install/#cameras).

## Se algo der errado

- **Os celulares não abrem a página.** O firewall do computador pode estar ligado. O instalador mostra o comando para liberar o acesso só pela rede da sua casa. O Wi-Fi de convidados também impede que os aparelhos se comuniquem.
- **O notebook antigo para quando você fecha a tampa.** Nas configurações de energia, ajuste o notebook para continuar em funcionamento com a tampa fechada.
- **Para atualizar depois,** descompacte um [pacote novo](https://github.com/oldphonehomecam/oldphonehomecam/releases) por cima do antigo. Se você compilou o programa, rode `git pull`. Depois rode `./install.sh` de novo. Ele não faz nenhuma pergunta.
