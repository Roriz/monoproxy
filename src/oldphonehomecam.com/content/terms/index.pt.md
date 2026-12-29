---
title: "Termos de Uso"
description: "Termos de Uso do serviço gratuito de nomes de casa, do plano opcional na nuvem e do site do Old Phone Home Cam."
---

Última atualização: {{< date "legalDate" >}}

Esta é uma tradução. Se houver divergência em relação à versão em inglês, prevalece a versão em inglês.

**Em resumo:**
- O programa é gratuito e de código aberto, sob a licença AGPL-3.0. Estes termos se aplicam apenas aos meus serviços: os nomes de casa, o plano na nuvem e o site.
- O plano na nuvem custa US$ 3 por mês ou US$ 29 por ano por casa (R$ 15 ou R$ 149 no Brasil, 3 € ou 29 € na zona do euro. Nos demais lugares, vale o preço em dólares dos Estados Unidos na sua moeda, conforme mostrado na página de pagamento), e o primeiro mês é grátis. Cancele a qualquer momento no portal de cobrança.
- Você decide para onde suas câmeras apontam. Cumpra a lei e respeite as pessoas que você filma.
- Este não é um serviço de alarme ou de emergência. Não dependa dele para a segurança de ninguém.

---

## 1. Quem sou eu e a que se aplicam estes termos

Sou a única pessoa que desenvolve e mantém o Old Phone Home Cam (oldphonehomecam.com): {{< param "operatorName" >}}, no Brasil. “Você” é a pessoa que usa meus serviços.

Estes termos se aplicam aos meus serviços:
- **nomes de casa:** o endereço seguro que meu servidor fornece de graça para cada casa;
- **assistir de fora (gratuito):** vincular um computador de casa a uma conta gratuita para ver suas câmeras fora de casa;
- **plano na nuvem:** o serviço pago no meu servidor;
- **site** e download do app.

Os nomes de casa, o acesso gratuito de fora de casa, o site e o download do app são **os serviços gratuitos**.

**O código segue outras regras.** O programa do computador de casa, o app para Android, a página da câmera e o app no navegador são de código aberto sob a **GNU Affero General Public License, versão 3 (AGPL-3.0)**. Ao código, só se aplica a AGPL. Estes termos não acrescentam condições à licença. Como diz a AGPL, o código é fornecido sem garantia. Se você rodar o programa por conta própria, seus vídeos ficam no seu computador, e mantê-los em segurança é responsabilidade sua.

A [Política de Privacidade](/privacy/) explica quais dados guardo e por quê.

Você precisa ter pelo menos 18 anos para contratar o plano na nuvem.

## 2. Nomes de casa (gratuitos)

Meu servidor responde a consultas de nomes de `home.oldphonehomecam.com`. Assim, a página de cada casa recebe um certificado válido, e os navegadores a abrem sem mostrar um aviso.
- O serviço é gratuito e fornecido **no estado em que se encontra**. Posso alterá-lo ou limitá-lo. Se eu planejar encerrá-lo, avisarei no site e no GitHub com 60 dias de antecedência, quando for possível. Sem ele, sua casa ainda funciona, com um aviso no navegador.
- Sua casa recebe o certificado diretamente da **Let's Encrypt**. Ao fazer isso, sua casa, como assinante da Let's Encrypt, aceita em seu nome o Contrato de Assinante da Let's Encrypt (<https://letsencrypt.org/repository/>). Se você não aceitar o contrato, desative os nomes de casa.
- A Let's Encrypt limita a quantidade de certificados que emite, então uma casa nova pode ter que esperar.
- Os nomes apontam apenas para endereços dentro de uma rede doméstica.

### Assistir de fora (gratuito)

Você pode vincular **um** computador de casa a uma conta gratuita em `app.oldphonehomecam.com` (`./install.sh link`) para assistir às suas câmeras fora de casa.
- **Seus vídeos ficam no seu computador.** Nada é guardado no meu servidor; o vídeo ao vivo e as gravações só passam pelo meu servidor até o seu navegador enquanto você assiste.
- **Limites:** uma casa vinculada por conta gratuita, até **10 GB por mês** de tráfego de transmissão e um limite de tempo por transmissão ao vivo (30 minutos por padrão).
- O serviço é gratuito e fornecido **no estado em que se encontra**. Posso alterá-lo ou limitá-lo. Se eu planejar encerrá-lo, avisarei no site e no GitHub com 60 dias de antecedência, quando for possível. Sem ele, sua casa continua funcionando normalmente no Wi-Fi de casa.

## 3. O plano na nuvem

### O que o plano inclui

