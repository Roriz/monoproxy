---
title: "Política de privacidad"
description: "Cómo trata Old Phone Home Cam los datos de los nombres de casa gratuitos, el plan opcional en la nube, el sitio web y las apps."
---

Última actualización: {{< date "privacyDate" >}}

Esta es una traducción y, si difiere de la versión en inglés, se aplica la versión en inglés.

**En resumen:**
- Con los servicios gratuitos, tus videos se quedan en tu propia computadora. Mi servidor solo le da a tu casa una dirección segura y gratuita. Para eso guarda un ID aleatorio y el hash de un secreto. Nunca guarda tus videos.
- Con el plan en la nube, guardo los videos y las fotos de tu casa para ti, hasta por 180 días, dentro del límite de almacenamiento de tu plan. Son tuyos. No los veo, no los vendo, no muestro anuncios ni los uso para entrenar IA.
- Stripe gestiona los pagos. Nunca veo el número de tu tarjeta.
- Para ver, corregir o borrar tus datos, escribe a {{< param "contactEmail" >}}.

---

## 1. Quién soy

Una sola persona desarrolla y mantiene Old Phone Home Cam (oldphonehomecam.com): yo, {{< param "operatorName" >}}, en {{< param "country" >}}. Para cualquier asunto privado, escríbeme a **{{< param "contactEmail" >}}**.

Esta política cubre mis servicios gratuitos (los nombres de casa, ver desde fuera de forma gratuita, el sitio web y la descarga de la app), el plan en la nube y, en lo que respecta a los datos que me envían, la app para Android y la página de la cámara. No cubre el software cuando funciona en tu propia computadora. Nunca veo lo que guarda allí.

## 2. Tus datos y tus grabaciones

| Datos | Quién decide cómo se usan | Mi función |
|---|---|---|
| Tu cuenta, pagos, nombres de casa y registros del servidor | Yo | Responsable del tratamiento |
| Videos y fotos que se guardan con el plan en la nube | Tú | Encargado del tratamiento: los guardo, preparo tus resúmenes del día y te los muestro. Nada más |
| Videos y fotos en tu propia computadora | Tú | Ninguna: nunca los recibo |

Para las grabaciones en la nube, cumplo las obligaciones del encargado del tratamiento de la sección 6 de las [Condiciones de uso](/terms/).

## 3. Casas gratuitas: nombres de casa

El software gratuito guarda tus videos en tu computadora. Lo único que hace mi servidor para una casa gratuita es darle un **nombre de casa**: una dirección segura para que los navegadores abran su página sin mostrar un aviso.

El instalador activa los nombres de casa. Puedes desactivarlos dejando `NAMES_SERVER=` (vacío) en el archivo de configuración de tu casa. Tu casa sigue funcionando igual, pero los navegadores muestran un aviso en su página y a mí no me llega nada.

Con los nombres de casa activos, tu casa le pide una sola vez a mi servidor un ID aleatorio. El nombre de su página incluye entonces su dirección en tu red Wi-Fi, por ejemplo, `192-168-1-5.<id>.home.oldphonehomecam.com`. Ese tipo de dirección solo funciona dentro de una casa, y muchas casas usan la misma. Cada 60 días, tu casa renueva su certificado con Let's Encrypt. Para demostrar que es dueña del nombre, le da a mi servidor un código corto para que lo muestre.

Lo que recibe mi servidor:

| Qué | Para qué | Por cuánto tiempo |
|---|---|---|
| El ID aleatorio de tu casa | Para responder a las consultas sobre el nombre de tu casa | Se borra 12 meses después de la última renovación de su certificado, o antes si lo pides |
| Un hash unidireccional del secreto de tu casa | Para que solo tu casa pueda configurar sus códigos | Lo mismo que el ID |
| El código corto de cada verificación del certificado | Let's Encrypt lo lee | Solo en memoria. Se borra después de la verificación. Nunca se escribe en el disco |
| La dirección pública de internet que solicita un ID nuevo, y cuántos ID ha solicitado | Para limitar los ID nuevos a 10 al día por dirección | Solo en memoria. Nunca se escribe en el disco y se pierde al reiniciar el servidor |
| Para cada consulta de nombre, la red de origen (la primera parte de la dirección) | Para limitar las avalanchas de consultas | Solo en memoria. Nunca se escribe en el disco y se pierde al reiniciar el servidor |

