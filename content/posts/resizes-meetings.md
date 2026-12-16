---
title: "De los agentes a la app, sin perder el trabajo"
summary: "Grok Bot y Cursor se van de mi flujo y quería conservar el proceso de después de cada reunión. Así construí Resizes Meetings con nuestra propia inferencia."
date: '2026-12-15'
category: trabajo
draft: false
---

![Ilustración de una mano que tira a una papelera de dos pequeños robots etiquetados Grok Bot y Cursor, junto a un portátil que muestra la app Resizes Meetings con notas, tareas, una pull request y los iconos de Discord y GitHub, con el texto «De los agentes a la app, sin perder el trabajo».](/assets/uploads/resizes-meetings.webp#portada)

La semana pasada compartí mi flujo de trabajo ideal: llegar a las reuniones con contexto y conseguir que los acuerdos acabaran documentados y convertidos en tareas.

Por un cambio de circunstancias, voy a dejar de usar Grok Bot y mi suscripción de Cursor. Me había acostumbrado a trabajar así y quería conservar el proceso.

Por eso he construido una app para mantener la parte que viene después de cada reunión.

## Un sistema que funcionaba, pero con dependencias

El sistema anterior funcionaba bien, pero tenía dependencias.

Partía de los resúmenes de Fathom, así que necesitaba tener acceso y que el propietario de la reunión permitiera compartirlos. Después, un agente revisaba el correo de forma programada para encontrar el resumen y continuar. La reunión podía haber terminado, pero el siguiente paso dependía de cuándo volviera a ejecutarse.

Las automatizaciones en la nube dependían además del token del bot. Y todo era mi configuración personal: dentro de Resizes solo la aprovechaba yo.

En Resizes ya usamos nuestra propia inferencia y yo tenía curiosidad por volver a resolver el problema. Con esas dos cosas empecé Resizes Meetings.

## Construido por partes

Lo fui construyendo por partes. Primero probé el modelo de transcripción. Después trabajé en los resúmenes y afiné el prompt hasta conseguir unas notas que encajaran con nuestra forma de trabajar.

Para mí no bastaba con un texto bien redactado. Las notas tenían que distinguir lo comentado de lo acordado y separar los próximos pasos de las tareas concretas. También quería evitar que el modelo completara responsables o fechas que nadie había mencionado. Y cada nota permite volver al fragmento de la transcripción que la respalda.

Con esa base conecté el resto. El resumen llega al canal de Discord que corresponde. La documentación de la reunión se propone en GitHub mediante una pull request a nuestra base de conocimiento y wiki. Y los acuerdos se convierten en tareas en los repositorios y proyectos de cada cliente.

Una tarea rara vez se entiende solo con lo que se dijo en una reunión. Por eso, al prepararla, la app consulta también el repositorio y el proyecto. Así tiene en cuenta el trabajo existente al definir la descripción, el alcance y los criterios de aceptación.

La documentación llega en una PR que podemos corregir antes de incorporarla.

Ahora puedo grabar, transcribir y generar las notas desde la propia app, sin esperar a que un agente encuentre un correo. El flujo está disponible para todo el equipo.

## Adaptarse es una aptitud

Todo evoluciona muy rápido y, hoy más que nunca, las cosas cambian de una semana para otra. Adaptarse a ello es una aptitud que tenemos que fortalecer cada día más.

En mi caso, haber trabajado antes en el proceso me ayudó mucho a construir la app. Sabía qué información necesitaba conservar, dónde debía quedar y qué requería revisión. Ese trabajo sigue sirviendo aunque cambien las herramientas.

¿Qué cambio os ha obligado a adaptaros últimamente?

\#InteligenciaArtificial #Productividad #GestiónDeProyectos #DesarrolloDeSoftware

Si quieres contármelo, [escríbeme](mailto:pablosuarezpena4it@outlook.com) o búscame en [LinkedIn](https://www.linkedin.com/in/pablospena/).