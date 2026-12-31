---
title: "Como transformar um notebook velho em câmera de segurança sem mensalidade (2026)"
heading: "Como transformar um notebook velho em câmera de segurança sem mensalidade"
description: "Transforme um notebook Windows, Mac ou Linux parado em câmera de segurança grátis e sem anúncios — direto no navegador sem instalar nada, ou como central Linux usando 7,7 MB de RAM com arquivos MP4."
date: 2026-12-31
lastmod: 2026-12-31
faqs:
  - q: "Posso usar um notebook velho como câmera de segurança sem instalar nenhum programa?"
    a: "Sim. No Old Phone Home Cam, basta abrir a página de câmera no Chrome, Edge, Firefox ou Safari em qualquer notebook Windows, Mac ou Linux e tocar em Iniciar. Ele grava apenas quando algo se move e guarda até 2 GB localmente se o Wi-Fi cair."
  - q: "Um notebook velho com Linux pode ser a câmera E o gravador para outros celulares antigos?"
    a: "Sim. Instalando o Old Phone Home Cam em um notebook Linux (1 GB de RAM basta; ele consome apenas 7,7 MB de RAM parado), o notebook vira a central da casa que guarda arquivos MP4 comuns dele mesmo e de todos os celulares antigos e câmeras Wi-Fi RTSP da casa, por R$ 0 e sem anúncios."
  - q: "Quanto de espaço em disco um notebook como câmera de segurança consome?"
    a: "Gravando apenas movimento (com 10 segundos de pré-gravação e 1 foto por minuto), o consumo médio fica entre 0,5 e 0,9 GB por dia por câmera — cerca de 7× menos que gravar 24h (5,4 GB/dia). Um HD ou SSD de 256 GB guarda meses de vídeo e apaga automaticamente os mais antigos quando o espaço fica baixo."
  - q: "E se meu notebook antigo só rodar Windows e eu não quiser instalar Linux nem pagar nuvem?"
    a: "Para gravar localmente direto no Windows sem plano em nuvem, opções gratuitas como Agent DVR (uso local) ou ContaCam funcionam direto no Windows. Se preferir não manter nenhum computador como servidor, a Nuvem opcional do Old Phone Home Cam (R$ 15/mês ou R$ 149/ano por casa) deixa qualquer notebook Windows/Mac gravar direto pelo navegador."
---

> **Resposta direta:** Você pode transformar um notebook parado em câmera de segurança grátis e sem mensalidade de duas formas. **Em qualquer sistema (Windows, macOS ou Linux),** basta abrir a [página de câmera no navegador do Old Phone Home Cam](/pt/install/laptop/) — sem instalar nada, gravando só movimento com 10 segundos de pré-gravação e buffer de 2 GB se o Wi-Fi cair. **No Linux** (inclusive em notebooks antigos formatados com Ubuntu, Debian ou Mint), instale o binário único de **4,37 MB** do [computador da casa](/pt/install/home-computer/) para o notebook virar câmera **e** gravador local de todos os seus celulares velhos e câmeras Wi-Fi — usando apenas **7,7 MB de RAM parado**, salvando arquivos MP4 comuns, com **zero anúncios** e **acesso ao vivo grátis de fora de casa**.

*Última verificação: 31 de dezembro de 2026. Quase todos os tutoriais em português para usar notebook velho como câmera ainda recomendam programas antigos de 2008 (Yawcam) ou gambiarras com TeamViewer/AnyDesk. Abaixo estão as opções modernas de 2026, incluindo alternativas honestas caso você precise ficar no Windows.*

---

## Opção 1: Transformar um notebook Linux velho na central + câmera da casa (R$ 0)

Um notebook antigo (2014–2020) com **1 GB de RAM ou mais** é até mais prático que um Raspberry Pi como central de câmeras: já vem com tela, teclado, HD/SSD, Wi-Fi, webcam e bateria interna que segura quedas rápidas de energia.

1. **Instale o computador da casa (5 segundos, sem Docker):**
   Siga o [guia do computador da casa no Linux](/pt/install/home-computer/) — você pode colar o prompt em um agente de IA (Claude Code/Codex/Cursor) ou rodar a instalação pronta em 1 linha (`homecamd`, **4,37 MB**, consome **7,7 MB de RAM parado**).
2. **Ative a webcam do notebook (opcional):**
   Ative a webcam embutida ou uma webcam USB. Ela volta a gravar sozinha depois de reiniciar e mostra um ícone na barra para a gravação nunca ficar escondida ([guia da webcam](/pt/install/webcam/)).
3. **Adicione celulares velhos e câmeras Wi-Fi:**
   Qualquer celular Android antigo, iPhone, outro notebook ou câmera Wi-Fi RTSP/ONVIF envia os clipes de movimento direto para o disco do notebook em pastas comuns `camera/AAAA/MM/DD/*.mp4`.
