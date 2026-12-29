---
title: "Conditions d’utilisation"
description: "Conditions d’utilisation du service gratuit de noms de maison, du forfait cloud facultatif et du site d’Old Phone Home Cam."
---

Dernière mise à jour : {{< date "legalDate" >}}
Ceci est une traduction et, en cas de divergence, la version anglaise s’applique.

**En bref :**
- Le logiciel est gratuit et open source sous licence AGPL-3.0. Ces conditions couvrent seulement mes services : les noms de maison, le forfait cloud et le site.
- Le forfait cloud coûte 3 $ US par mois ou 29 $ US par an, par maison (R$ 15 ou R$ 149 au Brésil, 3 € ou 29 € dans la zone euro ; ailleurs, le prix en dollars américains converti dans votre monnaie, tel qu’il est affiché sur la page de paiement), et le premier mois est gratuit. Vous pouvez résilier à tout moment dans le portail de facturation.
- Vous décidez où vous pointez vos caméras. Respectez la loi et les personnes que vous filmez.
- Ce service n’est ni un service d’alarme ni un service d’urgence. Ne comptez pas sur lui pour la sécurité de qui que ce soit.

---

## 1. Qui je suis et ce que couvrent ces conditions

Old Phone Home Cam (oldphonehomecam.com) est créé et géré par une seule personne : moi, {{< param "operatorName" >}}, au {{< param "country" >}}. « Vous » désigne la personne qui utilise mes services.

Ces conditions couvrent mes services :
- **les noms de maison** : l’adresse sécurisée gratuite que mon serveur donne à chaque maison ;
- **regarder de l’extérieur (gratuit)** : lier un ordinateur de maison à un compte gratuit pour regarder vos caméras hors de chez vous ;
- **le forfait cloud** : le service payant sur mon serveur ;
- **le site** et le téléchargement de l’application.

Les noms de maison, l’accès gratuit depuis l’extérieur, le site et le téléchargement de l’application sont **les services gratuits**.

**Le code est soumis à des règles distinctes.** Le logiciel de l’ordinateur de la maison, l’appli Android, la page de la caméra et l’application web sont open source sous licence **GNU Affero General Public License, version 3 (AGPL-3.0)**. Seule l’AGPL s’applique au code. Les présentes conditions n’ajoutent rien aux exigences de l’AGPL. Comme le prévoit l’AGPL, le code est fourni sans garantie. Si vous faites tourner le logiciel vous-même, vos vidéos restent sur votre ordinateur et il vous appartient de les protéger.

La [Politique de confidentialité](/privacy/) explique quelles données je garde et pourquoi.

Vous devez avoir 18 ans pour acheter le forfait cloud.

## 2. Noms de maison (gratuits)

Mon serveur répond aux requêtes sur les noms sous `home.oldphonehomecam.com`, pour que la page de chaque maison obtienne un certificat valide et que les navigateurs l’ouvrent sans avertissement.
- Le service est gratuit et fourni **tel quel**. Je peux le modifier ou le limiter. Si je prévois d’y mettre fin, je le signalerai 60 jours à l’avance sur le site et sur GitHub quand je le pourrai. Sans ce service, votre maison fonctionne quand même, avec un avertissement du navigateur.
- Votre maison obtient son certificat directement auprès de **Let's Encrypt**. Ce faisant, elle accepte en votre nom le contrat d’abonnement de Let's Encrypt, en tant qu’abonnée à Let's Encrypt (<https://letsencrypt.org/repository/>). Si vous ne l’acceptez pas, désactivez les noms de maison.
- Let's Encrypt limite le nombre de certificats qu’il délivre. Une nouvelle maison peut donc devoir attendre.
- Les noms pointent uniquement vers des adresses à l’intérieur d’un réseau domestique.

### Regarder de l’extérieur (gratuit)

