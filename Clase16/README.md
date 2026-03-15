# Consumo de APIs con JavaScript

Trabajo práctico sobre exploración y consumo de APIs públicas utilizando **JavaScript**, **Fetch API** y manipulación del **DOM**.

Se realizaron diferentes actividades para comprender cómo funcionan las APIs REST, cómo construir URLs dinámicas y cómo mostrar los datos obtenidos en una interfaz web.

---

## API utilizada

Se utilizó principalmente la API pública:

[PokeAPI :](https://pokeapi.co/)

[Documentación oficial:](https://pokeapi.co/docs/v2)

---

## Tecnologías utilizadas

- HTML5
- JavaScript
- Fetch API
- DOM manipulation

---

## Actividad 1 – Exploración de la documentación de la API

Se revisó la documentación de la PokeAPI para identificar endpoints disponibles, métodos HTTP soportados y parámetros de búsqueda.

## Endpoint principal utilizado

## Tabla resumen

| Endpoint | Método HTTP | Parámetros |
| -------- | -------- | -------- |
| /pokemon | GET | limit, offset |
| /pokemon/{id} | GET | id del Pokémon |
| /pokemon/{name} | GET | nombre del Pokémon |

### Parámetros disponibles

| Parámetro | Descripción |
| -------- | -------- |
| limit | cantidad de resultados |
| offset | desplazamiento para paginación |

---

## Actividad 2 – Colecciones vs recurso individual

Se realizaron dos peticiones a la API.

## Colección completa

[GET](https://pokeapi.co/api/v2/pokemon?limit=10)

Devuelve una **colección de Pokémon** dentro de la propiedad:

## Recurso individual

[GET](https://pokeapi.co/api/v2/pokemon/1)

Devuelve la información completa de un solo Pokémon.

### Diferencias observadas

Colección  Recurso individual
| Devuelve varios elementos | Devuelve uno solo |
| Incluye metadatos | Contiene datos detallados |
| Usa arrays | Usa objeto |

---

## Actividad 3 – URLs dinámicas con searchParams

Se implementó una interfaz para buscar Pokémon indicando la cantidad de resultados.

El usuario introduce un número y se construye dinámicamente la URL usando: URL()
searchParams

Los resultados se muestran en una lista en la interfaz.

---

## Actividad 4 – Implementación de filtros

Se experimentó con filtros utilizando parámetros de búsqueda.

Ejemplo de parámetros usados: limit, offset

Estos parámetros permiten:

- limitar la cantidad de resultados
- simular paginación

[Ejemplo de URL:](https://pokeapi.co/api/v2/pokemon?limit=10&offset=20)

Esto devuelve los Pokémon desde la posición 20 en adelante.

---

## Actividad 5 – Simulación de paginado en el Frontend

Se descargó una colección de datos y se implementó paginado utilizando JavaScript.

Se usó el método: slice()

Se agregaron botones:

- Anterior
- Siguiente

para navegar entre bloques de resultados.

---

## Actividad 6 – Visualización de metadatos

La PokeAPI devuelve metadatos útiles en la respuesta.

Se utilizaron estos metadatos para mostrar información adicional en la interfaz.

Ejemplo mostrado al usuario: Monstrando 10 de 1302 Pokemones

Esto se obtuvo usando: data.results.length - data.count

---

## Estructura del proyecto

proyecto-api/
├── index.html
├── script.js
├── style.css
└── README.md

---

## Aprendizajes

Durante este trabajo se practicó:

- consumo de APIs REST
- uso de Fetch API
- construcción de URLs dinámicas
- manejo de respuestas JSON
- manipulación del DOM
- uso de parámetros de búsqueda

---

### Capturas de pantalla

Se incluyen capturas de pantalla de la interfaz mostrando:

- búsqueda de Pokémon
- listado de resultados
- resolucion final (como ejercicio 7) con diseño