Por **US$ 3 por mês ou US$ 29 por ano por casa, incluindo qualquer tributo que eu tenha de cobrar** (no Brasil, R$ 15 ou R$ 149. Na zona do euro, 3 € ou 29 €. Nos demais lugares, a página de pagamento mostra o preço em dólares dos Estados Unidos na sua moeda, e esse é o valor cobrado):
- mantenho sua casa funcionando para você (suas câmeras enviam tudo direto para o meu servidor, sem computador em casa), ou guardo uma cópia da sua própria casa;
- você pode ver as câmeras de qualquer lugar;
- guardo tudo que sua casa armazena comigo (vídeos, fotos e registros) **por até 180 dias, dentro do limite de 100 GB**. Os resumos do dia ficam por 30 dias. As gravações mais antigas são apagadas automaticamente. Quando o limite é atingido, as mais antigas são apagadas primeiro.
- se quiser mais espaço, você pode pagar **US$ 2 por mês ou US$ 19 por ano a cada 100 GB a mais** (R$ 10 ou R$ 99 no Brasil, 2 € ou 19 € na zona do euro), na mesma assinatura.

### Pagamento

- Você paga por cartão pela **Stripe**. Nunca vejo o número do seu cartão.
- **O primeiro mês é grátis, uma única vez.** Ele começa quando você assina. O mês grátis não se repete para um e-mail, cartão ou casa que já tenha recebido esse benefício. Se eu puder identificar isso antes de você pagar (pelo seu e-mail), a página de pagamento pede o primeiro pagamento logo no início. Se eu só puder identificar depois que você assinar (pelo seu cartão ou pela casa que você vincular), seu mês grátis termina nesse momento, a Stripe cobra o primeiro pagamento e eu aviso você por e-mail.
- A Stripe pede seu cartão no momento da assinatura. **Se você não cancelar, a Stripe cobra US$ 3 (ou o preço local acima) quando o mês grátis termina, e depois todo mês no mesmo dia (ou US$ 29, e depois todo ano), até você cancelar.**
- A página de pagamento e o e-mail de confirmação da Stripe mostram o preço, a data da primeira cobrança e como cancelar. Vou mandar um e-mail para você cerca de 7 dias antes do fim do mês grátis.
- Se você pagar em dólares dos Estados Unidos, seu banco pode cobrar tarifas próprias. Se a página de pagamento mostrar o preço na sua moeda, a conversão já está incluída nesse valor.
- Cada assinatura cobre uma casa.

### Sua conta

- Logo depois que você assinar, envio por e-mail seus dados de acesso a **app.oldphonehomecam.com**: seu e-mail e uma senha temporária. Na primeira vez que entrar, você escolhe sua própria senha. A temporária deixa de funcionar.
- Você entra com seu e-mail e sua senha. Você pode ativar o login em duas etapas.
- Para guardar uma cópia da sua própria casa, a página da conta fornece um código de uso único. O computador de casa usa esse código para se vincular à conta (`./install.sh link <code>`).
- Não compartilhe sua senha. O que acontece com seu login é responsabilidade sua, a menos que seja por minha culpa.

### Cancelamento

- Cancele **a qualquer momento** no **portal de cobrança** (operado pela Stripe, com um link em cada recibo).
- Seu plano continua ativo até o fim do mês que você pagou.
- Se cancelar durante o mês grátis, você não paga nada.

**Direito de arrependimento.** Se você for consumidor na UE ou no Reino Unido, pode desistir em até 14 dias após assinar. No Brasil, o prazo é de 7 dias. Você não precisa dar um motivo. Como o primeiro mês é grátis, cancelar pelo portal de cobrança ou me enviar um e-mail nesse prazo não custa nada. Você pode usar o formulário de arrependimento no fim destes termos ou simplesmente escrever para {{< param "contactEmail" >}}.

### Reembolsos

Não faço reembolso proporcional do mês após o cancelamento. Se o serviço não funcionou para você em um mês que pagou, escreva para mim em até 30 dias e eu reembolso esse mês. Nada aqui retira qualquer direito que a legislação de defesa do consumidor de onde você mora lhe garanta.

### Alterações de preço

Vou avisar você por e-mail com pelo menos **30 dias** de antecedência quando um novo preço for passar a valer para você. Ele passa a valer no primeiro pagamento após esses 30 dias. Se não concordar, cancele antes disso.

### Quando sua assinatura termina

Sua assinatura termina no fim do mês pago após o cancelamento ou quando a Stripe para de tentar cobrar um pagamento que falhou. Então:
1. Sua conta na nuvem fica **disponível só para consulta por 30 dias**. Você pode entrar, ver e baixar as gravações. **Nada novo é guardado na nuvem. Se eu mantiver sua casa para você, suas câmeras param de gravar** (veja a seção 7). Enquanto sua conta estiver disponível só para consulta, nada é apagado por ter passado do prazo de armazenamento. Você mantém o que estava lá quando sua assinatura terminou.
2. Após esses 30 dias, sua conta e **todas as gravações dela são apagadas de vez.**
3. **Nunca mexo na pasta da sua casa no seu computador.**