Vous pouvez lier **un** ordinateur de maison à un compte gratuit sur `app.oldphonehomecam.com` (`./install.sh link`) pour regarder vos caméras hors de chez vous.
- **Vos vidéos restent sur votre ordinateur.** Rien n’est stocké sur mon serveur ; la vidéo en direct et les enregistrements transitent seulement par mon serveur vers votre navigateur pendant que vous regardez.
- **Limites :** une maison liée par compte gratuit, jusqu’à **10 Go par mois** de trafic de diffusion et une durée maximale par flux en direct (30 minutes par défaut).
- Le service est gratuit et fourni **tel quel**. Je peux le modifier ou le limiter. Si je prévois d’y mettre fin, je le signalerai 60 jours à l’avance sur le site et sur GitHub quand je le pourrai. Sans ce service, votre maison continue de fonctionner sur votre Wi-Fi domestique.

## 3. Le forfait cloud

### Ce que comprend le forfait

Pour **3 $ US par mois ou 29 $ US par an, par maison, toutes les taxes que je dois facturer comprises** (R$ 15 ou R$ 149 au Brésil, 3 € ou 29 € dans la zone euro ; partout ailleurs, la page de paiement affiche le prix en dollars américains converti dans votre monnaie, et c’est le montant débité) :
- je fais fonctionner votre maison pour vous (vos caméras envoient leurs enregistrements directement à mon serveur, sans ordinateur chez vous), ou je garde une copie de votre maison ;
- vous pouvez regarder où que vous soyez ;
- je garde tout ce que votre maison stocke chez moi (vidéos, images et informations sur les vidéos) **jusqu’à 180 jours, dans la limite de 100 Go**. Les résumés du jour sont conservés 30 jours. Les enregistrements plus anciens sont supprimés automatiquement. Quand la limite est atteinte, les plus anciens sont supprimés en premier.
- si vous voulez plus de place, c’est **2 $ US par mois ou 19 $ US par an par tranche de 100 Go supplémentaires** (R$ 10 ou R$ 99 au Brésil, 2 € ou 19 € dans la zone euro), sur le même abonnement.

### Paiement

- Vous payez par carte via **Stripe**. Je ne vois jamais votre numéro de carte.
- **Le premier mois est gratuit, une seule fois.** Il commence à votre inscription. Vous ne pouvez pas bénéficier d’un autre mois gratuit avec une adresse courriel, une carte ou une maison qui y a déjà donné droit. Si je peux le savoir avant que vous payiez (grâce à votre adresse courriel), la page de paiement vous demande de payer dès le départ. Si je ne peux le savoir qu’après votre inscription (grâce à votre carte ou à la maison que vous associez), votre mois gratuit prend fin à ce moment-là, Stripe prélève le premier paiement et je vous en informe par courriel.
- Stripe vous demande votre carte à l’inscription. **Sauf si vous résiliez, Stripe prélève 3 $ US (ou le prix local indiqué ci-dessus) à la fin du mois gratuit, puis chaque mois à la même date (ou 29 $ US, puis tous les ans), jusqu’à ce que vous résiliiez.**
- La page de paiement et le courriel de confirmation de Stripe indiquent le prix, la date du premier prélèvement et la marche à suivre pour résilier. Je vous écrirai environ 7 jours avant la fin de votre mois gratuit.
- Si vous payez en dollars américains, votre banque peut ajouter ses propres frais. Si la page de paiement affiche le prix dans votre monnaie, ce prix tient déjà compte de la conversion.
- Un abonnement couvre une seule maison.

### Votre compte

- Dès votre inscription, je vous envoie par courriel vos identifiants pour **app.oldphonehomecam.com** : votre adresse courriel et un mot de passe temporaire. À la première connexion, vous choisissez votre propre mot de passe et le mot de passe temporaire cesse de fonctionner.
- Vous vous connectez avec votre adresse courriel et votre mot de passe. Vous pouvez activer la connexion en deux étapes.
- Pour garder une copie de votre maison, la page de votre compte vous donne un code à usage unique. L’ordinateur de la maison utilise ce code pour s’associer au compte (`./install.sh link <code>`).
- Gardez votre mot de passe pour vous. Vous êtes responsable de ce qui est fait avec vos identifiants, sauf si c’est de ma faute.

### Résiliation

- Résiliez **à tout moment** dans le **portail de facturation** (géré par Stripe et accessible par un lien sur chaque reçu).
- Votre forfait reste actif jusqu’à la fin du mois que vous avez payé.
- Si vous résiliez pendant le mois gratuit, vous ne payez rien.