**Consultas de nombres.** Cuando un navegador abre la página de tu casa, mi servidor recibe una consulta por su nombre. La consulta incluye el ID de tu casa y su dirección en tu red Wi-Fi. Mi servidor responde y **no guarda ningún registro de la consulta.** La consulta suele pasar por el servicio DNS de tu proveedor de internet o de tu router, que también la ve.

**Registros públicos de certificados.** Todos los certificados web figuran en registros públicos. El certificado de tu casa es para `*.<id>.home.oldphonehomecam.com`. Muestra el ID aleatorio, pero ninguna dirección ni ningún dato sobre ti.

**Let's Encrypt.** Tu casa se comunica directamente con Let's Encrypt, sin pasar por mí, y no le envía ninguna dirección de correo. Let's Encrypt ve la dirección pública de internet de tu casa. Se aplica su propia política de privacidad: <https://letsencrypt.org/privacy/>.

### Ver desde fuera (gratuito)

Si vinculas una computadora de casa a una cuenta gratuita (`./install.sh link`), mi servidor guarda tu correo electrónico, tus datos de inicio de sesión, tu consumo mensual de tráfico y el nombre, ID, zona horaria, hash de la clave de vínculo, lista de cámaras y estado de tu casa (los mismos datos de cuenta y casa descritos en la sección 4). **No se guardan videos ni fotos en mi servidor:** el video en vivo y las grabaciones guardadas en tu computadora solo pasan por mi servidor hacia tu navegador mientras los ves.

## 4. El plan en la nube

Con el plan en la nube, guardo una copia de tu casa o la hago funcionar por ti (tus cámaras envían datos directamente a mi servidor). En ambos casos, mi servidor guarda lo siguiente.

**Tus grabaciones** (tú decides y yo las guardo para ti):
- **videos:** se graban mientras algo se mueve. No tienen sonido porque las apps no graban audio;
- **fotos:** una por minuto mientras no se mueve nada y una por cada video;
- **registros de video:** cuándo empezó y terminó cada video y qué cámara lo grabó;
- **resúmenes del día:** una imagen de los momentos del día y un video de hasta 45 segundos. El correo diario de resumen incluye esa imagen, pero nunca el video. Puedes desactivar el correo en Ajustes o con el enlace que viene en el mensaje. Si borras un video, su imagen seguirá en los correos que ya se hayan enviado.

Si guardas una copia de tu propia casa, tu casa envía las fotos, los registros y los resúmenes a mi servidor aunque guardes los videos solo en casa. Así puedes consultar tu historial desde cualquier lugar. Los videos completos solo llegan a mi servidor si eliges «Servidor» como uno de los lugares donde guardarlos. La transmisión en vivo y los videos que guardas en casa pasan por mi servidor para llegar a ti y no se almacenan.

**Tu voz,** cuando hablas por una cámara: lo que dices, hasta 30 segundos cada vez, pasa por mi servidor hasta la cámara, que lo reproduce. Ni el servidor ni la cámara lo guardan. Si usas tu propia computadora en casa, a mí no me llega nada.

**Tu cuenta y tu casa** (yo decido):

