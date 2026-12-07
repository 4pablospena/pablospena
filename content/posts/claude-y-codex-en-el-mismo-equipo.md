---
title: "Claude y Codex, en el mismo equipo"
summary: "Mi cuota de IA se acababa cada vez antes. En lugar de saltar de una herramienta a otra, los he puesto a trabajar juntos: un modelo hace, otro aconseja y otro revisa."
date: '2026-12-07'
category: trabajo
draft: false
---

![Ilustración de un apretón de manos entre un brazo naranja de puntos y otro formado por una malla blanca, con el texto «Claude y Codex, en el mismo equipo».](/assets/uploads/claude-y-codex.webp#portada)

Mi cuota de IA se acababa cada vez antes. Y no eran imaginaciones mías.

Uso Cursor casi a diario y, en los últimos meses, cada mes me dura menos. Hago lo mismo de siempre, trabajo igual, y aun así el contador se vacía antes. ¿Sube el precio de la IA o gastamos más rápido porque los modelos hacen cada vez más por detrás? Seguramente las dos cosas.

## Saltar de una herramienta a otra

Mi solución era básica: cuando se acababa Cursor, abría Claude. Cuando se acababa Claude, abría Codex. Así he seguido trabajando, y también con mis cosas personales.

Las tres funcionan genial, pero las sesiones son cortas y los planes, cada vez más restrictivos. Acabas viviendo pendiente de cuánto te queda, y eso quita las ganas de usar algo que debería ayudarte. Además, mi forma de repartir el trabajo la decidía el contador: usaba la herramienta que todavía tenía saldo, fuera o no la que mejor encajaba con la tarea.

Me puse a investigar y leí mucha teoría sobre cómo gastar menos tokens: prompts más cortos, menos contexto, modelos pequeños para tareas simples. Todo con sentido, pero nada me cambiaba el día a día.

## El plugin que me hizo clic

Un día leí que Codex se podía integrar directamente dentro de Claude Code, con [un plugin oficial de OpenAI](https://github.com/openai/codex-plugin-cc). Y me hizo clic: ¿y si en vez de tres herramientas que compiten, las pongo a trabajar como un equipo?

Tenía sentido, así que lo probé. La idea es que cada modelo tenga un papel y no todos hagan de todo.

## Quién hace qué

### Quien trabaja

Claude Code con Sonnet. Hace el trabajo de volumen: leer el código, escribir los cambios y ejecutar lo que haga falta. Es donde se van más tokens, así que quiero que ahí esté un modelo que rinda bien sin ser el más caro.

### Quien aconseja

El comando `/advisor` añade un modelo más potente que no ejecuta nada. Solo entra en los momentos clave: antes de elegir un enfoque, cuando el trabajo se atasca y antes de darlo por terminado. Aconseja, no manda.

### Quien revisa

El plugin de Codex, instalado dentro del propio Claude Code. Con `/codex:review` da una segunda opinión desde otra familia de modelos, con otros puntos ciegos. La revisión es de solo lectura: señala lo que ve y no toca el código. Y gasta los límites de mi cuenta de ChatGPT, no los de Claude.

## Cómo conectarlo

Necesitas Claude Code, Node.js 18.18 o posterior y una cuenta de ChatGPT o una clave de la API de OpenAI. Dentro de Claude Code, estos son los pasos que indica el repositorio del plugin:

```
/plugin marketplace add openai/codex-plugin-cc
/plugin install codex@openai-codex
/reload-plugins
/codex:setup
```

El último comando comprueba si Codex está listo. Después ya puedes pedir una revisión de tus cambios con `/codex:review`. Si son muchos archivos, puede tardar, y para eso está la opción `--background`.

El plugin tiene más comandos. `/codex:adversarial-review` sirve para cuestionar una decisión concreta de diseño, y `/codex:rescue` para pasarle a Codex una tarea o un fallo que se resiste.

## Lo que me convence

- El modelo caro solo opina cuando aporta valor.
- Quien revisa no piensa igual que quien escribió.
- El gasto se reparte entre dos proveedores en vez de agotar uno detrás de otro.
- Todo ocurre en el mismo sitio, sin saltar de herramienta.

## Cuándo no lo uso

No lo uso para todo. En tareas pequeñas, tres modelos opinando es pagar de más. Cambiar un texto o ajustar un estilo no necesita un consejo ni una segunda revisión.

Lo reservo para cambios de arquitectura, código crítico y bugs que se resisten. Son los casos en los que equivocarse de enfoque sale caro y una mirada distinta puede ahorrar bastante tiempo.

## Lo que todavía no sé

Llevo unas semanas usándolo y el rendimiento me parece muy bueno. Aún no tengo cifras de ahorro, así que lo iré midiendo y lo contaré aquí, sea bueno o malo.

Pero algo ya ha cambiado. Antes me preguntaba «¿qué modelo uso hoy?». Ahora me pregunto «¿quién tiene que opinar en cada paso?».

Y hay una segunda vía: Inferencia de IA en Resizes. La estoy probando integrada en Cursor y, de momento, promete, pero eso da para otra nota :)

¿Cómo gestionas tú el gasto en IA? ¿Combinas herramientas o sigues con una sola? Si quieres contármelo, [escríbeme](mailto:pablosuarezpena4it@outlook.com) o búscame en [LinkedIn](https://www.linkedin.com/in/pablospena/).