**Rétractation.** Si vous êtes un consommateur dans l’UE ou au Royaume-Uni, vous pouvez vous rétracter dans les 14 jours suivant votre inscription, et au Brésil dans les 7 jours, sans donner de raison. Le premier mois est gratuit, donc résilier dans le portail de facturation ou m’écrire dans ce délai ne vous coûte rien. Vous pouvez utiliser le modèle de formulaire de rétractation à la fin de ces conditions ou simplement écrire à {{< param "contactEmail" >}}.

### Remboursements

Je ne rembourse pas une partie du mois après votre résiliation. Si le service n’a pas fonctionné pour vous pendant un mois que vous avez payé, écrivez-moi dans les 30 jours et je vous rembourserai ce mois. Rien dans ces conditions ne vous prive d’un droit que vous accorde la législation sur la protection des consommateurs de votre lieu de résidence.

### Changements de prix

Je vous écrirai au moins **30 jours** avant qu’un nouveau prix ne vous soit appliqué. Il s’applique à votre prochain paiement après ces 30 jours. Si vous n’êtes pas d’accord, résiliez avant cette date.

### Quand votre abonnement prend fin

Votre abonnement prend fin à la fin du mois payé après votre résiliation, ou quand Stripe cesse de réessayer un paiement qui a échoué. Ensuite :
1. Votre compte cloud passe **en lecture seule pendant 30 jours**. Vous pouvez vous connecter, regarder et télécharger. **Plus rien de nouveau n’est conservé dans le cloud. Si je fais fonctionner votre maison, vos caméras cessent d’enregistrer** (voir la section 7). Pendant que votre compte est en lecture seule, rien n’est supprimé en raison de son ancienneté : vous gardez ce qu’il y avait à la fin de votre abonnement.
2. Après ces 30 jours, votre compte et **tous ses enregistrements sont supprimés définitivement.**
3. **Le dossier de votre maison sur votre ordinateur n’est jamais modifié.**

Si vous payez de nouveau dans les 30 jours, tout redevient comme avant.

## 4. Vos enregistrements et les personnes que vous filmez

**Vous décidez où vous pointez vos caméras et vous êtes responsable de ce qu’elles enregistrent.** Filmer des personnes est réglementé presque partout, et les règles varient selon les pays et les États. La loi s’applique quelle que soit la façon dont vous faites tourner le logiciel. Pour le forfait cloud, c’est aussi une condition d’utilisation.
- **Prévenez les personnes concernées.** Dites aux personnes qui vivent avec vous et à vos invités qu’il y a des caméras. Installez un panneau là où la loi l’exige. Si la loi exige un consentement, obtenez-le.
- **Les personnes qui travaillent chez vous**, comme les gardes d’enfants, les personnes chargées du ménage et les aides à domicile, bénéficient souvent de protections supplémentaires. Vous devrez peut-être les prévenir par écrit.
- **Jamais dans les lieux où l’intimité doit être respectée** : salles de bain, espaces pour se changer, chambres des invités ou des personnes qui travaillent chez vous, ou tout autre endroit où les personnes s’attendent au respect de leur vie privée.
- **Les voisins et la rue.** Pointez les caméras vers votre propre maison. Ne filmez pas les maisons des voisins ni les espaces publics au-delà de ce que la loi locale autorise. Dans l’UE, filmer un espace public peut vous imposer des obligations au titre du RGPD.
- **Enfants.** Les caméras peuvent filmer des enfants. Vous êtes responsable de ces enregistrements.
- **Demandes.** Si une personne que vous avez filmée demande à voir ou à faire supprimer les enregistrements sur lesquels elle apparaît, c’est à vous de lui répondre. Je vous aiderai si les enregistrements sont stockés dans le cadre du forfait cloud.

**Vos enregistrements vous appartiennent.** Vous m’autorisez à les stocker, les copier, les envoyer et les supprimer uniquement pour vous fournir le forfait cloud.

## 5. Ce que vous ne devez pas faire

