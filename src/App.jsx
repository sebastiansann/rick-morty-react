import { useState, useEffect } from 'react'

function App() {
  // ===== ESTADOS =====
  const [characters, setCharacters] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  // ===== useEffect =====
  useEffect(() => {
    fetchCharacters()
  }, [search, status])

  // ===== Función para consultar la API =====
  const fetchCharacters = async () => {
    try {
      setLoading(true)
      setError('')

      let url = 'https://rickandmortyapi.com/api/character/?'

      if (search) {
        url += `name=${search}&`
      }

      if (status) {
        url += `status=${status}`
      }

      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('No se encontraron personajes')
      }

      const data = await response.json()
      setCharacters(data.results)
    } catch (err) {
      setCharacters([])
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      {/* Encabezado */}
      <div className="header">
        <h1>Rick and Morty App</h1>
        <p>Consumo de API REST utilizando React, useState y useEffect</p>
      </div>

      {/* Buscador y filtro */}
      <div className="controls">
        <input
          type="text"
          placeholder="Buscar personaje..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      {/* Cargando */}
      {loading && (
        <div className="loading">
          Cargando personajes...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="error">
          Error: {error}
        </div>
      )}

      {/* Tarjetas */}
      {!loading && !error && (
        <div className="grid">
          {characters.map((character) => (
            <div
              key={character.id}
              className="card"
              onClick={() => setSelectedCharacter(character)}
            >
              <img src={character.image} alt={character.name} />

              <div className="card-content">
                <h3>{character.name}</h3>
                <p>
                  <strong>Estado:</strong> {character.status}
                </p>
                <p>
                  <strong>Especie:</strong> {character.species}
                </p>
                <p>
                  <strong>Género:</strong> {character.gender}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Información adicional */}
      {selectedCharacter && (
        <div
          style={{
            marginTop: '30px',
            background: '#1e293b',
            padding: '20px',
            borderRadius: '15px'
          }}
        >
          <h2>Información adicional</h2>

          <div
            style={{
              display: 'flex',
              gap: '20px',
              flexWrap: 'wrap',
              marginTop: '15px'
            }}
          >
            <img
              src={selectedCharacter.image}
              alt={selectedCharacter.name}
              style={{ width: '200px', borderRadius: '12px' }}
            />

            <div>
              <h3>{selectedCharacter.name}</h3>
              <p>
                <strong>Estado:</strong> {selectedCharacter.status}
              </p>
              <p>
                <strong>Especie:</strong> {selectedCharacter.species}
              </p>
              <p>
                <strong>Género:</strong> {selectedCharacter.gender}
              </p>
              <p>
                <strong>Origen:</strong> {selectedCharacter.origin.name}
              </p>
              <p>
                <strong>Ubicación actual:</strong> {selectedCharacter.location.name}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App