4. **Assista ao vivo de fora de casa grátis:**
   Vincule o notebook em [app.oldphonehomecam.com/link](https://app.oldphonehomecam.com/link) para assistir ao vivo de qualquer lugar por R$ 0 (sem abrir portas no roteador).

---

## Opção 2: Usar qualquer notebook Windows, Mac ou Chromebook pelo navegador (Sem instalar nada)

Se você já tem um computador da casa rodando (ou prefere a Nuvem opcional do Old Phone Home Cam por **R$ 15/mês** ou **R$ 149/ano** por casa inteira, primeiro mês grátis), qualquer notebook velho vira câmera direto no Chrome, Edge, Firefox ou Safari:

1. Abra a página de câmera da sua casa no navegador e clique em **Iniciar** ([passo a passo completo](/pt/install/laptop/)).
2. Aprove a câmera uma vez na página de visualização.
3. Desative a suspensão automática quando ligado na tomada e diminua o brilho da tela.
4. Se o Wi-Fi cair, o navegador guarda até **2 GB** localmente e envia tudo quando a conexão voltar.

---

## Opção 3: Alternativas honestas se o notebook precisa ficar no Windows

Hoje o computador da casa gratuito do Old Phone Home Cam roda em **Linux**. Se você não quer instalar Linux e quer gravar localmente por R$ 0 sem nuvem:

| Cenário | Melhor opção | Pontos de atenção |
| :--- | :--- | :--- |
| **Notebook Windows (gravador local)** | **Agent DVR** (grátis local) ou **ContaCam** | Roda direto no Windows; acesso remoto no Agent DVR é pago (US$ 7,95/mês) ou exige VPN como Tailscale, e celulares antigos precisam de app RTSP separado. |
| **Notebook Linux + celulares + RTSP** | **Old Phone Home Cam** | App Android + câmera no navegador + webcam + RTSP usando 7,7 MB de RAM, arquivos MP4 comuns e ao vivo grátis de fora; ainda não envia alertas push. |

---

## Cuidados de energia, tampa e bateria no notebook velho

- **Desative a suspensão na tomada:** configure o sistema para nunca suspender ou hibernar quando conectado à energia.
- **Cuidado ao fechar a tampa:** se for usar uma webcam USB com a tampa fechada, configure "Ao fechar a tampa → Não fazer nada", mas verifique a temperatura — muitos notebooks ventilam pelo teclado. Deixar a tampa levemente entreaberta ajuda a resfriar.
- **Proteja a bateria:** ative o limite de carga em 80% no BIOS ou utilitário da fabricante (Lenovo Vantage, Dell Power Manager, MyASUS) para evitar bateria estufada — veja também nosso [guia de segurança de bateria 24h](/pt/guides/old-phone-plugged-in-24-7-safety/).
- **Conta de espaço em disco:** gastando **0,5 a 0,9 GB por dia** por câmera (só movimento + 10 s antes + 1 foto/min), um SSD de 256 GB guarda **de 6 a 12 meses** de uma câmera e apaga automaticamente os vídeos mais antigos quando o disco chega ao limite de segurança.

---

## Perguntas frequentes

### Posso usar um notebook velho como câmera de segurança sem instalar nenhum programa?
Sim. No Old Phone Home Cam, basta abrir a página de câmera no Chrome, Edge, Firefox ou Safari em qualquer notebook Windows, Mac ou Linux e tocar em Iniciar. Ele grava apenas quando algo se move e guarda até 2 GB localmente se o Wi-Fi cair.

### Um notebook velho com Linux pode ser a câmera E o gravador para outros celulares antigos?
Sim. Instalando o Old Phone Home Cam em um notebook Linux (1 GB de RAM basta; ele consome apenas 7,7 MB de RAM parado), o notebook vira a central da casa que guarda arquivos MP4 comuns dele mesmo e de todos os celulares antigos e câmeras Wi-Fi RTSP da casa, por R$ 0 e sem anúncios.

### Quanto de espaço em disco um notebook como câmera de segurança consome?
Gravando apenas movimento (com 10 segundos de pré-gravação e 1 foto por minuto), o consumo médio fica entre 0,5 e 0,9 GB por dia por câmera — cerca de 7× menos que gravar 24h (5,4 GB/dia). Um HD ou SSD de 256 GB guarda meses de vídeo e apaga automaticamente os mais antigos quando o espaço fica baixo.

### E se meu notebook antigo só rodar Windows e eu não quiser instalar Linux nem pagar nuvem?
Para gravar localmente direto no Windows sem plano em nuvem, opções gratuitas como Agent DVR (uso local) ou ContaCam funcionam direto no Windows. Se preferir não manter nenhum computador como servidor, a Nuvem opcional do Old Phone Home Cam (R$ 15/mês ou R$ 149/ano por casa) deixa qualquer notebook Windows/Mac gravar direto pelo navegador.