N’utilisez pas les noms de maison ni le forfait cloud pour :
- enregistrer des personnes à leur insu ou dans des lieux où il est illégal d’enregistrer ;
- traquer, harceler, espionner ou contrôler qui que ce soit, y compris un partenaire ou un membre de votre famille ;
- stocker ou partager sans consentement des images à caractère sexuel d’une personne, ou toute image d’exploitation sexuelle d’un enfant ;
- enfreindre la loi ou les droits de qui que ce soit ;
- accéder à une maison, à un compte ou à une caméra qui ne vous appartient pas ;
- attaquer ou sonder mon serveur ou le service de noms de maison, les surcharger ou les utiliser pour amplifier des attaques ;
- contourner des limites, comme celles sur les nouveaux noms ou les connexions ;
- revendre le forfait cloud ou partager un abonnement entre plusieurs maisons.

Si vous le faites, je peux suspendre ou fermer votre compte (section 9) et signaler les contenus illicites si la loi l’exige.

## 6. Quand je stocke des enregistrements pour vous

Avec le forfait cloud, je conserve vos enregistrements en tant que sous-traitant (art. 28 du RGPD). Je m’engage à :
- suivre uniquement vos instructions, c’est-à-dire les réglages que vous choisissez ;
- garder vos enregistrements confidentiels. Je suis la seule personne à y avoir accès ;
- les protéger comme le décrit la section 14 de la Politique de confidentialité ;
- faire appel uniquement à mon hébergeur comme sous-traitant ultérieur et vous informer de tout changement 30 jours à l’avance, pour que vous puissiez vous y opposer ou résilier ;
- vous aider à répondre aux demandes des personnes que vous avez filmées ;
- vous informer de toute violation de données dans les meilleurs délais ;
- tout supprimer à la fin de votre abonnement, selon les délais indiqués à la section 3 ;
- vous donner les informations dont vous avez besoin pour vérifier tout cela.

## 7. Ni service d’alarme ni service d’urgence

Old Phone Home Cam enregistre ce qui bouge pour que vous puissiez le revoir. **Ce n’est ni un service de sécurité, ni un service d’alarme, ni un service de surveillance.** Personne ne regarde vos caméras et le service n’appelle personne. Pour l’instant, il n’envoie aucune alerte.

**Ne comptez pas sur lui pour protéger une personne, un animal de compagnie ou vos biens**, et ne l’utilisez pas à la place d’une personne qui veille sur un bébé ou sur quelqu’un qui a besoin de soins.

Il peut manquer des événements à cause de la batterie ou de la température d’un téléphone, d’Android qui arrête l’appli, d’une panne du Wi-Fi, d’Internet, de l’ordinateur de la maison ou de mon serveur, d’un disque plein, d’une vue obstruée ou d’un mouvement qu’il ne détecte pas.

En cas d’urgence, appelez le numéro d’urgence local.

## 8. Disponibilité

Je gère ce service seul. Je m’efforce de le maintenir en état de marche, mais **je ne garantis aucun niveau de disponibilité.** Mon serveur peut être indisponible pour des travaux de maintenance ou à cause de problèmes, parfois sans préavis. Si je fais fonctionner votre maison et que mon serveur tombe en panne, vos caméras peuvent ne pas enregistrer ou perdre des enregistrements.

Je peux modifier les fonctionnalités. Si un changement retire quelque chose d’important du forfait cloud, je vous écrirai 30 jours à l’avance et vous pourrez résilier. Si j’arrête définitivement le forfait cloud, je vous préviendrai **au moins 60 jours à l’avance** pour que vous puissiez télécharger vos enregistrements, et je rembourserai tout mois que vous avez payé et dont vous ne pouvez pas profiter.

Gardez votre propre copie de tout ce qui est important.

## 9. Fin du service pour votre compte

**Vous** pouvez arrêter à tout moment en résiliant dans le portail de facturation. Pour faire supprimer votre compte ou votre nom de maison plus tôt, écrivez à {{< param "contactEmail" >}}.

