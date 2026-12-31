---
title: "Politique de confidentialité"
description: "Comment Old Phone Home Cam traite les données du service gratuit de noms de maison, du forfait cloud facultatif, du site et des applications."
---

Dernière mise à jour : {{< date "privacyDate" >}}
Ceci est une traduction et, en cas de divergence, la version anglaise s’applique.

**En bref :**
- Avec les services gratuits, vos vidéos restent sur votre ordinateur. Mon serveur donne seulement une adresse sécurisée gratuite à votre maison. Pour cela, il conserve un identifiant aléatoire et l’empreinte d’un secret, jamais de vidéo.
- Avec le forfait cloud, je conserve pour vous les vidéos et les images de votre maison jusqu’à 180 jours, dans la limite de stockage de votre forfait. Elles vous appartiennent. Je ne les regarde pas, je ne les vends pas, je n’affiche pas de publicité et je ne les utilise pas pour entraîner une IA.
- Stripe gère les paiements. Je ne vois jamais votre numéro de carte.
- Pour consulter, corriger ou supprimer vos données, écrivez à {{< param "contactEmail" >}}.

---

## 1. Qui je suis

Old Phone Home Cam (oldphonehomecam.com) est créé et géré par une seule personne : moi, {{< param "operatorName" >}}, au {{< param "country" >}}. Pour toute question confidentielle, écrivez-moi à **{{< param "contactEmail" >}}**.

Cette politique couvre mes services gratuits (les noms de maison, l’accès gratuit depuis l’extérieur, le site et le téléchargement de l’application), le forfait cloud, ainsi que l’appli Android et la page de la caméra lorsqu’elles m’envoient des données. Elle ne couvre pas le logiciel une fois qu’il tourne sur votre ordinateur : je ne vois jamais ce qu’il y conserve.

## 2. Vos données et vos enregistrements

| Données | Qui décide de leur utilisation | Mon rôle |
|---|---|---|
| Votre compte, vos paiements, les noms de maison et les journaux du serveur | Moi | Responsable du traitement |
| Les vidéos et les images stockées avec le forfait cloud | Vous | Sous-traitant : je les conserve, je prépare vos résumés du jour et je vous les montre. Rien de plus |
| Les vidéos et les images sur votre ordinateur | Vous | Aucun : je ne les reçois jamais |

Pour les enregistrements dans le cloud, je respecte les obligations de sous-traitance prévues à la section 6 des [Conditions d’utilisation](/terms/).

## 3. Maisons gratuites : noms de maison

Le logiciel gratuit garde vos vidéos sur votre ordinateur. La seule chose que fait mon serveur pour une maison qui utilise le service gratuit, c’est lui donner un **nom de maison** : une adresse sécurisée qui permet aux navigateurs d’ouvrir sa page sans avertissement.

Le programme d’installation active les noms de maison. Vous pouvez les désactiver en laissant `NAMES_SERVER=` vide dans le fichier de réglages de votre maison. Votre maison fonctionne alors de la même façon, mais les navigateurs affichent un avertissement sur sa page et rien ne me parvient.

Quand les noms de maison sont activés, votre maison demande une seule fois un identifiant aléatoire à mon serveur. Le nom de sa page contient alors son adresse sur votre Wi-Fi, par exemple `192-168-1-5.<id>.home.oldphonehomecam.com`. Ce type d’adresse fonctionne uniquement à l’intérieur d’une maison, et de nombreuses maisons utilisent la même. Tous les 60 jours, votre maison renouvelle son certificat auprès de Let's Encrypt. Pour prouver qu’elle détient le nom, elle donne à mon serveur un code court à présenter.

Ce que reçoit mon serveur :

| Quoi | Pourquoi | Combien de temps |
|---|---|---|
| L’identifiant aléatoire de votre maison | Pour répondre aux requêtes sur le nom de votre maison | Supprimé 12 mois après le dernier renouvellement de son certificat, ou plus tôt si vous le demandez |
| Une empreinte non réversible du secret de votre maison | Pour que seule votre maison puisse définir ses codes | Comme l’identifiant |
| Le code court pour chaque vérification du certificat | Let's Encrypt le lit | En mémoire uniquement, supprimé après la vérification. Jamais écrit sur disque |
| L’adresse Internet publique qui demande un nouvel identifiant, avec le nombre d’identifiants qu’elle a demandés | Pour limiter les nouveaux identifiants à 10 par jour et par adresse | En mémoire uniquement, jamais écrit sur disque, effacé au redémarrage du serveur |
| Pour chaque requête sur un nom, le réseau d’où elle provient (la première partie de l’adresse) | Pour limiter les afflux de requêtes | En mémoire uniquement, jamais écrit sur disque, effacé au redémarrage du serveur |

