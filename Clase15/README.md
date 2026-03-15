# 🐶 Dog Breeds Gallery

Aplicación web desarrollada con **HTML, CSS y JavaScript** que consume datos desde una API externa utilizando **Fetch API**.

El proyecto obtiene información sobre razas de perros desde una API pública y muestra los resultados dinámicamente en la interfaz.

---

## 🚀 API utilizada

The Dog API

Endpoint utilizado:

https://api.thedogapi.com/v1/breeds?limit=10

Este endpoint permite obtener una lista de razas de perros.

---

# 📡 Métodos implementados

## GET

Se utiliza para obtener datos de la API.

Endpoint usado:

https://api.thedogapi.com/v1/breeds?limit=10

Se implementa el parámetro de consulta: para limitar la cantidad de resultados obtenidos.

---

## POST

Se utiliza para enviar datos mediante un formulario.

Endpoint usado (API de prueba):

https://jsonplaceholder.typicode.com/posts

Permite simular la creación de un nuevo recurso.

---

## PATCH

Se utiliza para modificar parcialmente un recurso existente.

Endpoint usado:

https://jsonplaceholder.typicode.com/posts/1

Ejemplo: actualizar el título de un post.

---

## DELETE

Se utiliza para eliminar un recurso.

Endpoint usado:

https://jsonplaceholder.typicode.com/posts/1

---

## ⚙️ Funcionalidades

- Consumo de API REST con **Fetch**
- Uso de parámetros de consulta en la URI
- Renderizado dinámico de datos en el DOM
- Manejo de errores con `.catch()`
- Validación de respuesta del servidor
- Envío de datos mediante formulario
- Actualización y eliminación de recursos simulados

---

## 🛠️ Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- Fetch API
- JSON

---

## 🎨 Interfaz

La interfaz muestra las razas de perros como **tarjetas estilo Polaroid**, con:

- Imagen de la raza
- Nombre de la raza
- Efectos visuales con CSS
- Diseño simple y centrado

## 📷 Interfaz

Las razas de perros se muestran como tarjetas estilo **foto Polaroid** con:

- Imagen del perro
- Nombre de la raza
- Efecto hover

---