**Je** peux suspendre ou fermer votre compte si vous enfreignez la section 4 ou 5 ou la loi, si votre compte met en danger le service ou d’autres personnes, ou si une autorité l’exige. Quand je le peux, je vous préviendrai d’abord et je vous laisserai le temps de régler le problème. Je ne le ferai pas en cas de violation grave, comme une caméra dans une salle de bain ou une attaque contre le serveur. Si je ferme un compte payant sans motif valable au regard de ces conditions, je vous rembourserai le reste du mois payé. La section 3, « Quand votre abonnement prend fin », s’applique alors. Si je ferme un compte pour une violation grave, il ne passe pas en lecture seule : je le supprime ou je ne garde que ce que la loi m’oblige à conserver (par exemple, pour les autorités).

## 10. Garanties et responsabilité

Le service de noms de maison est fourni **tel quel**. Je fournis le forfait cloud avec une diligence et une compétence raisonnables. Au-delà, dans la mesure où la loi le permet, je ne garantis pas que le service fonctionnera sans interruption, enregistrera chaque événement ou répondra à vos besoins.

Dans la mesure où la loi le permet :
- je ne suis pas responsable des pertes indirectes ni de ce qu’une caméra n’a pas enregistré ;
- je ne suis pas responsable des vols, des intrusions, des incendies, des blessures ni de tout événement que les caméras n’ont pas enregistré ou empêché ;
- je ne suis pas responsable de ce que vous enregistrez ni de l’usage que vous en faites ;
- ma responsabilité totale envers vous sur une année est limitée à ce que vous m’avez payé dans les 12 mois qui précèdent la réclamation, ou à 50 $ US si vous utilisez seulement les services gratuits.

**Rien dans ces conditions ne limite une responsabilité que la loi ne me permet pas de limiter**, par exemple en cas de décès ou de blessure causés par ma négligence, ou de fraude. Rien ne limite non plus vos droits en tant que consommateur.

## 11. Réclamations liées à vos enregistrements

Si quelqu’un engage un recours contre moi parce que vous avez enfreint la section 4 ou 5, vous acceptez de couvrir les frais raisonnables que ce recours m’occasionne, dans la mesure où la loi le permet.

## 12. Modifications de ces conditions

J’indiquerai la nouvelle date en haut de la page et j’écrirai aux abonnés au cloud au moins **30 jours** avant toute modification importante. Si vous n’êtes pas d’accord, résiliez avant qu’elle ne s’applique. Toutes les versions précédentes sont publiques sur GitHub.

## 13. Droit applicable et litiges

Le droit du {{< param "country" >}} s’applique et ses tribunaux tranchent les litiges. Si vous êtes un consommateur, vous conservez la protection de la loi de votre lieu de résidence et vous pouvez saisir les tribunaux de ce lieu. En cas de désaccord, je vous prie de m’écrire d’abord : la plupart des problèmes peuvent se régler en discutant.

## 14. Contact

- **Questions sur le produit et problèmes techniques** : tickets GitHub, à l’adresse {{< param "repoUrl" >}}. **Les tickets sont publics.** N’y publiez pas de vidéos, d’images, de mots de passe ni de renseignements personnels.
- **Facturation, carte, reçus et résiliation** : portail de facturation, accessible par un lien sur chaque reçu.
- **Questions confidentielles uniquement** : {{< param "contactEmail" >}}. Utilisez cette adresse pour les demandes relatives à la confidentialité, les problèmes de compte ou de remboursement qui ne peuvent pas être traités en public, et les notifications juridiques. Cette adresse ne sert pas à l’assistance sur le produit.

## 15. Autres dispositions

- Si un tribunal déclare une partie de ces conditions invalide, le reste continue de s’appliquer.
- Vous ne pouvez pas transférer votre compte sans mon accord. Je peux transférer ces conditions à la personne qui reprend le service. Je vous préviendrai d’abord et vous pourrez résilier.
- Ces conditions et la Politique de confidentialité constituent l’intégralité de l’accord relatif à mes services.

---

## Annexe : modèle de formulaire de rétractation

Remplissez et envoyez ce formulaire uniquement si vous souhaitez vous rétracter du contrat (section 3).

> À : {{< param "operatorName" >}}, {{< param "contactEmail" >}}
>
> Je me rétracte de mon contrat pour le forfait cloud.
>
> Date d’inscription : \_\_\_\_\_\_ · Nom : \_\_\_\_\_\_ · Adresse courriel utilisée à l’inscription : \_\_\_\_\_\_ · Date : \_\_\_\_\_\_
