---
title: "Condiciones de uso"
description: "Condiciones de uso del servicio gratuito de nombres de casa, el plan opcional en la nube y el sitio web de Old Phone Home Cam."
---

Última actualización: {{< date "legalDate" >}}

Esta es una traducción y, si difiere de la versión en inglés, se aplica la versión en inglés.

**En resumen:**
- El software es gratuito y de código abierto bajo la licencia AGPL-3.0. Estas condiciones solo cubren mis servicios: los nombres de casa, el plan en la nube y el sitio web.
- El plan en la nube cuesta US$3 al mes o US$29 al año por casa, con el primer mes gratis. En Brasil cuesta R$ 15 o R$ 149 y en la zona euro, 3 € o 29 €. En los demás lugares, el precio en dólares estadounidenses se convierte a tu moneda, tal como aparece en la página de pago. Cancela cuando quieras en el portal de facturación.
- Tú decides hacia dónde apuntan tus cámaras. Cumple la ley y respeta a las personas que grabas.
- Este no es un servicio de alarma ni de emergencias. No dependas de él para la seguridad de nadie.

---

## 1. Quién soy y qué cubren estas condiciones

Una sola persona desarrolla y mantiene Old Phone Home Cam (oldphonehomecam.com): yo, {{< param "operatorName" >}}, en {{< param "country" >}}. «Tú» se refiere a la persona que usa mis servicios.

Estas condiciones cubren mis servicios:
- **nombres de casa:** la dirección segura y gratuita que mi servidor le da a cada casa;
- **ver desde fuera (gratuito):** vincular una computadora de casa a una cuenta gratuita para ver tus cámaras fuera de casa;
- **el plan en la nube:** el servicio de pago en mi servidor;
- **el sitio web** y la descarga de la app.

Los nombres de casa, ver desde fuera de forma gratuita, el sitio web y la descarga de la app son **los servicios gratuitos**.

**El código se rige por separado.** El software de la computadora de la casa, la app para Android, la página de la cámara y la app web son de código abierto bajo la **Licencia Pública General Affero de GNU, versión 3 (AGPL-3.0)**. Al código solo se le aplica la AGPL. Estas condiciones no añaden ninguna condición a la licencia. Como dice la AGPL, el código se ofrece sin garantía. Si lo ejecutas por tu cuenta, tus videos se quedan en tu computadora y mantenerlos a salvo depende de ti.

La [Política de privacidad](/privacy/) explica qué datos guardo y por qué.

Debes tener al menos 18 años para comprar el plan en la nube.

## 2. Nombres de casa (gratuitos)

Mi servidor responde a las consultas de nombres de `home.oldphonehomecam.com`, de modo que la página de cada casa obtiene un certificado válido y los navegadores la abren sin mostrar un aviso.
- El servicio es gratuito y se ofrece **tal cual**. Puedo cambiarlo o limitarlo. Si tengo previsto dejar de ofrecerlo, avisaré con 60 días de antelación en el sitio web y en GitHub cuando pueda. Sin el servicio, tu casa sigue funcionando, aunque el navegador muestra un aviso.
- Tu casa obtiene su certificado directamente de **Let's Encrypt**. Al hacerlo, acepta en tu nombre el Acuerdo de suscripción de Let's Encrypt como suscriptora de Let's Encrypt (<https://letsencrypt.org/repository/>). Si no lo aceptas, desactiva los nombres de casa.
- Let's Encrypt limita la cantidad de certificados que emite, así que una casa nueva puede tener que esperar.
- Los nombres solo apuntan a direcciones dentro de una red doméstica.

### Ver desde fuera (gratuito)

Puedes vincular **una** computadora de casa a una cuenta gratuita en `app.oldphonehomecam.com` (`./install.sh link`) para ver tus cámaras cuando estás fuera de casa.
- **Tus videos se quedan en tu computadora.** No se guarda nada en mi servidor; el video en vivo y las grabaciones solo pasan por mi servidor hacia tu navegador mientras los ves.
- **Límites:** una casa vinculada por cuenta gratuita, hasta **10 GB al mes** de tráfico de transmisión y un límite de tiempo por transmisión en vivo (30 minutos por defecto).
- El servicio es gratuito y se ofrece **tal cual**. Puedo cambiarlo o limitarlo. Si tengo previsto dejar de ofrecerlo, avisaré con 60 días de antelación en el sitio web y en GitHub cuando pueda. Sin él, tu casa sigue funcionando en tu red Wi-Fi doméstica.

## 3. El plan en la nube

### Qué incluye

