---
title: "Política de Privacidade"
description: "Como o Old Phone Home Cam trata os dados dos nomes de casa gratuitos, do plano opcional na nuvem, do site e dos apps."
---

Última atualização: {{< date "privacyDate" >}}

Esta é uma tradução. Se houver divergência em relação à versão em inglês, prevalece a versão em inglês.

**Em resumo:**
- Com os serviços gratuitos, seus vídeos ficam no seu computador. Meu servidor só dá à sua casa um endereço seguro de graça. Para isso, guarda um identificador aleatório e o hash de um segredo. Nunca guarda vídeos.
- No plano na nuvem, guardo os vídeos e as fotos da sua casa para você por até 180 dias, dentro do limite de armazenamento do seu plano. Eles são seus. Não vejo nem vendo esse material, não mostro anúncios e não uso esse material para treinar IA.
- A Stripe processa os pagamentos. Nunca vejo o número do seu cartão.
- Para ver, corrigir ou excluir seus dados, escreva para {{< param "contactEmail" >}}.

---

## 1. Quem sou eu

Sou a única pessoa que desenvolve e mantém o Old Phone Home Cam (oldphonehomecam.com): {{< param "operatorName" >}}, no Brasil. Meu contato para qualquer assunto privado é **{{< param "contactEmail" >}}**.

Esta política se aplica aos meus serviços gratuitos (nomes de casa, acesso gratuito de fora de casa, site e download do app), ao plano na nuvem e ao app para Android e à página da câmera quando me enviam dados. Ela não se aplica ao programa quando roda no seu computador: nunca vejo o que ele guarda lá.

## 2. Seus dados e suas gravações

| Dados | Quem decide como são usados | Meu papel |
|---|---|---|
| Sua conta, pagamentos, nomes de casa e registros do servidor | Eu | Controlador |
| Vídeos e fotos guardados no plano na nuvem | Você | Operador: guardo esse material, monto seus resumos do dia e mostro tudo a você. Nada além disso |
| Vídeos e fotos no seu próprio computador | Você | Nenhum: nunca recebo esse material |

Para as gravações na nuvem, sigo as condições aplicáveis ao operador na seção 6 dos [Termos de Uso](/terms/).

## 3. Casas gratuitas: nomes de casa

O programa gratuito guarda seus vídeos no seu computador. Para uma casa gratuita, meu servidor só faz uma coisa: dá a ela um **nome de casa**. É um endereço seguro para que os navegadores abram a página sem mostrar um aviso.

O instalador ativa os nomes de casa. Você pode desativá-los definindo `NAMES_SERVER=` (vazio) no arquivo de configurações da sua casa. Sua casa continua funcionando do mesmo jeito, mas os navegadores mostram um aviso na página e nada chega até mim.

Com os nomes de casa ativados, sua casa pede uma única vez um identificador aleatório ao meu servidor. O nome da página passa a incluir o endereço da sua casa no Wi-Fi, como `192-168-1-5.<id>.home.oldphonehomecam.com`. Esse tipo de endereço só funciona dentro de casa, e muitas casas usam o mesmo endereço. A cada 60 dias, sua casa renova o certificado com a Let's Encrypt. Para provar que é dona do nome, sua casa fornece ao meu servidor um código curto para ele mostrar.

O que meu servidor recebe:

| O quê | Por quê | Por quanto tempo |
|---|---|---|
| O identificador aleatório da sua casa | Para responder a consultas pelo nome da sua casa | Apagado 12 meses após a última renovação do certificado, ou antes se você pedir |
| Um hash unidirecional do segredo da sua casa | Para que só sua casa possa definir seus códigos | Mesmo prazo do identificador |
| O código curto de cada verificação do certificado | A Let's Encrypt lê o código | Só na memória, até o fim da verificação. Nunca é gravado no disco |
| O endereço público na internet que pede um novo identificador, com a contagem de quantos pediu | Para limitar os novos identificadores a 10 por dia por endereço | Só na memória. Nunca é gravado no disco e some quando o servidor reinicia |
| Em cada consulta de nome, a rede de origem (a primeira parte do endereço) | Para limitar enxurradas de consultas | Só na memória. Nunca é gravado no disco e some quando o servidor reinicia |

