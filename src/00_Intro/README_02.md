# Instalación de los entornos

## Qué vamos a utilizar

La programación actual está sufriendo una revolución. La aparición de los sistemas agénticos capaces de generar código representan una seria amenaza a la programación tradicional. Pero no hay que dejar de lado, que si bien estos sistemas pueden generar código, este no tiene por ser ni adecuado, ni eficiente, y por supuesto puede contener errores graves tanto de seguridad como de acomodo a los requisitos funcionales.

Ante este panorama, la persona que se acerca por primera vez a la programación le surgen dudas sobre si será o no necesaria, si en un futuro seguirá usándose. Evidentemente no podemos saber qué nos deparará el futuro próximo, pero sí podemos tener una creencia más o menos clara. En mi opinión la progrmación será siempre necesaria, y no es posible reemplazarla por una sistema de IA. Si bien, son nuevas herramientas que debemos conocer y usar, nos obligan a tener más conocimientos que antes para poder entender correctamente el código generado.

Por otro lado, la programación WEB está también en un momento de duda, los lenguajes en lado cliente no van a cambiar en los próximos años (Javascript o su hermano mayo Typescript), pero vemos que los lenguajes usados para crear el código en el lado servidor se está migrando a formas de programación diferentes a las tradicionales. Si bien, generalmente PHP era una apuesta segura, hoy en día Nodejs está surgiendo como un buena alternativa, e incluso otros lenguajes como Java y Python también tienen su nicho de desarrollo. 

Con esta situación nos hemos planteado ampliamente qué lenguaje elegir para un primer acercamiento a la programación WEB, que fuera adecuado para el alumnado y sinceramente, no hemos llegado a ningún acuerdo. Python representa un punto de entrada fácil para el no iniciado, pero contiene ciertas carencias (tipado dinámico y en programación orientada a objetos), por otro lado Java es lenguaje poco implantado en la Web más allá de procesos empresariales de alto nivel. Para finalizar, Javascript, junto con Nodejs se está erigiendo como una opción viable, pero también carece de cierto formalismo para el estudio de ciertos paradigmas, por lo que solo sería factible en su versión Typescript.

Ante esta limitación, he decidido crear este manual usando tanto código Python como TypeScript, a costa de aumentar el tamaño del texto considerablemente.

Pasemos a configurar los entornos necesarios para ambos lenguajes, así como el IDE correspondiente.

## Python

La instalación de Python la realizaremos usando las fuentes originales [Python](https://www.python.org). En la sección de Descargas encontraremos los enlaces para nuestro SSOO, lo único a tener en cuenta es no usar una versión inicial (15.0) por seguridad, se puede dar el caso que contengan errores iniciales. Para este curso la versión mínima es **3.12**.

> Nota: Si usamos Windows, podemos instalar un gestor de versiones **Python install manager** o Python directamente. Recomiendo usar el paquete directamente, no el gestor de versionas ya que no es necesario.

<div style="text-align: center;">

![Versiones de Python](img/03_Python.png)

</div>

Para finalizar comprobaremos que está todo correcto:

```cmd
$python --version
Python 3.14.7
```

### Ejemplo de prueba: Python

Creamos el fichero **HolaMundo.py** en cualquier directorio, dentro escribimos:

```code
print("Hola Mundo")
```

Ejecutamos el fichero desde el terminal:

```code
$python .\HolaMundo.py
Hola Mundo
```

## TypeScript

TypeScript se ha consolidado como el estándar de facto para el desarrollo web profesional. Es un superconjunto tipado de JavaScript desarrollado por Microsoft que permite detectar errores antes de ejecutar el código, facilitando el mantenimiento y la escalabilidad de aplicaciones complejas tanto en el navegador como en el servidor.

TypeSscript no existe como lenguaje actualmente, tiene que ser "transpilado" (pasado, convertido) a JavaScript. Para este proceso, hay que instalar las herramientas necesarias.

1. Instalación de Nodejs. Este paso es imprescindible, hay que descargar e instalar nodejs, se recomienda usar la última versiònb LST [NodeJs](https://www.nodejs.org).
2. Instalación de las herramientas de transpilación.

 >npm install -g typescript @types/node

Comprobación que está todo correcto

```cmd
$>tsc --version
Version 7.0.2
```

### Ejemplo de prueba: TypeScript

Creamos el fichero **HolaMundo.ts** en cualquier directorio, dentro escribimos:

```code
console.log("Hola Mundo");
```

Ejecutamos el fichero desde el terminal:

```code
$tsc .\HolaMundo.ts
$node .\HolaMundo.js
Hola Mundo
```

El proceso de TypeScript lleva dos partes, primero convertimos a JavaScript (tsc) y después ejecutamos el código (node). En este curso no vamos a utilizar el navegador para la ejecución de código JavaScript ya que implicaría la creación también de un fichero html para usarlo.

## IDE (Entorno integrado de desarrollo)

El uso de un entorno de desarrollo para este curso no es imprescindible, es recomendable, pero podemos utilizar las herramientas integradas o incluso el bloc de notas directamente. Si optamos por usar un IDE:

- **Python**: El IDE más usado es PyCharm de JetBrains, también tiene un buen soporte cualquier versión basada en VS Code de Microsoft.

<div style="text-align: center;">

![HolaMundo.py](img/04_VSCodeHolaMundo_PY.png)

</div>

- **TypeScript**. El IDE más usado es VS Code, siendo también una buena opción WebStorm de JetBrians.

<div style="text-align: center;">

![HolaMundo.py](img/04_VSCodeHolaMundo_TS.png)
![HolaMundo.py](img/04_VSCodeHolaMundo_JS.png)

</div>
A la hora de elegir, al final es más una apreciación personal que funcional ya que tanto la gama de JetBrains, VSCode, o cualquier otro nos proporcionará todas las herramientas necesarias para una buena experiencia.

> En este curso utilizaré VS Code. Pero se puede elegir el que queramos.
