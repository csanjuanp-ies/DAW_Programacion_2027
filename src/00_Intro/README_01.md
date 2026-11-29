# Algorítmica

## Qué es un algoritmo

Por algoritmo entendemos un conjunto ordenado y finito de operaciones que permiten resolver un problema con entradas y salidas definidas que además cumplen las siguientes características:

- Tiene un número finito de pasos.
- Acaba en un tiempo finito. Si no acabase nunca, no se resolvería el problema.
- Todas las operaciones deben estar definidas de forma precisa y sin ambigüedad.
- Puede tener varios datos de entrada y de salida.

Un claro ejemplo de algoritmo es una receta de cocina, donde tenemos unos pasos que hay que seguir en un orden y deben estar bien definidos, tiene un tiempo finito y tiene unos datos de entrada (ingredientes) y una salida (el plato). Por ejemplo, el algoritmo para freír un huevo podría ser el siguiente:

```code
- Datos de entrada: Huevo, aceite, sartén, fuego.
- Datos de salida: huevo frito.

Procedimiento:

1. Poner el aceite en la sartén.
2. Poner la sartén al fuego.
3. Cuando el aceite esté caliente, cascar el huevo e introducirlo.
4. Cubrir el huevo de aceite.
5. Cuando el huevo esté hecho, retirarlo.
```

>La codificación de un algoritmo en un ordenador se denomina programa

Un algoritmo debe cumplir una serie de requerimientos para ser funcional:

- ¿Produce los resultados esperados?
- ¿Es la solución óptima?
- ¿Cómo va a funcionar el algoritmo si incrementamos el número de datos?

Estas preguntas nos las haremos cada vez que hayamos terminado un algoritmo para asegurar la funcionalidad.

Los algoritmos que desarrollemos se engloban según las características del problema en: algoritmos que hacen uso intenso de los datos, algoritmos que hacen uso intenso del procesador y en algoritmos mezcla de los dos anteriores. Esta clasificación nos da una aproximación a los problemas que nos encontraremos a la hora de crearlo.

### Rendimiento de un algoritmo

Si queremos crear algoritmo óptimos y eficientes tendremos que tener métricas (indicadores que sean medidos) que nos aporten la información suficiente para determinar el rendimiento. Pero para conseguir estos objetivos, los algoritmos deben ser correctos, deben ser entendibles y deben ser eficientes.

Para determinar la eficiencia hemos dicho que es necesario medir, y las mediciones se pueden llevar a cabo en dos ámbitos: En el ámbito del espacio y en el ámbito del tiempo. En el espacio estimaremos los recursos de almacenamiento necesarios (disco y memoria) para el funcionamiento del programa. En el ámbito del tiempo intentaremos encontrar una medida que nos indique cómo se comportaría el algoritmo en el tiempo y en función de la cantidad de datos. Para esta última medida solemos usar el orden de complejidad de un algoritmo antes de implementarlo y realizamos mediciones en ejecución (profile) del tiempo real que tarda en ejecutarse.

## Codificación y ejecución

Al final, los algoritmos tienen que estar implementados en un lenguaje y la elección de este dependerá de varios factores, entre los que destacan: el utilizado en el proyecto en el que estemos asignados o por una elección propia.

El proceso de codificación se realiza a través de herramientas de edición de texto simples o complejas (IDEs) con las que se facilita la tarea del programador. En estos entornos se lleva a cabo todo el proceso de creación de los algoritmos: codificación, prueba, empaquetado y distribución.

Una vez codificado el programa se tiene que compilar (pasar al lenguaje del ordenador) y ejecutar.

La compilación se realiza a través de programa especializados (compiladores o intérpretes), la ejecución es el Sistema Operativo el encargado de realizarla.

### Clasificación de los lenguajes

Los lenguajes se pueden clasificar según atendiendo a varias características:

- **Según el código**: binario, ensamblador, alto nivel. Esta clasificación a la cercanía del lenguaje usado al microprocesador. Cuanto más cerca esté el lenguaje de la máquina más difícil será su uso y la programación, pero más eficiente a su vez será. Hay ciertas partes de los sistemas operativos que deben ser programados en lenguaje ensamblador para ser eficientes.
Del mismo modo, los lenguajes de más alto nivel son más fáciles de usar y presentan más herramientas al programador a cambio de una menor eficiencia.
En última instancia, independientemente del lenguaje utilizado, el algoritmo debe ser “traducido” a código binario (código máquina) para que se pueda ejecutar, esa transformación se llama compilación.
- **Según la ejecución**: compilados, interpretados o mixtos. Una vez programado el algoritmo se tiene que ejecutar dentro de un microprocesador y este solo entiende ceros y unos (código binario o código máquina), por lo que es necesaria la traducción a ese lenguaje. Este proceso de traducción se puede hacer desde varios puntos de vista.
  - <u> Compilado </u>: El código fuente se compila directamente en un fichero ejecutable ya en código máquina. Esta aproximación es la más rápida de las tres, pero el ejecutable es dependiente de la arquitectura y del sistema operativo para el que se haya compilado.
  - <u> Interpretado </u>: Un programa intermedio lee el código fuente, lo traduce a código máquina y lo ejecuta.
  - <u> Intermedio o mixto</u>: El código fuente se lee a un código intermedio llamado código objeto (byte code) en un lenguaje propio, posteriormente un segundo programa llamado intérprete leerá el byte code y lo traducirá a código máquina justo antes de ejecutarse. Esta aproximación pierde eficiencia, pero gana en portabilidad.

<div style="text-align: center;">

  ![Tipos de lenguaje](img/01_TiposLenguajes.png)
  ![Tipos de lenguaje](img/02_EjecucionCodigoPython.png)
  ![Tipos de lenguaje](img/02_EjecucionCodigoTS.png)

</div>

## Documentación de los programas

La mayor parte de los proyectos exigen la realización de una planificación previa. Esta planificación debe determinar el modelo de ciclo de vida a seguir, los plazos para completar cada fase y los recursos necesarios en cada momento. Todo esto se debe plasmar en una documentación completa y detallada de toda la aplicación.

La documentación asociada al software puede clasificarse en interna y externa. La documentación interna corresponde a la que se incluye dentro del código fuente de los programas. Nos aclaran aspectos de las propias instrucciones del programa. La documentación externa es la que corresponde a todos los documentos relativos al diseño de la aplicación, a la descripción de la misma y sus módulos correspondientes, a los manuales de usuario y los manuales de mantenimiento.

## Habiliades del programador

Hoy en día todo programador debe desarrollar un conjunto de habilidades mínimas para desarrollar su trabajo correctamente. A continuación vemos un ejemplo de ellas.
<div style="text-align: center;">

![Habilidades del programador](img/00_habilidades.jpg)

</div>
