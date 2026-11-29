# Capítulo 1: Fundamentos de la programación

## Introducción

La elección de un lenguaje de programación para aprender los entresijos de la programación es una opción muy importante y que no se debe tomar a la ligera. Tradicionalmente se usaban lenguajes muy estructurados para el aprendizaje como era Pascal o Basic, pero con el tiempo se impuso Java como lenguaje de aprendizaje. Si bien, está ampliamente extendido, no es un lenguaje sencillo ni fácil de aprender, la curva de aprendizaje al principio es muy elevada, lo que hace difícil la aproximación a la programación a través de este entorno. No quiero decir ni mucho menos que no sea posible, sino que no es el lenguaje para aprender para neófitos.

Por el contrario, Python incorpora muchas características que hacen que su curva de aprendizaje sea más plana y por tanto más fácil de dominar por parte de los nuevos programadores. De hecho, una gran mayoría de centros de estudios y universidades están utilizando ya Python como el lenguaje de aprendizaje para la programación.

Después de más de veinte años programando, y pasando por muchos lenguajes diferentes: C, C++, Lisp, Cobol, Pascal, Delphi, Basic, C#, Java, PHP, Python y Perl entre otros, me parece que Python reúne todas las características para que un alumno aprenda programación de manera sencilla, e impone restricciones que evitarán vicios difícilmente subsanables posteriormente, añadiendo una gran cantidad de utilidades y herramientas. 

Aunque es un buen lenguaje de programación, se le pueden hacer ciertas críticas por los más tradicionalistas. Entre estas, se encuentra el no tipado fuerte de las variables y la falta de características de Programación Orientada a Objetos, tales como interfaces. Para suplir las carencias he decido usar tambien TypeScript. No como sustituto, sino como opción en vez de Python. TypeScript crece en uso desde su nacimiento, se está conviertiendo en un estándar de facto para el desarrollo Web, y en los próximos años se espera un gran crecimiento, sobre todo después de la adopción de ejecución de código nativo bajo NodeJs, aunque de momento de manera muy experimental.

## Historia de los lenguajes

### Python

Guido Van Rossum es el creador y responsable de que Python exista. Se trata de un informático de origen holandés que fue el encargado de diseñar Python y de pensar y definir todas las vías posibles de evolución de este popular lenguaje de programación.

En las navidades de 1989 Van Rossum decidió empezar un nuevo proyecto como pasatiempo personal. Pensó en darle continuidad a ABC, un lenguaje de programación que se desarrolló en el mismo centro en el que estaba trabajando.  ABC fue desarrollado a principios de los ochenta como alternativa a BASIC. Se trata de un lenguaje pensado para principiantes por su facilidad de aprendizaje y uso. Su código era compacto pero legible. Sin embargo, el proyecto no llegó mucho más lejos por las limitaciones del hardware de la época, así que Van Rossum decidió darle una segunda vida a su idea y partiendo de la base que tenía, empezó a trabajar en Python.

> ¿Por qué se llama Python? El nombre de este lenguaje de programación es en honor a los Monty Python, el famoso grupo de cómicos británicos.

#### Versiones

La versión 1.0, que se publicó en enero de 1994, la versión 2.0 se publicó en octubre de 2000 y la versión 3.0 se publicó en diciembre de 2008. Esta primera versión de Python ya incluía clases con herencias, manejo de excepciones, funciones y una de sus características fundamentales: funcionamiento modular. Esto permitía que fuese un lenguaje mucho más limpio y accesible para la gente con pocos conocimientos de programación, una característica que se mantiene hasta el día de hoy. Hasta el año 2018, el desarrollo de este popular lenguaje de programación estaba dirigido personalmente por Van Rossum, pero decidió apartarse y, desde 2019, son cinco las personas que deciden cómo evoluciona y se desarrolla Python. Un consejo que se renueva de forma anual.

##### Versión 1.0

Python es un lenguaje de programación que Van Rossum empezó a desarrollar mientras trabajaba en CWI. Fue este centro de investigación quien liberó, en 1995 la versión 1.2 de Python. A partir de este momento, ya desvinculado de CWI, Van Rossum hizo aún más accesible el código y para el año 2000, el equipo principal de desarrolladores de Python se cambió a BeOpen.com para formar el equipo de BeOpen Python Labs.
Python 1.6.1 es exactamente lo mismo que 1.6, con algunos bugs arreglados y una nueva licencia compatible con GPL. La versión 1.6 de Python tuvo algunos problemas con su tipo de licencia hasta que la Free Software Foundation (FSF) consiguió cambiar Python a una licencia de Software Libre, que lo haría compatible con GPL.