**Consultas de nome.** Quando um navegador abre a página da sua casa, uma consulta pelo nome chega ao meu servidor. Ela inclui o identificador da sua casa e seu endereço no Wi-Fi. Meu servidor responde e **não guarda nenhum registro da consulta.** A consulta costuma passar pelo serviço de DNS do seu provedor de internet ou do seu roteador, que também a vê.

**Registros públicos de certificados.** Todos os certificados da web constam de registros públicos. O certificado da sua casa é emitido para `*.<id>.home.oldphonehomecam.com`. Ele mostra o identificador aleatório, mas nenhum endereço e nada sobre você.

**Let's Encrypt.** Sua casa se comunica diretamente com a Let's Encrypt, sem passar por mim, e não envia nenhum endereço de e-mail a ela. A Let's Encrypt vê o endereço público da sua casa na internet. Vale a política de privacidade da própria Let's Encrypt: <https://letsencrypt.org/privacy/>.

### Assistir de fora (gratuito)

Se você vincular um computador de casa a uma conta gratuita (`./install.sh link`), meu servidor guarda seu e-mail, dados de acesso, total mensal de tráfego e o nome, identificador, fuso horário, hash da chave de vínculo, lista de câmeras e estado da sua casa (os mesmos dados de conta e casa listados na seção 4). **Nenhum vídeo ou foto é guardado no meu servidor:** o vídeo ao vivo e as gravações mantidas no seu computador passam pelo meu servidor até o seu navegador apenas enquanto você assiste.

## 4. O plano na nuvem

O plano na nuvem guarda uma cópia da sua casa ou mantém sua casa funcionando para você (suas câmeras enviam tudo direto para o meu servidor). Nos dois casos, meu servidor guarda:

**Suas gravações** (você decide. Eu guardo para você):
- **vídeos**, gravados enquanto algo se move. Eles não têm som: os apps não gravam áudio;
- **fotos:** uma por minuto enquanto nada se move e uma para cada vídeo;
- **registros dos vídeos:** quando cada vídeo começou e terminou e qual câmera gravou;
- **resumos do dia:** uma imagem com momentos do dia e um vídeo de até 45 segundos. O e-mail com o resumo do dia inclui essa imagem, mas nunca o vídeo. Você pode desativar o e-mail nas Configurações ou pelo link no próprio e-mail. Apagar um vídeo não remove a imagem de um e-mail já enviado.

Se você guardar uma cópia da sua própria casa, ela envia as fotos, os registros e os resumos para meu servidor, mesmo quando você guarda os vídeos só em casa. Assim, você pode consultar seu histórico de qualquer lugar. Os vídeos completos só chegam ao meu servidor se você escolher “Servidor” como local de armazenamento. A transmissão ao vivo e os trechos guardados em casa passam pelo meu servidor até você sem serem armazenados.

**Sua voz**, quando você fala pela câmera: o que você diz, até 30 segundos de cada vez, passa pelo meu servidor até a câmera, que reproduz o som. Nem o servidor nem a câmera o guardam. Em casa, no seu computador, sua voz nem chega até mim.

**Sua conta e sua casa** (eu decido):