Se você voltar a pagar dentro desses 30 dias, tudo volta a funcionar como antes.

## 4. Suas gravações e as pessoas que aparecem nelas

**Você decide para onde suas câmeras apontam e é responsável pelo que elas gravam.** Gravar pessoas é uma atividade regulamentada em quase todo lugar, e as regras variam conforme o país e o estado. A lei se aplica independentemente de como você usa o programa. No plano na nuvem, isso também é uma condição destes termos.
- **Avise as pessoas.** Diga a quem mora com você e às visitas que há câmeras. Coloque um aviso onde a lei exigir. Se a lei exigir consentimento, obtenha-o.
- **Quem trabalha na sua casa**, como babás, profissionais de limpeza e cuidadores, costuma ter proteção adicional. Pode ser necessário avisar essas pessoas por escrito.
- **Nunca em locais privados:** banheiros, locais para troca de roupa, quartos de hóspedes ou de quem trabalha na casa, ou qualquer lugar onde as pessoas esperem ter privacidade.
- **Vizinhos e a rua.** Aponte as câmeras para sua própria casa. Não filme casas vizinhas nem espaços públicos além do que a lei local permite. Na UE, uma câmera que filma um espaço público pode sujeitar você a obrigações previstas no GDPR.
- **Crianças.** As câmeras podem filmar crianças. Você é responsável por essas gravações.
- **Pedidos.** Se alguém que você filmou pedir para ver ou apagar as imagens em que aparece, cabe a você responder ao pedido. Eu ajudo se as gravações estiverem no plano na nuvem.

**As gravações são suas.** Você me autoriza a guardá-las, copiá-las, enviá-las e apagá-las apenas para oferecer a você o plano na nuvem.

## 5. O que você não pode fazer

Não use os nomes de casa nem o plano na nuvem para:
- gravar pessoas em segredo ou onde a gravação for ilegal;
- perseguir, assediar, espionar ou controlar alguém, inclusive um parceiro ou familiar;
- guardar ou compartilhar imagens de natureza sexual de qualquer pessoa sem consentimento, ou qualquer imagem que explore sexualmente uma criança;
- violar a lei ou os direitos de alguém;
- acessar uma casa, conta ou câmera que não seja sua;
- atacar, sobrecarregar ou sondar meu servidor ou o serviço de nomes, ou usá-lo para amplificar ataques;
- contornar limites, como os de novos nomes ou de logins;
- revender o plano na nuvem ou compartilhar uma assinatura entre casas.

Se você fizer isso, posso suspender ou encerrar sua conta (seção 9) e denunciar conteúdo ilegal quando a lei exigir.

## 6. Quando guardo suas gravações para você

No plano na nuvem, guardo gravações para você na condição de operador (art. 28 do GDPR). Comprometo-me a:
- agir apenas conforme suas instruções, ou seja, as configurações que você escolhe;
- manter as gravações em sigilo. Sou a única pessoa com acesso;
- protegê-las como descreve a seção 14 da Política de Privacidade;
- usar apenas meu provedor de hospedagem como suboperador e avisar você sobre qualquer mudança com 30 dias de antecedência, para que você possa se opor ou cancelar;
- ajudar você a responder a pedidos das pessoas que você filmou;
- avisar você sobre um incidente de segurança sem demora indevida;
- apagar tudo quando sua assinatura terminar, nos prazos da seção 3;
- fornecer as informações de que você precisa para verificar tudo isso.

## 7. Não é um serviço de alarme ou de emergência

O Old Phone Home Cam grava o que se move para que você possa ver depois o que aconteceu. **Não é um serviço de segurança, alarme ou monitoramento.** Ninguém fica de olho nas suas câmeras, e o serviço não liga para ninguém. Atualmente, ele não envia alertas.

**Não dependa dele para manter uma pessoa, um animal de estimação ou seus bens em segurança** e não o use no lugar de alguém que cuide de um bebê ou de uma pessoa que precise de cuidados.

O sistema pode deixar de gravar alguma coisa por problemas com a bateria ou o calor do celular, porque o Android interrompeu o app, por falhas no Wi-Fi, na internet, no computador de casa ou no meu servidor, por falta de espaço no disco, por algo bloqueando a visão da câmera ou por movimentos que ela não detecta.

Em uma emergência, ligue para o número de emergência local.

## 8. Disponibilidade

Cuido disso sozinho. Tento manter tudo funcionando, mas **não garanto nenhum tempo de disponibilidade.** Meu servidor pode sair do ar por manutenção ou por problemas, às vezes sem aviso. Se eu mantiver sua casa para você e meu servidor estiver fora do ar, suas câmeras podem deixar de gravar ou perder gravações.