**Requêtes sur les noms.** Quand un navigateur ouvre la page de votre maison, une requête sur son nom arrive à mon serveur. Elle contient l’identifiant de votre maison et son adresse sur votre Wi-Fi. Mon serveur répond et **n’en garde aucune trace.** La requête passe généralement par le service DNS de votre fournisseur d’accès à Internet ou de votre routeur, qui la voit aussi.

**Journaux publics des certificats.** Chaque certificat web figure dans des journaux publics. Le certificat de votre maison est établi pour `*.<id>.home.oldphonehomecam.com`. Il indique l’identifiant aléatoire, sans adresse ni information sur vous.

**Let's Encrypt.** Votre maison communique directement avec Let's Encrypt, sans passer par moi, et ne lui envoie aucune adresse courriel. Let's Encrypt voit l’adresse Internet publique de votre maison. Sa propre politique de confidentialité s’applique : <https://letsencrypt.org/privacy/>.

### Regarder de l’extérieur (gratuit)

Si vous liez un ordinateur de maison à un compte gratuit (`./install.sh link`), mon serveur conserve votre adresse e-mail, vos données de connexion, votre volume de trafic mensuel, ainsi que le nom, l’identifiant, le fuseau horaire, l’empreinte de la clé de liaison, la liste des caméras et l’état de votre maison (les mêmes informations de compte et de maison que celles listées à la section 4). **Aucune vidéo ni image n’est stockée sur mon serveur :** la vidéo en direct et les enregistrements gardés sur votre ordinateur transitent par mon serveur vers votre navigateur uniquement pendant que vous regardez.

## 4. Le forfait cloud

Avec le forfait cloud, je garde une copie de votre maison ou je fais fonctionner votre maison pour vous (vos caméras envoient leurs enregistrements directement à mon serveur). Dans les deux cas, mon serveur conserve ce qui suit.

**Vos enregistrements** (vous décidez de leur utilisation et je les conserve pour vous) :
- **les vidéos**, enregistrées quand il y a du mouvement. Elles sont sans son : les applications n’enregistrent pas l’audio ;
- **les images** : une par minute quand rien ne bouge et une par vidéo ;
- **les informations sur les vidéos** : quand chaque vidéo a commencé et s’est terminée, et quelle caméra l’a enregistrée ;
- **les résumés du jour** : une image des moments de la journée et une vidéo de 45 secondes au maximum. Le courriel de résumé quotidien contient cette image, jamais la vidéo. Vous pouvez désactiver le courriel dans les réglages ou avec le lien qu’il contient. Supprimer une vidéo ne retire pas son image d’un courriel déjà envoyé.

Si vous gardez une copie de votre maison, celle-ci envoie les images, les informations sur les vidéos et les résumés à mon serveur, même si vous gardez les vidéos uniquement chez vous. Vous pouvez ainsi consulter votre historique où que vous soyez. Les vidéos complètes n’arrivent sur mon serveur que si vous choisissez « Serveur » comme lieu de stockage. Le direct et les extraits gardés chez vous vous parviennent via mon serveur sans y être stockés.

**Votre voix**, quand vous parlez par une caméra : ce que vous dites, jusqu’à 30 secondes à la fois, passe par mon serveur pour arriver à la caméra, qui le diffuse. Ni le serveur ni la caméra ne le conservent. Chez vous, sur votre ordinateur, votre voix ne me parvient pas du tout.

**Votre compte et votre maison** (je décide de l’utilisation) :