| Qué | Para qué |
|---|---|
| Tu correo electrónico, que recibo de Stripe | Para que inicies sesión y para escribirte sobre tu cuenta |
| Datos de inicio de sesión: el hash unidireccional de tu contraseña (no puedo leerla), tu secreto para el inicio de sesión en dos pasos si lo activas, y tus sesiones | Para que inicies sesión. La computadora de la casa recibe también el hash de la contraseña, para que puedas usarla en casa si se corta internet |
| Si tu correo, tarjeta o casa ya tuvieron el primer mes gratis: un hash unidireccional del correo, la huella digital que Stripe genera para la tarjeta (no su número) y el ID de la casa | Para ofrecer el primer mes gratis una sola vez |
| El nombre de tu casa, su zona horaria y un hash de su clave de vinculación | Para mostrarte tu casa y permitir que solo la computadora de la casa se vincule a ella |
| Tus cámaras: sus ID, nombres, ajustes, cuándo se detectó cada una por última vez y si la aprobaste | Para mostrarlas en la lista y gestionarlas |
| El estado de tu casa: espacio en disco, sus direcciones en tu red Wi-Fi, y la batería y la temperatura de cada cámara | Para mostrarte el apartado Estado y ayudar a un celular que está fuera a encontrar su casa |
| Tus opciones de almacenamiento, las aprobaciones pendientes para tu casa y los videos que borraste | Para aplicar esos cambios, también en casa |
| Intentos fallidos de inicio de sesión por dirección de internet, solo en memoria | Para frenar los intentos de adivinar contraseñas |

**Registros del servidor.** Cuando la computadora de la casa se vincula a mi servidor, el registro guarda el ID de tu casa, su nombre y la dirección pública de internet desde la que se vinculó. También se registran los errores. El servidor web que está delante no guarda registros de acceso.

## 5. Pagos

Stripe cobra en su propia página. Nunca veo ni guardo el número de tu tarjeta. Stripe me comunica tu nombre, tu correo, tu país, tu plan y si pagaste y cuándo. Puede mostrarme la marca y los últimos 4 dígitos de tu tarjeta, y una huella digital que indica si ya se usó esa misma tarjeta, sin mostrar su número. Uso estos datos para gestionar tu cuenta y conservar los registros fiscales que exige la ley. Stripe también usa los datos para sus propios fines, como los controles antifraude, según <https://stripe.com/privacy>.

## 6. El sitio web, la app y el soporte

**El sitio web** no instala cookies ni usa anuncios o rastreadores. El servidor web no guarda registros de acceso. Cuenta las visitas con Umami, que funciona en mi propio servidor, así que ninguna empresa de análisis las recibe. De cada página registra la dirección y el título, la página de la que vienes, tu navegador, sistema, tipo de dispositivo, tamaño de pantalla e idioma, y el país, la región y la ciudad deducidos de tu dirección de internet. Tu dirección no se guarda: se mezcla con tu navegador en un código de visitante que cambia cada mes. Si tu navegador envía Global Privacy Control o Do Not Track, no se cuenta nada.

**La app web del plan en la nube** instala una cookie, `__Host-hc_session`, para mantener tu sesión abierta durante 30 días. Para abrirse más rápido, también deja en el almacenamiento del navegador de tu dispositivo lo último que viste: el correo y el plan de tu cuenta, los nombres y ajustes de tus casas y cámaras, y las listas de videos y resúmenes. No guarda fotos ni videos. Al cerrar sesión se borran esos datos, y al abrir la app se borra lo que tenga más de 7 días. Cuando se usa en un navegador en `app.oldphonehomecam.com`, también cuenta las visitas a las pantallas con el mismo Umami en mi servidor (solo la ruta de la pantalla — nunca parámetros, códigos, enlaces ni los nombres de tus casas o cámaras; nunca en tu computadora de casa ni en la app para Android; desactivado con Global Privacy Control o Do Not Track).

**La página de la cámara** guarda la clave de la cámara y los videos que todavía no se han enviado en el almacenamiento del navegador de tu dispositivo.

**La app para Android** no usa herramientas de análisis, anuncios ni informes de fallos. No pide acceso al micrófono ni a tu ubicación. Envía los videos a la computadora de la casa, o a mi servidor si yo hago funcionar tu casa. Solo se comunica con mi servidor cuando eliges «Tengo una cuenta en la nube»: para iniciar sesión, ver las cámaras, gestionar tu cuenta o agregar una cámara.