| O quê | Por quê |
|---|---|
| Seu endereço de e-mail, informado pela Stripe | Para você entrar na conta e para eu escrever a você sobre ela |
| Dados de login: o hash unidirecional da sua senha (não consigo ler a senha), o segredo do login em duas etapas se você ativá-lo e suas sessões | Para você entrar na conta. O computador de casa também recebe o hash da senha, para que ela funcione em casa quando a internet cair |
| Se seu e-mail, cartão ou casa já teve o primeiro mês grátis: um hash unidirecional do e-mail, a impressão digital do cartão gerada pela Stripe (sem o número) e o identificador da casa | Para dar o primeiro mês grátis uma única vez |
| O nome e o fuso horário da sua casa e um hash da chave de vínculo | Para mostrar sua casa e permitir que só o computador de casa se vincule a ela |
| Suas câmeras: identificadores, nomes, configurações, quando cada uma foi vista pela última vez e se você a aprovou | Para listar e gerenciar as câmeras |
| O estado da sua casa: espaço em disco, endereços no Wi-Fi, bateria e temperatura de cada câmera | Para mostrar essas informações na seção Estado e ajudar um celular que está fora a encontrar sua casa |
| Suas escolhas de armazenamento, aprovações pendentes na sua casa e vídeos que você apagou | Para aplicar essas escolhas, aprovações e exclusões também em casa |
| Tentativas de login malsucedidas por endereço de internet, só na memória | Para dificultar tentativas de adivinhar a senha |

**Registros do servidor.** Quando o computador de casa se vincula ao meu servidor, o registro recebe o identificador e o nome da sua casa e o endereço público na internet de onde veio a conexão. Também são registrados os erros. O servidor web que recebe as conexões antes de encaminhá-las ao meu servidor não guarda registros de acesso.

## 5. Pagamentos

A Stripe recebe os pagamentos na própria página. Nunca vejo nem guardo o número do seu cartão. A Stripe me informa seu nome, e-mail, país e plano, e se e quando você pagou. Pode me mostrar a bandeira e os últimos 4 dígitos do cartão, além de uma impressão digital que permite saber se o mesmo cartão já foi usado, sem revelar o número. Uso essas informações para manter sua conta e guardar os registros fiscais que a lei exige. A Stripe também usa dados para fins próprios, como verificações de fraude, conforme <https://stripe.com/privacy>.

## 6. O site, o app e o suporte

**O site** não usa cookies, anúncios nem rastreadores. O servidor web não guarda registros de acesso. Ele conta as visitas com o Umami, que roda no meu próprio servidor, então nenhuma empresa de análise as recebe. De cada página, registra o endereço e o título, a página de onde você veio, seu navegador, sistema, tipo de dispositivo, tamanho de tela e idioma, e o país, a região e a cidade deduzidos do seu endereço de internet. Seu endereço não é guardado: ele é misturado com o seu navegador num código de visitante que muda todo mês. Se o seu navegador envia Global Privacy Control ou Do Not Track, nada é contado.

**O app da nuvem no navegador** usa um cookie, `__Host-hc_session`, para manter você na sua conta por 30 dias. Para abrir mais rápido, ele também guarda o que você viu por último no armazenamento do navegador no seu dispositivo: o e-mail e o plano da sua conta, os nomes e as configurações das suas casas e câmeras e listas de vídeos e resumos. Nenhuma foto ou vídeo. Sair da conta apaga esses dados, e abrir o app apaga o que tiver mais de 7 dias. Quando aberto no navegador em `app.oldphonehomecam.com`, ele também conta as visitas às telas com o mesmo Umami no meu servidor (só o caminho da tela — nunca parâmetros, códigos, links nem os nomes das suas casas ou câmeras; nunca no computador de casa nem no app para Android; desativado com Global Privacy Control ou Do Not Track).

**A página da câmera** guarda a chave da câmera e os vídeos que ainda não foram enviados no armazenamento do navegador no seu dispositivo.

**O app para Android** não usa ferramentas de análise, anúncios nem relatórios de falhas. Ele não pede acesso ao microfone nem à sua localização. Envia vídeos ao computador de casa ou ao meu servidor, se eu mantiver sua casa para você. Ele só entra em contato com meu servidor quando você escolhe “Tenho uma conta na nuvem”: para entrar na conta, ver as câmeras, gerenciar a conta ou adicionar uma câmera.