| Quoi | Pourquoi |
|---|---|
| Votre adresse courriel, transmise par Stripe | Pour vous connecter et pour que je puisse vous écrire au sujet de votre compte |
| Les données de connexion : votre mot de passe sous forme d’empreinte non réversible (je ne peux pas le lire), votre secret de connexion en deux étapes si vous l’activez et vos sessions | Pour vous connecter. L’ordinateur de la maison reçoit aussi l’empreinte du mot de passe, pour que votre mot de passe fonctionne chez vous en cas de panne d’Internet |
| Le fait que votre adresse courriel, votre carte ou votre maison ait déjà donné droit à un mois gratuit : une empreinte non réversible de l’adresse courriel, l’empreinte de la carte fournie par Stripe (sans son numéro) et l’identifiant de la maison | Pour n’accorder le mois gratuit qu’une fois |
| Le nom de votre maison, son fuseau horaire et une empreinte de sa clé d’association | Pour afficher votre maison et permettre à votre seul ordinateur de la maison de s’y associer |
| Vos caméras : leurs identifiants, leurs noms, leurs réglages, la dernière fois que chacune a été détectée et si vous l’avez approuvée | Pour les afficher et les gérer |
| L’état de votre maison : l’espace disque, ses adresses sur votre Wi-Fi, la batterie et la température de chaque caméra | Pour afficher la rubrique « État » et aider un téléphone à distance à retrouver sa maison |
| Vos choix de stockage, les approbations en attente pour votre maison et les vidéos que vous avez supprimées | Pour en tenir compte, y compris chez vous |
| Les échecs de connexion par adresse Internet, en mémoire uniquement | Pour ralentir les tentatives de deviner un mot de passe |

**Journaux du serveur.** Quand l’ordinateur de la maison s’associe à mon serveur, le journal enregistre l’identifiant de votre maison, son nom et l’adresse Internet publique utilisée pour l’association. Les erreurs sont aussi consignées. Le serveur web placé devant lui ne tient aucun journal d’accès.

## 5. Paiements

Stripe encaisse les paiements sur sa propre page. Je ne vois ni ne conserve jamais votre numéro de carte. Stripe me communique votre nom, votre adresse courriel, votre pays, votre forfait et, si vous avez payé, à quelle date. Stripe peut me montrer la marque de votre carte, ses 4 derniers chiffres et une empreinte qui indique si la même carte a déjà été utilisée, sans son numéro. J’utilise ces données pour gérer votre compte et conserver les documents fiscaux exigés par la loi. Stripe utilise aussi les données à ses propres fins, par exemple pour détecter les fraudes, conformément à sa politique : <https://stripe.com/privacy>.

## 6. Le site, l’application et l’assistance

**Le site** ne dépose aucun témoin de connexion (cookie) et n’utilise ni publicité ni traceur. Le serveur web ne tient aucun journal d’accès. Il compte les visites avec Umami, qui tourne sur mon propre serveur : aucune société de mesure d’audience ne les reçoit. Pour chaque page, il enregistre l’adresse et le titre, la page d’où vous venez, votre navigateur, système, type d’appareil, taille d’écran et langue, ainsi que le pays, la région et la ville déduits de votre adresse internet. Votre adresse n’est pas conservée : elle est combinée avec votre navigateur en un code de visiteur qui change chaque mois. Si votre navigateur envoie Global Privacy Control ou Do Not Track, rien n’est compté.

**L’application web du cloud** dépose un seul cookie, `__Host-hc_session`, pour garder votre session ouverte pendant 30 jours. Pour s’ouvrir plus vite, elle garde aussi ce que vous avez vu en dernier dans l’espace de stockage du navigateur sur votre appareil : l’adresse courriel et le forfait de votre compte, les noms et réglages de vos maisons et caméras, ainsi que les listes de vidéos et de résumés. Aucune image ni vidéo. La déconnexion efface ces données, et l’ouverture de l’application efface celles qui datent de plus de 7 jours. Utilisée dans un navigateur sur `app.oldphonehomecam.com`, elle compte aussi les écrans visités avec le même Umami auto-hébergé (uniquement le chemin de la page — jamais de paramètres, codes, jetons ni les noms de vos maisons ou caméras ; jamais sur votre ordinateur local ni dans l’appli Android ; désactivé avec Global Privacy Control ou Do Not Track).

**La page de la caméra** conserve la clé de la caméra et les vidéos qui n’ont pas encore été envoyées dans l’espace de stockage du navigateur sur votre appareil.

**L’appli Android** n’utilise ni outil de mesure d’audience, ni publicité, ni rapport de plantage. Elle ne demande pas l’accès au microphone ni à votre position. Elle envoie les vidéos à l’ordinateur de la maison ou à mon serveur si je fais fonctionner votre maison. Elle ne contacte mon serveur que si vous choisissez « J’ai un compte cloud » : pour vous connecter, regarder, gérer votre compte ou ajouter une caméra.

**L’assistance sur GitHub est publique.** Tout le monde peut lire ce que vous écrivez dans un ticket GitHub, et la politique de confidentialité de GitHub s’applique. N’y publiez jamais de vidéos, d’images, de mots de passe ni de renseignements personnels. Si vous l’avez fait par erreur, demandez-moi de retirer la publication et je le ferai. Pour toute question confidentielle, utilisez {{< param "contactEmail" >}}.