**El soporte en GitHub es público.** Cualquiera puede leer lo que escribes en una incidencia de GitHub, y se aplica la política de privacidad de GitHub. Nunca publiques videos, fotos, contraseñas ni datos personales allí. Si lo hiciste por error, pídeme que retire lo que publicaste y lo haré. Para cualquier asunto privado, usa {{< param "contactEmail" >}}.

## 7. Lo que no hago

- No vendo ni comparto tus datos con fines publicitarios, y no muestro anuncios.
- No uso tus videos ni tus fotos para entrenar IA.
- No miro tus grabaciones. Se guardan en un servidor que administro yo, así que *puedo* verlas. Solo las abro si me lo pides (por ejemplo, para resolver un problema), si la ley lo exige o para poner fin a un incumplimiento claro de las Condiciones que se me haya comunicado. Solo miro lo necesario y te aviso, salvo que la ley lo prohíba.
- No tomo decisiones automatizadas sobre ti que tengan efectos jurídicos o de importancia similar para ti.

## 8. Por qué uso tus datos

| Uso | Base jurídica (art. 6 del RGPD, art. 7 de la LGPD) |
|---|---|
| Nombres de casa, el plan en la nube y almacenamiento de tus grabaciones | Contrato |
| Pagos y registros fiscales | Contrato y obligación legal |
| Límites, registros y medidas contra abusos | Interés legítimo en que el servicio funcione y sea seguro |
| Contar las visitas al sitio web y a la app web en la nube | Interés legítimo en saber cuántas personas visitan y qué pantallas usan. Para oponerte, activa Global Privacy Control o Do Not Track |
| Ofrecer el primer mes gratis una sola vez | Interés legítimo en evitar abusos de la oferta |
| Responderte | Interés legítimo o contrato |

No tienes que darme nada. Sin correo electrónico ni pago, no puedo gestionar una cuenta en la nube. Sin un nombre de casa, tu casa sigue funcionando, aunque el navegador muestra un aviso.

## 9. Quién más trata datos

| Quién | Para qué |
|---|---|
| Mi proveedor de alojamiento en la nube (UE) | El servidor: todo lo indicado en las secciones 3 y 4, y el conteo de visitas |
| Stripe (Estados Unidos) | Pagos |
| GitHub (Estados Unidos) | Código y soporte público |
| {{< param "emailProvider" >}} | Enviar correos de la cuenta: tus datos de inicio de sesión, avisos sobre tu cuenta y el resumen diario con su imagen |
| {{< param "mailboxProvider" >}} | Mi buzón: los correos que envías a {{< param "contactEmail" >}} |

Solo comparto datos con terceros si la ley lo exige, por ejemplo, por una orden judicial válida. Si la ley lo permite, te aviso primero. Tu casa se comunica directamente con Let's Encrypt, sin pasar por mí.

Si cedo el servicio, tus datos pasan al nuevo dueño conforme a esta política. Te aviso primero y puedes borrar tu cuenta antes de que se transfiera.

Los datos que salen de la UE, el Reino Unido o Brasil están cubiertos por las garantías que permite la ley: una decisión de adecuación, el Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo.

## 10. Cuánto tiempo guardo los datos

| Qué | Por cuánto tiempo |
|---|---|
| Nombre de casa gratuito | 12 meses desde la última renovación, o hasta que pidas que lo borre |
| Todo lo que guarda una casa en la nube: videos, fotos, registros y resúmenes | Hasta 180 días, dentro del límite de almacenamiento de tu plan. Los resúmenes del día se guardan 30 días. Las grabaciones más antiguas se borran automáticamente. Al alcanzar el límite se borran primero las más antiguas |
| Registros de videos borrados | 7 días |
| Sesiones | 30 días, o hasta que cierres sesión |
| La contraseña temporal de tu correo de bienvenida | Hasta que elijas tu propia contraseña, o 7 días |
| Registros de quién tuvo el primer mes gratis | 3 años desde ese mes gratis, aunque se borre la cuenta |
| Tu cuenta en la nube después de que termina tu suscripción | Queda en modo de solo lectura durante 30 días y luego se borra definitivamente. Mientras está en modo de solo lectura, no se borra nada por antigüedad |
| Registros del servidor | 14 días |
| Conteo de visitas al sitio web y a la app web en la nube | Mientras el sitio exista. Pasado el mes en que se hicieron, nadie, ni siquiera yo, puede vincularlas a un visitante |
| Copias de seguridad | {{< param "backupRule" >}} |
| Registros de pagos y fiscales | {{< param "taxYears" >}} años, como exige la legislación fiscal |
| Correos que intercambiamos | 2 años desde el último |

