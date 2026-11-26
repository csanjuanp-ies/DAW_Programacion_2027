![](img/00_Portada.png)

# Introducción
## Origen de la informática
La historia del ordenador se remonta a las primeras reglas de cálculo y a las primeras máquinas diseñadas para facilitarle al ser humano la tarea de la aritmética. El ábaco, por ejemplo, fue un importante adelanto en la materia, creado alrededor de 4.000 a. C.

También hubo inventos muy posteriores, como la máquina de Blaise Pascal, conocida como Máquina de Pascal o Pascalina, creada en 1642. Consistía en una serie de engranajes que permitían realizar operaciones aritméticas. Esta máquina fue mejorada por Gottfried Leibinitz en 1671 y se dio inicio a la historia de las calculadoras.
Los intentos del ser humano por automatizar continuaron desde entonces: Joseph Marie Jacquard inventó en 1802 un sistema de tarjetas perforadas para intentar automatizar sus telares, y en 1822 el inglés Charles Babbage empleó dichas tarjetas para crear una máquina de cálculo diferencial.

Otro importante fundador en este proceso fue Alan Turing, creador de una máquina capaz de calcular cualquier cosa, y que llamó “máquina universal” o “máquina de Turing”. Las ideas que sirvieron para construirla fueron las mismas que luego dieron nacimiento al primer computador.

Otro importante avance fue el de ENIAC (Electronic Numeral Integrator and Calculator, o sea, Integrador y Calculador Electrónico Numeral), creado por dos profesores de la universidad de Pensilvania en 1943, considerado el abuelo de los computadores propiamente dicho. Consistía en 18.000 tubos de vacío que llenaban un cuarto entero.
Por último, la historia de los computadores no habría tenido el curso que tuvo sin la invención en 1947 de los transistores, fruto de los esfuerzos de los laboratorios Bell en Estados Unidos, dando origen a lo que conocemos hoy en día.

## Razón de la informática
La razón principal por la que una persona utiliza un ordenador es para resolver problemas (en el sentido más general de la palabra) o, en otras palabras, procesar una información para obtener un resultado a partir de unos datos de entrada.

Los ordenadores resuelven los problemas mediante la utilización de programas escritos por los programadores. Los programas de ordenador no son entonces más que métodos para resolver problemas. Por ello, para escribir un programa, lo primero es que el programador sepa resolver el problema que estamos tratando.

El programador debe identificar cuáles son los datos de entrada y a partir de ellos obtener los datos de salida, es decir, la solución, a la que se llegará por medio del procesamiento de la información que se realizará mediante la utilización de un método para resolver el problema denominada algoritmo.

## Clasificación del software
El software es elemento que desarrollan los programadores y se puede clasificar atendiendo a diversas características, pero en un curso de programación haremos dicha clasificación teniendo en cuenta la funcionalidad general en el sistema:
- **Software de sistema**. Elementos que permiten el mantenimiento del sistema en global: sistemas operativos, controladores de dispositivos, servidores, utilidades, herramientas de diagnóstico, de corrección y optimización, generalmente se usa el lenguaje C para dicha programación con parte en código ensamblador.
- **Software de programación**. Diferentes alternativas y lenguajes para desarrollar programas de informática: editores de texto, compiladores, intérpretes, enlazadores, depuradores, entornos de desarrollo integrados (IDE).
- **Software de aplicación**. Permite a los usuarios llevar a cabo una o varias tareas específicas en cualquier campo de actividad: aplicaciones ofimáticas, para control de sistemas y automatización industrial, software educativo, software empresarial, bases de datos, telecomunicaciones (Internet), videojuegos, software médico, software de diseño asistido (CAD), software de control numérico (CAM).

## Qué es la programación
### Concepto
La programación es el proceso mediante el cual se diseña y codifica un algoritmo mediante un conjunto de instrucciones siguiendo una sintaxis concreta (lenguaje). Este proceso no es sencillo ni rápido y tenemos que ser muy cuidadosos para que el resultado final sea un producto “aceptable”.

La creación de un algoritmo se basa en la resolución de problemas reales por nosotros. Generalmente ante un problema, lo primero que hacemos es observarlo para determinar todos los factores que intervienen, a continuación, desarrollamos un conjunto de soluciones que nos parecen factibles para resolverlo, siendo la última etapa la implementación (llevar a cabo) una de las soluciones para resolver el problema planteado, así como realizaremos pruebas para comprobar su correcto funcionamiento.

La programación ha evolucionado a lo largo de los años, presentando diversas maneras de llevarse a cabo, creando lo que se llaman paradigmas de la programación. Estos paradigmas se siguen utilizando hoy en día y dependiendo del proyecto que estemos desarrollando se usarán unos u otros o mezcla.

### Paradigmas de la programación
Como hemos mencionado anteriormente, los paradigmas son reglas aceptadas de programación que han ido evolucionando paralelas a la tecnología y que utilizaremos según el proyecto que desarrollemos.
- **Programación estructurada**. La programación estructurada se basa en utilizar solamente tres tipos de estructuras de control en nuestros programas. En concreto se usarán solo estructuras secuenciales, alternativas e iterativas. Se evitarán completamente el uso de sentencias de salto incondicionales. ¿Qué es una secuencia de control? Una regla del leguaje.
    -	**Secuencias**: Ejecución de una instrucción a continuación de otra.
    -	**Bucles o iterativas**: Repetición de un conjunto de secuencias un número de veces determinado o mientras que se cumpla la condición.
    -	**Alternativas o condicionales**. Ejecución de unas secuencias u otras dependiendo de una.
	Programación modular. Este paradigma implica la descomposición del problema en varios subproblemas menos complejos que se puedan implementar más fácilmente. Además, se incluye la posibilidad que los subproblemas se comunique entre sí traspasando datos de unos a otros.
- **La programación modular** se crear desde dos perspectivas, de arriba abajo o viceversa. En la primera aproximación el problema de partida es de gran tamaño y se va dividiendo en más pequeños hasta llegar a problemas unitarios. En la segunda aproximación se crean soluciones para problemas pequeños que se van uniendo para ir creando soluciones mayores hasta dar con la solución completa.
Los elementos constituyentes de este paradigma son las funciones y procedimientos, clases y métodos a bajo nivel; unidades, paquetes y librerías a alto nivel.
La programación modular se basa a más bajo nivel en funciones y para crear una buena función tendremos en cuenta los siguientes puntos:
    - Un único punto de entrada y de salida.
    - La función se comportará como una caja negra. 
    - El tamaño orientativo estará entre 30 y 50 líneas.
    - Tendrá máxima cohesión o relación con los elementos de la misma unidad funcional.
    - Tendrá mínimo acoplamiento o dependencia de las demás funciones.
- **Programación orientada a objetos (POO)**. Este paradigma se estudiará en una unidad de trabajo posterior. Está basada en los procesos de ingeniería tradicional.