**O suporte no GitHub é público.** Qualquer pessoa pode ler o que você escreve em um tópico do GitHub, e vale a política de privacidade do GitHub. Nunca publique vídeos, fotos, senhas nem dados pessoais ali. Se publicar por engano, me peça para remover e eu removo. Para qualquer assunto privado, use {{< param "contactEmail" >}}.

## 7. O que eu não faço

- Não vendo nem compartilho seus dados para publicidade e não mostro anúncios.
- Não uso seus vídeos nem suas fotos para treinar IA.
- Não vejo suas gravações. Elas são guardadas em um servidor que eu opero, então eu *posso* vê-las. Só abro as gravações se você pedir (por exemplo, para resolver um problema), se a lei exigir ou para interromper uma violação clara dos Termos que tenha sido denunciada. Só vejo o que for necessário e aviso você, a menos que a lei proíba.
- Não tomo decisões automatizadas sobre você que tenham efeitos jurídicos ou efeitos de importância semelhante para você.

## 8. Por que uso seus dados

| Uso | Base legal (art. 6 do GDPR, art. 7 da LGPD) |
|---|---|
| Nomes de casa, plano na nuvem e armazenamento das suas gravações | Contrato |
| Pagamentos e registros fiscais | Contrato e obrigação legal |
| Limites, registros e prevenção de abusos | Legítimo interesse em manter o serviço seguro e funcionando |
| Contar as visitas ao site e ao app da nuvem no navegador | Legítimo interesse em saber quantas pessoas visitam e quais telas usam. Para se opor, ative Global Privacy Control ou Do Not Track |
| Dar o primeiro mês grátis uma única vez | Legítimo interesse em evitar abusos da oferta |
| Responder a você | Legítimo interesse ou contrato |

Você não precisa me fornecer nada. Sem e-mail e sem pagamento, não consigo manter uma conta na nuvem. Sem um nome de casa, sua casa ainda funciona, com um aviso no navegador.

## 9. Quem mais trata os dados

| Quem | Para quê |
|---|---|
| Meu provedor de hospedagem na nuvem (UE) | O servidor: tudo o que consta nas seções 3 e 4, e a contagem de visitas |
| Stripe (Estados Unidos) | Pagamentos |
| GitHub (Estados Unidos) | Código e suporte público |
| {{< param "emailProvider" >}} | Envio de e-mails da conta: seus dados de login, avisos sobre sua conta e o resumo do dia com a imagem |
| {{< param "mailboxProvider" >}} | Minha caixa de e-mail: mensagens que você envia para {{< param "contactEmail" >}} |

Só compartilho dados com outras partes se a lei exigir, por exemplo, por força de uma ordem judicial válida. Quando a lei permite, aviso você antes. Sua casa trata diretamente com a Let's Encrypt, sem passar por mim.

Se eu transferir o serviço, seus dados vão para o novo dono sob esta política. Vou avisar você antes, e você poderá excluir sua conta antes da transferência.

Os dados que saem da UE, do Reino Unido ou do Brasil são protegidos pelas garantias que a lei permite: uma decisão de adequação, o Marco de Privacidade de Dados UE–EUA ou cláusulas contratuais padrão.

## 10. Por quanto tempo guardo os dados

| O quê | Por quanto tempo |
|---|---|
| Nome de casa gratuito | 12 meses após a última renovação, ou até você pedir a exclusão |
| Tudo que uma casa na nuvem guarda: vídeos, fotos, registros e resumos | Até 180 dias, dentro do limite de armazenamento do seu plano. Os resumos do dia ficam por 30 dias. As gravações mais antigas são apagadas automaticamente. Quando o limite é atingido, as mais antigas são apagadas primeiro |
| Registros dos vídeos apagados | 7 dias |
| Sessões de login | 30 dias, ou até você sair da conta |
| A senha temporária no e-mail de boas-vindas | Até você escolher sua própria senha, ou por 7 dias |
| Registros de quem já teve o primeiro mês grátis | 3 anos após esse mês grátis, mesmo se a conta for excluída |
| Sua conta na nuvem após o fim da assinatura | Só para consulta por 30 dias. Depois, é excluída de vez. Enquanto está disponível só para consulta, nada é apagado por ter passado do prazo de armazenamento |
| Registros do servidor | 14 dias |
| Contagem de visitas ao site e ao app da nuvem | Enquanto o site existir. Depois do mês em que foram feitas, ninguém, nem eu, consegue ligá-las a um visitante |
| Backups | {{< param "backupRule" >}} |
| Registros de pagamentos e registros fiscais | {{< param "taxYears" >}} anos, conforme exige a legislação tributária |
| E-mails trocados com você | 2 anos após o último e-mail |

