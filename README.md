# 🔍 Text Highlighter TS

Un motor de búsqueda y resaltado de texto en tiempo real desarrollado con **TypeScript**. Permite identificar múltiples palabras clave dinámicamente dentro del DOM de forma segura y eficiente.

![Status](https://img.shields.io/badge/Language-TypeScript-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Características

* **Tipado Estricto:** Implementación robusta que evita errores de `null` en el DOM.
* **Búsqueda Multitérmino:** Procesa arreglos de palabras y resalta cada coincidencia de forma independiente.
* **Case Insensitive:** No distingue entre mayúsculas y minúsculas gracias al uso de `RegExp`.
* **Preservación de Estado:** El script utiliza una copia del texto original para evitar la acumulación de etiquetas HTML.

## 🛠️ Tecnologías

* **TypeScript:** Para un desarrollo escalable y libre de errores en tiempo de ejecución.
* **RegExp:** Expresiones regulares para búsqueda global y flexible.
* **Vanilla DOM API:** Manipulación directa de elementos sin librerías pesadas.