Por **US$3 al mes o US$29 al año por casa, con los impuestos que deba cobrar incluidos** (R$ 15 o R$ 149 en Brasil, 3 € o 29 € en la zona euro y, en los demás lugares, el importe que muestra la página de pago al convertir el precio en dólares estadounidenses a tu moneda):
- hago funcionar tu casa por ti (tus cámaras envían datos directamente a mi servidor, sin computadora en casa) o guardo una copia de tu propia casa;
- puedes ver tus cámaras desde cualquier lugar;
- guardo todo lo que tu casa almacena conmigo (videos, fotos y registros) **hasta por 180 días, con un límite de 100 GB**. Los resúmenes del día se guardan 30 días. Las grabaciones más antiguas se borran automáticamente. Al alcanzar el límite se borran primero las más antiguas.
- si quieres más espacio: **US$2 al mes o US$19 al año por cada 100 GB adicionales** (R$ 10 o R$ 99 en Brasil, 2 € o 19 € en la zona euro), en la misma suscripción.

### Pagos

- Pagas con tarjeta a través de **Stripe**. Nunca veo el número de tu tarjeta.
- **El primer mes es gratis, una sola vez.** Empieza cuando te suscribes. La oferta no se repite para un correo, una tarjeta o una casa que ya tuvieron el primer mes gratis. Si puedo saberlo antes de que pagues (por tu correo), la página de pago te pide el primer pago desde el inicio. Si solo puedo saberlo después de que te suscribas (por tu tarjeta o por la casa que vinculas), tu mes gratis termina en ese momento, Stripe cobra el primer pago y te aviso por correo.
- Stripe te pide la tarjeta al suscribirte. **Salvo que canceles, Stripe te cobra US$3 (o el precio local indicado arriba) cuando termine el mes gratis y luego cada mes el mismo día (o US$29 y luego cada año), hasta que canceles.**
- La página de pago y el correo de confirmación de Stripe muestran el precio, la fecha del primer cobro y cómo cancelar. Te escribo unos 7 días antes de que termine tu mes gratis.
- Si pagas en dólares estadounidenses, tu banco puede cobrar sus propias comisiones. Si la página de pago muestra tu moneda, el precio ya incluye la conversión.
- Una suscripción cubre una casa.

### Tu cuenta

- En cuanto te suscribes, te envío por correo tus datos para iniciar sesión en **app.oldphonehomecam.com**: tu correo y una contraseña temporal. La primera vez que inicias sesión, eliges tu propia contraseña y la temporal deja de funcionar.
- Inicias sesión con tu correo y tu contraseña. Puedes activar el inicio de sesión en dos pasos.
- Para guardar una copia de tu propia casa, la página de tu cuenta te da un código de un solo uso. La computadora de la casa se vincula con ese código (`./install.sh link <code>`).
- No compartas tu contraseña. Lo que ocurra con tus datos de inicio de sesión es tu responsabilidad, salvo que sea culpa mía.

### Cancelación

- Cancela **cuando quieras** en el **portal de facturación** (lo gestiona Stripe y todos los recibos incluyen un enlace).
- Tu plan sigue activo hasta el final del mes que hayas pagado.
- Si cancelas durante el mes gratis, no pagas nada.

**Desistimiento.** Si eres consumidor en la UE o el Reino Unido, puedes desistir del contrato dentro de los 14 días siguientes a la suscripción, y en Brasil dentro de los 7 días siguientes, sin dar ningún motivo. El primer mes es gratis, así que cancelar en el portal de facturación o escribirme por correo dentro de ese plazo no cuesta nada. Puedes usar el modelo de formulario de desistimiento que figura al final de estas condiciones o simplemente escribir a {{< param "contactEmail" >}}.

### Reembolsos

No reembolso parte de un mes después de que canceles. Si el servicio no te funcionó durante un mes que pagaste, escríbeme dentro de 30 días y te reembolso ese mes. Nada de lo anterior te quita los derechos que te da la legislación de protección al consumidor del lugar donde vives.

### Cambios de precio

Te aviso por correo al menos **30 días** antes de que se te aplique un nuevo precio. Se aplica en tu siguiente pago después de esos 30 días. Si no estás de acuerdo, cancela antes de ese pago.

### Cuando termina tu suscripción

Tu suscripción termina al final del mes pagado después de que canceles, o cuando Stripe deja de reintentar un pago fallido. A partir de ahí:
1. Tu cuenta en la nube queda **en modo de solo lectura durante 30 días**. Puedes iniciar sesión, ver y descargar grabaciones. **No se guarda nada nuevo en la nube. Si yo hago funcionar tu casa, tus cámaras dejan de grabar** (consulta la sección 7). Mientras tu cuenta está en modo de solo lectura, no se borra nada por antigüedad. Conservas lo que había cuando terminó tu suscripción.
2. Después de esos 30 días, tu cuenta y **todas sus grabaciones se borran definitivamente.**
3. **La carpeta de tu casa en tu propia computadora no se toca nunca.**

