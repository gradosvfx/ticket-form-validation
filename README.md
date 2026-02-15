- Estructura del Proyecto:

	- index.html ---- Página principal con el formulario de compra de entradas

	- confirmacion.html → Página donde se muestran los datos introducidos por el usuario

	- css/ ---- Contiene la hoja de estilos:

		- styles_index.css ----- estilos para la página principal
	 	- styles_confirmacion.css ----- estilos para la página de confirmación

	- js/ ---- Contiene los archivos JavaScript:

		- script_formulario.js -------- Obtiene los valores del formulario y construye la URL con los datos para redirigir a la página de confirmación
		- script_confirmacion.js -------- Extrae los datos de la URL y los muestra en la página de confirmación.

	- img/ ---- Carpeta con las imágenes utilizadas en el proyecto


- Funcionamiento:

	- El usuario completa el formulario en index.html
	- Al enviar los datos, la página redirige a confirmacion.html pasando los valores a través de la URL
	- En la página de confirmación, los datos son capturados y mostrados dinámicamente.

- Detalles técnicos:

	- Se utiliza URLSearchParams para recuperar los datos enviados en la URL
	- Validación básica de datos en el formulario antes de la redirección

- Cómo usar/abrir el proyecto:

	- El proyecto puede utilizarse directamente abriendo el archivo 'index.html'
	- No requiere instalación ni servidor externo.
	- Solo es necesario un navegador web.