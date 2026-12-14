# Periodos e historia de Japón


## Cómo probarlo
Primero debemos de encender el servidor, con un npm run dev. Al entrar dentro de la página web, veremos que nos sale un hero, una vez en esta página podremos ir a las otras dos secciones que tiene, las cuales son los periodos históricos, o un resumen de la historia del pais. Tambien podremos darle al boton de modo oscuro o modo claro 

## Uso de IA
La IA fue muy util para poder ver como me convenia más poner cada archivo, por ejemplo me ayudo a separar la barra de navegación, ya que no sabía donde ponerla si no, además de que me ayudo con varios errores que me surgieron al intentar adaptar la página de la Misión 5.

## Autopsia
Cuando abrimos la página, lo primero que se hace es ejecutarse el layout principal, que es el que esta en la carpeta de app, este incorpora la barra de navegación que la saca de Navbar.jsx. Como por defecto está mostrando el hero, pues abre la pagina que se encuantra tambien en app. Desde esta página, podemos acceder a los periodos desde el botón de la barra de navegación, o desde el botón que hay en medio del hero, hacer esto nos abre el page y el laypit de la sección correspondiente, en este caso la que esta dentro de periodos, lo mismo pasaría si le dieramos a historia. Una vez le hemos dado a acceder a los periodos, se carga la página, la cual, mediante ListaPeriodos.js, hace una petición GET a nuestra API, la cual contiene los periodos, y los devuelve, si no los llegase a devolver o hubiera algun problema saldria por pantalla un mensajito. Una vez cargados, tenemos todas las tarjetas, y si le pinchamos a una, se accede a una ruta dinámica mediante el parametro [periodo], lo que nos permite mostrar la información unicamente del periodo elegido.