Si vuelves a pagar dentro de esos 30 días, todo vuelve a quedar como estaba.

## 4. Tus grabaciones y las personas que aparecen en ellas

**Tú decides hacia dónde apuntan tus cámaras y eres responsable de lo que graban.** La grabación de personas está regulada en casi todas partes y las reglas varían según el país y el estado. Es lo que exige la ley, uses el software como lo uses. En el plan en la nube también es un requisito de estas condiciones.
- **Avisa a las personas.** Diles a quienes viven contigo y a tus invitados que hay cámaras. Pon un cartel donde lo exija la ley. Cuando la ley exija consentimiento, consíguelo.
- **Quienes trabajan en tu casa,** por ejemplo, cuidando niños, limpiando o atendiendo a personas que necesitan cuidados, suelen tener protección adicional. Puede que tengas que avisarles por escrito.
- **Nunca en lugares privados:** baños, vestuarios, dormitorios de invitados o trabajadores, ni ningún lugar donde las personas esperen tener privacidad.
- **Los vecinos y la calle.** Apunta las cámaras hacia tu propia casa. No grabes casas vecinas ni espacios públicos más allá de lo que permite la ley local. En la UE, si una cámara graba un espacio público, puedes tener obligaciones según el RGPD.
- **Niños.** Las cámaras pueden grabar a niños. Tú eres responsable de esas grabaciones.
- **Solicitudes.** Si alguien a quien grabaste pide ver o borrar las grabaciones en las que aparece, tú le respondes. Te ayudo si están en el plan en la nube.

**Las grabaciones son tuyas.** Me permites guardarlas, copiarlas, enviarlas y borrarlas solo para prestarte el servicio del plan en la nube.

## 5. Lo que no debes hacer

No uses los nombres de casa ni el plan en la nube para:
- grabar a personas en secreto o donde sea ilegal grabar;
- acechar, acosar, espiar o controlar a nadie, incluida tu pareja o un familiar;
- guardar o compartir imágenes sexuales de alguien sin su consentimiento, o cualquier imagen que explote sexualmente a un menor;
- infringir la ley o vulnerar los derechos de alguien;
- acceder a una casa, cuenta o cámara que no sea tuya;
- atacar, sobrecargar o sondear mi servidor o el servicio de nombres, ni usarlos para amplificar ataques;
- eludir límites, como los de nombres nuevos o de inicios de sesión;
- revender el plan en la nube o compartir una suscripción entre varias casas.

Si lo haces, puedo suspender o cerrar tu cuenta (sección 9) y denunciar el contenido ilegal cuando lo exija la ley.

## 6. Cuando guardo grabaciones para ti

En el plan en la nube, guardo grabaciones para ti como encargado del tratamiento (art. 28 del RGPD). Me comprometo a:
- actuar solo según tus instrucciones: los ajustes que elijas;
- mantener la confidencialidad de las grabaciones. Soy la única persona que tiene acceso;
- protegerlas como indica la sección 14 de la Política de privacidad;
- recurrir solo a mi proveedor de alojamiento como subencargado del tratamiento y avisarte de cualquier cambio con 30 días de antelación, para que puedas oponerte o cancelar;
- ayudarte a responder a las solicitudes de las personas que grabaste;
- avisarte de una brecha de seguridad sin dilación indebida;
- borrarlo todo cuando termine tu suscripción, en los plazos de la sección 3;
- darte la información que necesitas para comprobar todo lo anterior.

## 7. No es un servicio de alarma ni de emergencias

Old Phone Home Cam graba lo que se mueve para que puedas verlo después. **No es un servicio de seguridad, alarma ni vigilancia.** Nadie vigila tus cámaras y el servicio no llama a nadie. Por ahora no envía alertas.

**No dependas de él para proteger a una persona, una mascota o tus bienes,** ni lo uses en lugar de alguien que vigile a un bebé o a una persona que necesite cuidados.

Puede que algo quede sin grabar por la batería o la temperatura de un celular, porque Android detenga la app, por una caída del Wi-Fi o de internet, porque deje de funcionar la computadora de la casa o mi servidor, porque se llene el disco, se tape la vista de la cámara o haya movimiento que no detecte.

En una emergencia, llama al número de emergencias de tu localidad.

## 8. Disponibilidad

Me encargo de esto yo solo. Intento que siga funcionando, pero **no garantizo ningún nivel de disponibilidad.** Mi servidor puede estar fuera de servicio por mantenimiento o problemas, a veces sin aviso. Si hago funcionar tu casa y mi servidor está fuera de servicio, puede que tus cámaras no graben o que pierdan grabaciones.