## 7. Ce que je ne fais pas

- Je ne vends ni ne partage vos données à des fins publicitaires et je n’affiche pas de publicité.
- Je n’utilise pas vos vidéos ni vos images pour entraîner une IA.
- Je ne regarde pas vos enregistrements. Ils sont stockés sur un serveur que j’exploite, donc je *peux* les consulter. Je les ouvre seulement à votre demande (par exemple pour résoudre un problème), si la loi l’exige ou pour faire cesser une violation manifeste des Conditions d’utilisation qui m’a été signalée. Je ne regarde que ce qui est nécessaire et je vous en informe, sauf si la loi me l’interdit.
- Je ne prends aucune décision automatisée à votre sujet qui produise des effets juridiques ou vous affecte de façon significative de manière comparable.

## 8. Pourquoi j’utilise vos données

| Utilisation | Base juridique (art. 6 du RGPD, art. 7 de la LGPD) |
|---|---|
| Noms de maison, forfait cloud, stockage de vos enregistrements | Contrat |
| Paiements et documents fiscaux | Contrat et obligation légale |
| Limites, journaux, lutte contre les abus | Intérêt légitime à fournir un service sûr et fonctionnel |
| Compter les visites du site et de l’application web du cloud | Intérêt légitime à savoir combien de personnes les visitent et quels écrans elles utilisent. Pour vous y opposer, activez Global Privacy Control ou Do Not Track |
| Accorder le mois gratuit une seule fois | Intérêt légitime à éviter les abus liés à cette offre |
| Vous répondre | Intérêt légitime ou contrat |

Vous n’êtes pas obligé de me fournir quoi que ce soit. Sans adresse courriel et sans paiement, je ne peux pas gérer de compte cloud. Sans nom de maison, votre maison fonctionne quand même, avec un avertissement du navigateur.

## 9. Qui traite aussi les données

| Qui | Pour quoi faire |
|---|---|
| Mon hébergeur cloud (UE) | Le serveur : tout ce qui figure aux sections 3 et 4, et le comptage des visites |
| Stripe (États-Unis) | Les paiements |
| GitHub (États-Unis) | Le code et l’assistance publique |
| {{< param "emailProvider" >}} | L’envoi des courriels liés à votre compte : vos identifiants de connexion, les avis concernant votre compte et le résumé quotidien avec son image |
| {{< param "mailboxProvider" >}} | Ma boîte de réception : les courriels que vous envoyez à {{< param "contactEmail" >}} |

Je ne communique vos données à d’autres personnes ou organismes que si la loi l’exige, par exemple en vertu d’une ordonnance judiciaire valide. Quand la loi le permet, je vous en informe d’abord. Votre maison communique directement avec Let's Encrypt, sans passer par moi.

Si je cède le service, vos données sont transmises au nouveau propriétaire conformément à la présente politique. Je vous préviens d’abord, et vous pouvez supprimer votre compte avant le transfert.

Les données qui quittent l’UE, le Royaume-Uni ou le Brésil sont couvertes par les garanties prévues par la loi : une décision d’adéquation, le cadre de protection des données UE–États-Unis ou des clauses contractuelles types.

## 10. Combien de temps je conserve les données

| Quoi | Combien de temps |
|---|---|
| Nom de maison gratuit | 12 mois après le dernier renouvellement, ou jusqu’à ce que vous demandiez sa suppression |
| Tout ce qu’une maison stocke dans le cloud : vidéos, images, informations sur les vidéos et résumés | Jusqu’à 180 jours, dans la limite de stockage de votre forfait. Les résumés du jour sont conservés 30 jours. Les enregistrements plus anciens sont supprimés automatiquement. Quand la limite est atteinte, les plus anciens sont supprimés en premier |
| Traces des vidéos supprimées | 7 jours |
| Sessions de connexion | 30 jours, ou jusqu’à votre déconnexion |
| Le mot de passe temporaire dans votre courriel de bienvenue | Jusqu’à ce que vous choisissiez le vôtre, ou 7 jours |
| Traces des personnes qui ont bénéficié d’un mois gratuit | 3 ans après ce mois gratuit, même si le compte est supprimé |
| Votre compte cloud après la fin de votre abonnement | En lecture seule pendant 30 jours, puis supprimé définitivement. Pendant la période de lecture seule, rien n’est supprimé en raison de son ancienneté |
| Journaux du serveur | 14 jours |
| Comptage des visites du site et de l’application web du cloud | Tant que le site existe. Passé le mois où elles ont été faites, personne, pas même moi, ne peut les relier à un visiteur |
| Sauvegardes | {{< param "backupRule" >}} |
| Documents de paiement et documents fiscaux | {{< param "taxYears" >}} ans, comme l’exige la législation fiscale |
| Courriels échangés avec vous | 2 ans après le dernier courriel |