Puedes borrar videos por tu cuenta en cualquier momento. La orden de borrado llega a la nube, a tu casa y a tus cámaras.

## 11. Tus derechos

Todas las personas tienen los mismos derechos, vivan donde vivan. Puedes pedirme que:
- te muestre los datos que tengo sobre ti y te dé una copia que puedas llevarte a otro lugar;
- los corrija;
- los borre;
- deje de usarlos para un fin, limite ese uso o atienda tu oposición a ese uso;
- te diga con quién los comparto.

Escribe a **{{< param "contactEmail" >}}**. Si tienes una casa gratuita, indica su ID (en `name.json`, en la carpeta de tu casa). Puede que te pida que me muestres el secreto que aparece junto al ID para saber que la solicitud es tuya. Si tienes una cuenta en la nube, escribe desde el correo de tu cuenta. Te respondo en un plazo de 15 días y, si no puedo hacer algo, te digo por qué. Ejercer estos derechos nunca te cuesta nada.

A efectos de la LGPD de Brasil, también soy la persona a cargo de la protección de datos (encarregado), en {{< param "contactEmail" >}}.

También puedes presentar una reclamación ante tu autoridad de protección de datos, como la de tu país en la UE o la ANPD en Brasil.

## 12. Si te grabó la cámara de otra persona

El dueño de la cámara controla esas grabaciones. Yo no las controlo. Si están en su propia computadora, no puedo acceder a ellas. Si están en el plan en la nube, consulta primero al dueño. Si no puedes, escribe a {{< param "contactEmail" >}} e indica la casa o la dirección y aproximadamente cuándo te grabaron. Le paso tu solicitud al dueño. Borro las grabaciones por instrucciones del dueño, o por mi cuenta si la ley lo exige o la grabación incumple claramente las Condiciones (por ejemplo, una cámara en un baño). No te envío grabaciones de otras personas.

## 13. Menores

Debes tener al menos 18 años para tener una cuenta en la nube, y la app para Android es para personas de 13 años o más. El servicio no está pensado para niños pequeños. Si un menor tiene una cuenta, escríbeme y la borro. Las cámaras de una casa pueden grabar a niños. El dueño de la cámara es responsable de esas grabaciones.

## 14. Seguridad

- El tráfico por internet y el tráfico hacia y desde mi servidor se cifran (HTTPS).
- En el Wi-Fi de tu casa, la app para Android envía los videos a la computadora de la casa sin cifrarlos. Las cámaras que funcionan en el navegador usan HTTPS. En cada conexión, la cámara demuestra que tiene su clave.
- Las contraseñas, las claves de sesión, las claves de vinculación y los secretos de los nombres de casa se guardan solo como hashes unidireccionales. La contraseña temporal de tu correo de bienvenida solo funciona una vez, hasta que elijas la tuya.
- Puedes iniciar sesión en dos pasos. Si se introducen contraseñas incorrectas repetidamente, se ralentizan los intentos y luego se bloquean.
- Solo yo puedo iniciar sesión en el servidor.
- En el Wi-Fi de tu casa, cualquiera que esté conectado puede ver tus cámaras sin iniciar sesión.

Si una brecha de seguridad pone en riesgo tus datos, te aviso a ti y a las autoridades según lo que exija la ley.

## 15. Cambios

Cuando cambio esta política, actualizo la fecha de arriba. Si hago cambios importantes, aviso por correo a los clientes del plan en la nube con al menos 30 días de antelación. Todas las versiones anteriores son públicas en GitHub.
