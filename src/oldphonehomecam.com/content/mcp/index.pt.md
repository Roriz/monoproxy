---
title: "Conectar o Old Phone Home Cam ao Claude, Cursor e Assistentes de IA (MCP)"
heading: "Conecte suas câmeras residenciais a assistentes de IA (MCP)"
description: "Conecte Claude Desktop, Cursor, Claude Code ou qualquer cliente MCP HTTP ao Old Phone Home Cam em https://api.oldphonehomecam.com/mcp. Veja saúde das câmeras, resumos diários, gravações e fotos com limites rígidos."
date: 2026-12-31
lastmod: 2026-12-31
type: "mcp"
faqs:
  - q: "Qual é o endereço do servidor MCP do Old Phone Home Cam?"
    a: "O endpoint MCP na nuvem é https://api.oldphonehomecam.com/mcp usando Streamable HTTP sem estado (JSON-RPC 2.0 POST com cabeçalho Authorization: Bearer). Ele não mantém conexões ociosas abertas e não exige instalar nenhum binário extra."
  - q: "O servidor MCP transmite vídeo ao vivo ou deixa a IA apagar gravações?"
    a: "Não. O MCP nunca transmite vídeo, nunca roda ffmpeg e nunca expõe ações destrutivas como apagar gravações, mudar configurações de câmera ou reproduzir áudio no alto-falante. Ele lê apenas metadados, resumos diários e fotos JPEG já salvas (até 256 KiB), além de QR codes opcionais de pareamento."
  - q: "O MCP funciona no plano Grátis ou só na Nuvem?"
    a: "Nos dois. Contas gratuitas com um computador da casa vinculado têm direito a 100 consultas de metadados e 20 fotos por 24 horas. Contas no plano Nuvem (R$ 15/mês ou R$ 149/ano por casa) têm 500 consultas de metadados, 60 fotos e até 10 QR codes de pareamento por 24 horas."
  - q: "O acesso MCP vem ativado por padrão na minha conta?"
    a: "Não. O MCP fica desativado por padrão até você criar explicitamente um token em Configurações → Assistentes de IA (MCP). Você pode manter até 5 tokens ativos e revogar qualquer um com um clique."
---

> **Resposta direta:** O Old Phone Home Cam oferece um servidor oficial do **Model Context Protocol (MCP)** em **`https://api.oldphonehomecam.com/mcp`**. Conecte **Claude Desktop**, **Cursor**, **Claude Code** ou qualquer cliente MCP HTTP usando um token da sua conta para verificar a saúde das câmeras, ler o resumo diário e falhas de gravação, buscar eventos por rótulo (`person`, `pet`, `bird`, `vehicle`), puxar a última foto JPEG salva ou gerar um QR code de 5 minutos para parear um celular antigo.

*Última verificação: 31 de dezembro de 2026. Aviso de privacidade: as fotos buscadas via MCP são enviadas ao provedor do assistente de IA que você conectar (como Anthropic, OpenAI ou Cursor). Os vídeos nunca saem do servidor.*

---

## Configure em 2 minutos

### 1. Crie um token MCP

