# Rick and Morty React App

## Descripción

Este proyecto consiste en una aplicación web desarrollada en React que consume la API pública de Rick and Morty. La aplicación permite visualizar personajes de la serie, buscarlos por nombre y filtrarlos por estado.

## Tecnologías utilizadas

* React
* Vite
* JavaScript
* CSS
* API REST de Rick and Morty

## Funcionalidades

* Mostrar un listado de personajes.
* Buscar personajes por nombre.
* Filtrar personajes por estado (Alive, Dead y Unknown).
* Mostrar información adicional al seleccionar un personaje.
* Indicador de carga mientras se consulta la API.
* Manejo básico de errores.

## Evidencia del uso de useState

Se utilizó `useState` para manejar los estados de la aplicación, por ejemplo:

```jsx
const [characters, setCharacters] = useState([])
const [search, setSearch] = useState('')
const [status, setStatus] = useState('')
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
const [selectedCharacter, setSelectedCharacter] = useState(null)
```

Con estos estados se controla la lista de personajes, la búsqueda, el filtro, la carga de datos, los errores y el personaje seleccionado.

## Evidencia del uso de useEffect

Se utilizó `useEffect` para ejecutar la consulta a la API cuando la aplicación se carga y cuando cambian los filtros de búsqueda.

```jsx
useEffect(() => {
  fetchCharacters()
}, [search, status])
```

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Luego abrir en el navegador:

```text
http://localhost:5173
```

## Conclusiones personales

Durante el desarrollo de este taller aprendí a consumir una API REST desde React utilizando `fetch`, además de manejar estados con `useState` y ejecutar efectos secundarios con `useEffect`. También comprendí la importancia de dividir la aplicación en componentes y mantener una estructura ordenada del proyecto.

Considero que este ejercicio fue útil para reforzar los conceptos básicos de React y entender cómo se obtiene y muestra información dinámica desde un servicio externo.