Você pode apagar vídeos por conta própria a qualquer momento. A exclusão se aplica à nuvem, à sua casa e às suas câmeras.

## 11. Seus direitos

Todo mundo tem os mesmos direitos, onde quer que more. Você pode me pedir para:
- mostrar os dados que tenho sobre você e dar a você uma cópia para levar a outro lugar;
- corrigi-los;
- apagá-los;
- interromper ou limitar um uso desses dados, ou se opor a esse uso;
- informar com quem compartilho esses dados.

Escreva para **{{< param "contactEmail" >}}**. Para uma casa gratuita, informe seu identificador (em `name.json`, na pasta da sua casa). Posso pedir que você mostre o segredo que aparece ao lado dele, para confirmar que o pedido é seu. Para uma conta na nuvem, escreva do e-mail da sua conta. Respondo em até 15 dias e, se não puder fazer algo, explico por quê. Exercer esses direitos nunca custa nada.

Para fins da LGPD brasileira, também sou o encarregado pela proteção de dados. Meu contato é {{< param "contactEmail" >}}.

Você também pode apresentar uma reclamação à autoridade de proteção de dados, como a autoridade do seu país na UE ou a ANPD no Brasil.

## 12. Se a câmera de alguém filmou você

Quem controla essa gravação é o dono da câmera, não eu. Se ela estiver no computador dele, não tenho acesso. Se estiver no plano na nuvem, fale primeiro com o dono. Se não puder, escreva para {{< param "contactEmail" >}} e informe a casa ou o endereço e diga mais ou menos quando você foi filmado. Vou encaminhar seu pedido ao dono. Apago gravações a pedido do dono ou por iniciativa própria quando a lei exige ou quando a gravação viola claramente os Termos (por exemplo, uma câmera em um banheiro). Não vou enviar a você gravações de outras pessoas.

## 13. Crianças

Você precisa ter pelo menos 18 anos para ter uma conta na nuvem, e o app para Android é para pessoas a partir de 13 anos. O serviço não foi feito para crianças pequenas. Se uma criança tiver uma conta, escreva para mim e eu a excluo. Câmeras em uma casa podem filmar crianças: o dono da câmera é responsável por essas gravações.

## 14. Segurança

- O tráfego pela internet e o tráfego de e para meu servidor são criptografados (HTTPS).
- No Wi-Fi de casa, o app para Android envia vídeos ao computador de casa sem criptografia. As câmeras que usam o navegador usam HTTPS. A cada conexão, a câmera comprova que tem a chave.
- Senhas, chaves de sessão, chaves de vínculo e segredos dos nomes de casa são guardados apenas como hashes unidirecionais. A senha temporária no e-mail de boas-vindas só funciona uma vez, até você escolher sua própria senha.
- O login em duas etapas está disponível. Tentativas repetidas com senhas erradas ficam mais lentas e depois são bloqueadas.
- Só eu posso entrar no servidor.
- No Wi-Fi de casa, qualquer pessoa conectada pode ver suas câmeras sem fazer login.

Se um incidente de segurança colocar seus dados em risco, vou avisar você e as autoridades conforme a lei exige.

## 15. Alterações

Quando altero esta política, atualizo a data no início da página. Se houver alterações importantes, aviso os clientes da nuvem por e-mail com pelo menos 30 dias de antecedência. Todas as versões anteriores estão disponíveis publicamente no GitHub.