1. Entre em [app.oldphonehomecam.com/settings](https://app.oldphonehomecam.com/settings).
2. Abra **Conta → Assistentes de IA (MCP)**.
3. Digite um nome (por exemplo, `Claude Desktop` ou `Cursor`) e toque em **Criar token**.
   - Por padrão, todo token é **somente leitura**. No plano Nuvem, você pode marcar **Permitir parear novas câmeras** se quiser gerar QR codes de pareamento dentro do chat.
4. Copie o token `ohc_mcp_...` na hora (ele aparece apenas uma vez; guardamos só o hash SHA-256).

### 2. Adicione o servidor MCP ao seu cliente de IA

#### Cursor (`~/.cursor/mcp.json`) ou clientes compatíveis com MCP HTTP

```json
{
  "mcpServers": {
    "oldphonehomecam": {
      "url": "https://api.oldphonehomecam.com/mcp",
      "headers": {
        "Authorization": "Bearer ohc_mcp_SEU_TOKEN_AQUI"
      }
    }
  }
}
```

#### Claude Code (CLI)

```sh
claude mcp add --transport http oldphonehomecam https://api.oldphonehomecam.com/mcp \
  --header "Authorization: Bearer ohc_mcp_SEU_TOKEN_AQUI"
```

### 3. Exemplos do que perguntar

- *"Todas as minhas câmeras estão online, carregando e sem esquentar?"*
- *"Resuma o dia de ontem em casa — alguma câmera ficou fora do ar de madrugada?"*
- *"Teve movimento de pet ou pessoa na cozinha nas últimas 24 horas?"*
- *"Me mostra a última foto da câmera da cozinha."*
- *"Gere um QR code de pareamento para adicionar outro celular Android antigo na minha casa."*

---

## Ferramentas disponíveis (6 ferramentas)

Todas as ferramentas de leitura são marcadas como `readOnlyHint: true` e `destructiveHint: false`. Ações destrutivas (apagar gravações, remover câmeras, alterar configurações ou falar no alto-falante) **nunca** são expostas via MCP.

| Ferramenta | O que devolve | Observações |
| :--- | :--- | :--- |
| `list_homes` | Casas e câmeras visíveis na sua conta (online, bateria %, carregando, temperatura) | Funciona para donos e familiares convidados |
| `get_home_health` | Status do computador da casa, espaço em disco, fila de envio e estado por câmera | Leitura rápida em SQLite |
| `get_day_recap` | Resumo diário pré-calculado da casa: totais, horário mais movimentado, **lacunas de gravação**, melhores momentos e link do dia | Padrão: ontem no fuso da casa |
| `list_recordings` | Lista de gravações com horários, duração, rótulos locais (`person`, `pet`, `bird`, `vehicle`) e links diretos | Máximo de 7 dias e 50 itens por chamada, sem trafegar vídeo |
| `get_camera_picture` | Última foto JPEG salva (`≤ 256 KiB`) com horário e link para assistir ao vivo | Intervalo mínimo de 15 s por câmera, cache de 30 s, contabilizado no tráfego mensal |
| `create_camera_pairing_qr` | Link único de 5 minutos + QR code compacto em UTF-8 | Somente dono no plano Nuvem com permissão `allow_pair` |

---

## Limites rígidos de taxa e desempenho

Para manter o servidor rápido e proteger a visualização ao vivo contra loops de agentes de IA, o endpoint `POST /mcp` aplica limites rígidos:

| Limite | Plano Grátis (casa vinculada) | Plano Nuvem (R$ 15/mês ou R$ 149/ano) |
| :--- | :--- | :--- |
| **Transporte** | HTTP sem estado `POST /mcp` (`GET` retorna `405`) | HTTP sem estado `POST /mcp` (`GET` retorna `405`) |
| **Tamanho máximo da requisição** | 16 KiB (lotes JSON-RPC recusados) | 16 KiB (lotes JSON-RPC recusados) |
| **Metadados** (`list_homes`, `get_home_health`, `get_day_recap`, `list_recordings`) | 10 / min · **100 / 24h** | 10 / min · **500 / 24h** |
| **Foto** (`get_camera_picture`) | 4 / min · intervalo de 15 s/câmera · **20 / 24h** | 4 / min · intervalo de 15 s/câmera · **60 / 24h** |
| **QR de pareamento** (`create_camera_pairing_qr`) | Desativado | 2 / 10 min · **10 / 24h** |
| **Tokens ativos por conta** | Até 5 (revogáveis a qualquer momento) | Até 5 (revogáveis a qualquer momento) |

---

## Perguntas frequentes

### Qual é o endereço do servidor MCP do Old Phone Home Cam?
O endpoint MCP na nuvem é `https://api.oldphonehomecam.com/mcp` usando Streamable HTTP sem estado (JSON-RPC 2.0 POST com cabeçalho `Authorization: Bearer`). Ele não mantém conexões ociosas abertas e não exige instalar nenhum binário extra.

### O servidor MCP transmite vídeo ao vivo ou deixa a IA apagar gravações?
Não. O MCP nunca transmite vídeo, nunca roda ffmpeg e nunca expõe ações destrutivas como apagar gravações, mudar configurações de câmera ou reproduzir áudio no alto-falante. Ele lê apenas metadados, resumos diários e fotos JPEG já salvas (até 256 KiB), além de QR codes opcionais de pareamento.

### O MCP funciona no plano Grátis ou só na Nuvem?
Nos dois. Contas gratuitas com um computador da casa vinculado têm direito a 100 consultas de metadados e 20 fotos por 24 horas. Contas no plano Nuvem (R$ 15/mês ou R$ 149/ano por casa) têm 500 consultas de metadados, 60 fotos e até 10 QR codes de pareamento por 24 horas.

### O acesso MCP vem ativado por padrão na minha conta?
Não. O MCP fica desativado por padrão até você criar explicitamente um token em Configurações → Assistentes de IA (MCP). Você pode manter até 5 tokens ativos e revogar qualquer um com um clique.