Puedo cambiar funciones. Si un cambio elimina algo importante del plan en la nube, te aviso por correo con 30 días de antelación y puedes cancelar. Si dejo de ofrecer el plan en la nube de forma definitiva, te aviso con **al menos 60 días de antelación** para que puedas descargar tus grabaciones, y te reembolso cualquier mes que hayas pagado y no puedas usar.

Guarda tu propia copia de todo lo que sea importante.

## 9. Cómo termina el servicio

**Tú** puedes dejar de usar el servicio en cualquier momento: cancela en el portal de facturación. Si quieres que borre antes tu cuenta o tu nombre de casa, escribe a {{< param "contactEmail" >}}.

**Yo** puedo suspender o cerrar tu cuenta si incumples la sección 4 o 5 o infringes la ley, si tu cuenta pone en riesgo el servicio o a otras personas, o si una autoridad lo exige. Cuando pueda, te aviso primero y te doy tiempo para corregirlo. No lo hago ante un incumplimiento grave, como una cámara en un baño o un ataque al servidor. Si cierro una cuenta de pago sin un motivo válido según estas condiciones, te reembolso lo que queda del mes pagado. Luego se aplica el apartado «Cuando termina tu suscripción» de la sección 3. Si cierro una cuenta por un incumplimiento grave, no queda en modo de solo lectura: la borro o guardo solo lo que la ley me obliga a conservar (por ejemplo, para las autoridades).

## 10. Garantías y responsabilidad

Los nombres de casa se ofrecen **tal cual**. Presto el servicio del plan en la nube con diligencia y pericia razonables. Aparte de eso, en la medida en que lo permite la ley, no prometo que funcione sin interrupciones, que grabe todo lo que ocurra ni que sirva para el uso que le quieres dar.

En la medida en que lo permite la ley:
- no respondo por pérdidas indirectas ni por algo que una cámara no haya grabado;
- no respondo por robos, entradas por la fuerza, incendios, lesiones ni por ningún hecho que las cámaras no hayan grabado o evitado;
- no respondo por lo que grabes ni por cómo lo uses;
- mi responsabilidad total frente a ti en un año se limita a lo que me hayas pagado en los 12 meses anteriores a la reclamación, o a US$50 si solo usas los servicios gratuitos.

**Nada de lo dispuesto en estas condiciones limita la responsabilidad que la ley no me permite limitar,** como la derivada de una muerte o lesión causada por mi negligencia o de un fraude, ni tus derechos como consumidor.

## 11. Reclamaciones por tus grabaciones

Si alguien presenta una reclamación legal contra mí porque incumpliste la sección 4 o 5, aceptas cubrir los costos razonables que eso me ocasione, en la medida en que lo permita la ley.

## 12. Cambios en estas condiciones

Pongo la fecha nueva arriba y aviso por correo a los clientes del plan en la nube con al menos **30 días** de antelación si el cambio es importante. Si no estás de acuerdo, cancela antes de que se aplique. Todas las versiones anteriores son públicas en GitHub.

## 13. Ley y resolución de disputas

Se aplica la ley de {{< param "country" >}} y sus tribunales resuelven las disputas. Si eres consumidor, conservas la protección de la ley del lugar donde vives y puedes acudir a tus tribunales locales. Si tenemos un desacuerdo, escríbeme primero, por favor. La mayoría de los problemas se pueden resolver hablando.

## 14. Contacto

- **Preguntas y errores del producto:** abre una incidencia en GitHub, en {{< param "repoUrl" >}}. **Las incidencias son públicas.** No publiques videos, fotos, contraseñas ni datos personales allí.
- **Facturación, tarjeta, recibos y cancelación:** usa el portal de facturación, cuyo enlace aparece en cada recibo.
- **Solo para asuntos privados:** {{< param "contactEmail" >}}. Usa este correo para solicitudes de privacidad, problemas de cuenta o de reembolsos que no puedan tratarse en público, y avisos legales. No es para soporte del producto.

## 15. Otras disposiciones

- Si un tribunal declara que una parte de estas condiciones no es válida, el resto sigue vigente.
- No puedes transferir tu cuenta sin mi autorización. Puedo ceder estas condiciones a quien se haga cargo del servicio. Te aviso primero y puedes cancelar.
- Estas condiciones y la Política de privacidad constituyen el acuerdo completo sobre mis servicios.

---

## Anexo: modelo de formulario de desistimiento

Completa y envía este formulario solo si quieres desistir del contrato (sección 3).

> Para: {{< param "operatorName" >}}, {{< param "contactEmail" >}}
>
> Desisto de mi contrato del plan en la nube.
>
> Fecha de suscripción: \_\_\_\_\_\_ · Nombre: \_\_\_\_\_\_ · Correo que usaste al suscribirte: \_\_\_\_\_\_ · Fecha: \_\_\_\_\_\_