Vous pouvez supprimer vous-même des vidéos à tout moment. La suppression s’applique dans le cloud, dans votre maison et sur vos caméras.

## 11. Vos droits

Tout le monde a les mêmes droits, quel que soit son lieu de résidence. Vous pouvez me demander de :
- vous montrer les données que je détiens sur vous et vous en remettre une copie que vous pourrez utiliser ailleurs ;
- les corriger ;
- les supprimer ;
- cesser ou limiter une utilisation de ces données, ou vous opposer à cette utilisation ;
- vous dire avec qui je les partage.

Écrivez à **{{< param "contactEmail" >}}**. Pour une maison qui utilise le service gratuit, indiquez son identifiant (dans `name.json`, dans le dossier de votre maison). Je peux vous demander de me montrer le secret qui figure à côté pour vérifier que la demande vient de vous. Pour un compte cloud, écrivez depuis l’adresse courriel de votre compte. Je réponds dans les 15 jours et, si je ne peux pas faire quelque chose, je vous explique pourquoi. L’exercice de ces droits ne vous coûte jamais rien.

Au titre de la LGPD brésilienne, je suis aussi le responsable de la protection des données (encarregado), joignable à {{< param "contactEmail" >}}.

Vous pouvez aussi déposer une réclamation auprès de votre autorité de protection des données, par exemple l’autorité de votre pays dans l’UE ou l’ANPD au Brésil.

## 12. Si la caméra de quelqu’un vous a filmé

C’est le propriétaire de la caméra qui décide de l’utilisation de ces enregistrements, pas moi. S’ils sont sur son ordinateur, je n’y ai pas accès. S’ils sont dans le forfait cloud, adressez-vous d’abord au propriétaire. Si vous ne pouvez pas, écrivez à {{< param "contactEmail" >}} en indiquant la maison ou l’adresse et à peu près quand vous avez été filmé. Je transmettrai votre demande au propriétaire. Je supprime les enregistrements sur instruction du propriétaire, ou de ma propre initiative si la loi l’exige ou si l’enregistrement enfreint clairement les Conditions d’utilisation (par exemple, une caméra dans une salle de bain). Je ne vous enverrai pas d’enregistrements d’autres personnes.

## 13. Enfants

Vous devez avoir 18 ans pour avoir un compte cloud, et l’appli Android est destinée aux personnes de 13 ans et plus. Le service n’est pas conçu pour les jeunes enfants. Si un enfant a un compte, écrivez-moi et je le supprimerai. Les caméras d’une maison peuvent filmer des enfants : le propriétaire de la caméra est responsable de ces enregistrements.

## 14. Sécurité

- Le trafic sur Internet, ainsi que les échanges avec mon serveur dans les deux sens, sont chiffrés (HTTPS).
- Sur le Wi-Fi de votre maison, l’appli Android envoie les vidéos à l’ordinateur de la maison sans chiffrement. Les caméras qui fonctionnent dans un navigateur utilisent HTTPS. À chaque connexion, chaque caméra prouve qu’elle détient sa clé.
- Les mots de passe, les clés de session, les clés d’association et les secrets des noms de maison sont uniquement stockés sous forme d’empreintes non réversibles. Le mot de passe temporaire dans votre courriel de bienvenue ne fonctionne qu’une fois, jusqu’à ce que vous choisissiez le vôtre.
- La connexion en deux étapes est disponible. Les tentatives répétées avec un mot de passe incorrect sont ralenties, puis bloquées.
- Je suis le seul à pouvoir me connecter au serveur.
- Sur le Wi-Fi de votre maison, toute personne connectée au réseau peut regarder vos caméras sans ouvrir de session.

Si une violation met vos données en danger, je vous en informerai et j’en informerai les autorités comme l’exige la loi.

## 15. Modifications

Quand je modifie cette politique, je mets à jour la date en haut de la page. Pour les modifications importantes, j’envoie un courriel aux abonnés au cloud au moins 30 jours à l’avance. Toutes les versions précédentes sont publiques sur GitHub.
