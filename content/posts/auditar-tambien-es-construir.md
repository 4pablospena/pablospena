---
title: "Auditar también es parte de construir"
summary: "Revisamos de arriba abajo una aplicación que creíamos bien organizada y encontramos bastante que mejorar. Lo que me llevo sobre construir rápido con IA y pararse a mirar atrás."
date: '2026-12-07'
category: trabajo
draft: false
---

![Ilustración de varias hojas con código y un diagrama de bloques, examinadas con una lupa, con el texto «Auditar también es parte de construir».](/assets/uploads/auditar-es-construir.webp#portada)

Llevamos ya un tiempo trabajando en una aplicación para un cliente. Un proyecto que ha ido creciendo poco a poco y que, desde el principio, quisimos hacer bien: con una arquitectura clara, con decisiones pensadas y con una base sólida sobre la que ir construyendo.

Hace unas semanas nos paramos a revisarlo entero. Y aun teniéndolo bien organizado, encontramos bastantes cosas que mejorar.

No lo cuento como una confesión. Creo que es una consecuencia directa de construir software con IA, y que nos va a tocar cada vez más a quienes ya nos apoyamos en ella.

## Un proyecto real no va en línea recta

Si miro atrás, las decisiones que tomamos desde nuestro lado eran las correctas para lo que se nos pedía en cada momento. Pero el cliente aprende, su negocio cambia y lo que ayer era prioridad hoy se redefine. Una pantalla se plantea de una forma y a las dos semanas se replantea. Un flujo se reordena.

Y está bien que sea así. Las necesidades del cliente son las que son, y responder rápido es clave para que esté contento con el trabajo.

## Lo que cada cambio deja detrás

Aquí es donde la IA lo cambia todo. Hoy generar código es muy rápido. Una funcionalidad nueva sale en horas, y eso nos permite acompañar cada cambio de dirección sin que el cliente tenga que esperar.

El problema es que el código anterior no desaparece solo. Cada giro puede dejar algo detrás:

- Una pieza que ya no usa nadie.
- Una regla que acaba escrita en dos sitios.
- Un comentario que describe algo que ya no es así.
- Un flujo que parecía cerrado y se quedó a medias.

Ninguna de esas cosas es grave por separado. Juntas, y con el tiempo, hacen que el proyecto cueste más de entender.

Y no solo a ti. Los agentes con los que trabajas también leen ese código y pueden acabar apoyándose en lo que ya no debería estar ahí. Una regla duplicada, por ejemplo, invita a cambiar una copia y olvidar la otra.

## La auditoría

Por eso hicimos una auditoría completa. Revisamos el proyecto de arriba abajo, área por área, y salieron decenas de puntos concretos.

Empezamos por lo que podía tener impacto real y reforzamos los controles para que cada cambio pase por lint, tipos y tests antes de entrar. Así lo básico se comprueba siempre, sin depender de que alguien se acuerde.

Yo he estado metido de lleno en ese refactor, y ha sido de lo más útil que he hecho en el proyecto.

## Cuanto más rápido avanzas, más toca pararse

Lo que me llevo es esto: trabajar con IA no te exime de pararte. Al contrario. Cuanto más rápido puedes avanzar, más importante es reservar momentos para mirar atrás con calma.

Nosotros ya trabajamos sabiendo que las decisiones del cliente van a ir variando con el tiempo, y asumimos desde el principio que esas variaciones habrá que revisarlas más adelante. No lo vemos como un fallo, sino como parte del proceso para dejar algo estable y robusto.

Generar es la parte fácil. Revisar, decidir qué se queda y qué se va, y dejar el código coherente es lo que marca la diferencia en nuestro día a día.

¿Cada cuánto te paras a auditar lo que has construido? Si quieres contármelo, [escríbeme](mailto:pablosuarezpena4it@outlook.com) o búscame en [LinkedIn](https://www.linkedin.com/in/pablospena/).