Posso alterar os recursos. Se uma mudança retirar algo importante do plano na nuvem, vou avisar você por e-mail com 30 dias de antecedência, e você poderá cancelar. Se eu encerrar o plano na nuvem de vez, vou avisar você com pelo menos **60 dias de antecedência** para que você possa baixar suas gravações. Vou reembolsar qualquer mês que você tenha pago e não possa usar.

Guarde sua própria cópia de tudo que for importante.

## 9. Encerramento

**Você** pode parar a qualquer momento: cancele no portal de cobrança. Para excluir mais cedo sua conta ou seu nome de casa, escreva para {{< param "contactEmail" >}}.

**Eu** posso suspender ou encerrar sua conta se você descumprir a seção 4 ou 5 ou violar a lei, se sua conta colocar o serviço ou outras pessoas em risco ou se uma autoridade exigir. Quando for possível, aviso você primeiro e dou um prazo para corrigir o problema. Não faço isso em caso de violação grave, como uma câmera em um banheiro ou um ataque ao servidor. Se eu encerrar uma conta paga sem motivo válido nos termos deste documento, reembolso o restante do mês pago. Em seguida, aplica-se a seção 3, “Quando sua assinatura termina”. Se eu encerrar uma conta por violação grave, ela não fica disponível só para consulta: eu a excluo ou guardo apenas o que a lei me obriga a guardar (por exemplo, para as autoridades).

## 10. Garantias e responsabilidade

Os nomes de casa são fornecidos **no estado em que se encontram**. Presto o serviço do plano na nuvem com cuidado e competência razoáveis. Além disso, até onde a lei permite, não garanto que ele funcione sem interrupções, registre todos os eventos ou atenda à sua finalidade.

Até onde a lei permite:
- não respondo por perdas indiretas nem pelo que uma câmera deixou de gravar;
- não respondo por furtos, invasões, incêndios, lesões nem por qualquer evento que as câmeras deixaram de gravar ou impedir;
- não respondo pelo que você grava nem pelo uso que você faz das gravações;
- minha responsabilidade total perante você em um ano se limita ao que você me pagou nos 12 meses anteriores à apresentação da reclamação, ou a US$ 50 se você usa apenas os serviços gratuitos.

**Nada nestes termos limita responsabilidades que a lei não me permite limitar**, como por morte ou lesão causada por minha negligência ou por fraude, nem limita seus direitos como consumidor.

## 11. Reclamações legais decorrentes das suas gravações

Se alguém apresentar uma reclamação legal contra mim porque você descumpriu a seção 4 ou 5, você concorda em cobrir os custos razoáveis que eu tiver com isso, até onde a lei permite.

## 12. Alterações nestes termos

Vou colocar a nova data no início da página e avisar os clientes da nuvem por e-mail com pelo menos **30 dias** de antecedência sobre qualquer alteração importante. Se você não concordar, cancele antes que a alteração passe a valer. Todas as versões anteriores estão disponíveis publicamente no GitHub.

## 13. Lei aplicável e disputas

Aplica-se a legislação do Brasil, e as disputas são decididas pelos tribunais desse país. Se você for consumidor, mantém a proteção da lei de onde mora e pode recorrer aos tribunais locais. Se houver um desacordo entre nós, escreva primeiro para mim, por favor: dá para resolver a maioria dos problemas conversando.

## 14. Contato

- **Perguntas sobre o produto e erros:** tópicos no GitHub, em {{< param "repoUrl" >}}. **Os tópicos são públicos.** Não publique vídeos, fotos, senhas nem dados pessoais ali.
- **Cobrança, cartão, recibos e cancelamento:** portal de cobrança, com um link em cada recibo.
- **Só para assuntos privados:** {{< param "contactEmail" >}}. Use esse endereço para pedidos de privacidade, problemas de conta ou reembolso que não possam ser públicos e notificações legais. Esse endereço não serve para suporte do produto.

## 15. Demais disposições

- Se um tribunal considerar inválida uma parte destes termos, o restante continua valendo.
- Você não pode transferir sua conta sem minha autorização. Posso transferir estes termos a quem assumir o serviço. Avisarei você antes, e você poderá cancelar.
- Estes termos e a Política de Privacidade constituem todo o acordo sobre meus serviços.

---

## Anexo: modelo de formulário de arrependimento

Preencha e envie apenas se quiser desistir do contrato (seção 3).

> Para: {{< param "operatorName" >}}, {{< param "contactEmail" >}}
>
> Comunico que desisto do meu contrato do plano na nuvem.
>
> Data da assinatura: \_\_\_\_\_\_ · Nome: \_\_\_\_\_\_ · E-mail usado na assinatura: \_\_\_\_\_\_ · Data: \_\_\_\_\_\_