##### Versión 2.0

En octubre del año 2000 se publica la segunda versión de Python. Una nueva versión en la que se incluyó la generación de listas, una de las características más importantes del lenguaje.
En 2001, se crea la Python Software Foundation, la cual a partir de Python 2.1 es dueña de todo el código, documentación y especificaciones del lenguaje.  A mayores de esta nueva característica, esta nueva versión de Python también incluyó un nuevo sistema gracias al cual los programadores eran capaces de hacer referencias cíclicas y, de esta manera, Python podía recolectar basura dentro del código.

##### Versión 3.0

La última gran actualización de la historia de Python se produjo en el año 2008 con el lanzamiento de la versión 3.0, que venía a solucionar los principales fallos en el diseño de este lenguaje de programación.
Aunque Python mantiene su filosofía en esta última versión, como lenguaje de programación ha ido acumulando formas nuevas y redundantes de programar un mismo elemento. De ahí la necesidad de nuevas versiones que eliminen estos constructores duplicados.
Python 3.0 rompe la compatibilidad hacia atrás del lenguaje, ya que el código de Python 2.x no necesariamente debe correr en Python 3.0 sin modificación alguna. La última actualización de la versión 3 de Python a la hora de escribir estos apuntes se trata de la versión 3.14.
Recomiendo usar como mínimo la versión 3.11 de Python

### TypeScript

TypeScript es un superconjunto tipado de JavaScript desarrollado y mantenido por Microsoft. Creado para resolver las limitaciones de escalabilidad de JavaScript en aplicaciones grandes, se ha convertido en el estándar de facto para el desarrollo web moderno.

#### Historia y evolución

- **Orígenes y lanzamiento (2010–2012):** A finales de 2010, Microsoft comenzó a desarrollar TypeScript en secreto para gestionar sus propias aplicaciones web a gran escala. El proyecto fue liderado por **Anders Hejlsberg**, reconocido arquitecto de software y creador de C#, Turbo Pascal y Delphi. Tras dos años de desarrollo interno, se hizo público en octubre de 2012 con la versión 0.8.
- **Adopción y alianza con Google (2014–2016):** En 2014 salió la versión 1.0 y el código fuente se migró a GitHub. El punto de inflexión ocurrió en 2015, cuando Google anunció que **Angular 2** estaría escrito íntegramente en TypeScript, descartando su propio lenguaje (AtScript). Esto impulsó la adopción masiva en la comunidad.
- **Consolidación del ecosistema (2016–2020):** Con la llegada de TypeScript 2.0 y herramientas como `@types` (DefinitelyTyped), integrar librerías de JavaScript puro se volvió sencillo. Frameworks como React y Vue adoptaron soporte nativo de primera clase.
- **Madurez y reescritura nativa (2021–presente):** Tras consolidar características avanzadas de inferencia y tipado en las versiones 4 y 5, Microsoft anunció en 2025 el **Proyecto Corsa** (TypeScript 7), una reescritura completa del compilador en código nativo (**Go**) para multiplicar por diez la velocidad de compilación y análisis en proyectos masivos.

#### Cronología de versiones (1.0 a 7.0)

- Abril 2014: TypeScript 1.0
Primera versión estable presentada en la conferencia Build. Introdujo el sistema básico de tipos estáticos, interfaces, clases y genéricos.

- Septiembre 2016: TypeScript 2.0
Incorporó tipos no anulables (`strictNullChecks`), análisis de flujo de control para estrechar tipos y la gestión simplificada de declaraciones mediante `@types`.

- Julio 2018: TypeScript 3.0
Añadió *Project References* (para compilar monorepositorios de forma modular), el tipo seguro `unknown` y mejoras en el manejo de tuplas.

- Agosto 2020: TypeScript 4.0
Introdujo tipos de tuplas variádicas, elementos de tupla etiquetados y optimizaciones importantes de velocidad en el editor. (En 4.1 llegaron los *Template Literal Types*).

- Marzo 2023: TypeScript 5.0
Reestructuró el código base abandonando los `namespaces` internos por módulos ES estándar, reduciendo el tamaño del paquete a la mitad e implementando los decoradores estándar de ECMAScript.

- 2025 / 2026: TypeScript 6.0
Versión puente y última iteración basada en el compilador original escrito en JavaScript/TypeScript, enfocada en preparar la compatibilidad y deprecar configuraciones heredadas antes del salto nativo.

- 2026: TypeScript 7.0 (Proyecto Corsa)
Reescritura completa del compilador y del servidor de lenguaje en **Go** (código nativo), logrando tiempos de compilación y carga de proyectos hasta 10 veces más rápidos.
