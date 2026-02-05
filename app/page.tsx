'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'

// Función para obtener lista de Pokémon
async function getPokemonList() {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=12')
  const data = await res.json()
  
  // Obtener detalles de cada Pokémon
  const pokemonDetails = await Promise.all(
    data.results.map(async (pokemon: any) => {
      const id = pokemon.url.split('/')[6]
      const details = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      return details.json()
    })
  )
  
  return pokemonDetails
}

export default function HomePage() {
  const [pokemons, setPokemons] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Cargar pokémon al montar el componente
  useEffect(() => {
    getPokemonList().then(data => {
      setPokemons(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-800 mb-4">Cargando Pokédex...</div>
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 mx-auto"></div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Tarjetas de Pokémon - Responsivo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pokemons.map((pokemon: any) => (
            <Link
              key={pokemon.id}
              href={`/pokemon/${pokemon.id}`}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105"
            >
              {/* Imagen del Pokémon */}
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 sm:p-8">
                <div className="relative w-full h-48 sm:h-56">
                  <Image
                    src={pokemon.sprites.other['official-artwork'].front_default}
                    alt={pokemon.name}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
              </div>

              {/* Nombre */}
              <div className="p-4 sm:p-6 text-center">
                <h2 className="text-2xl sm:text-3xl font-bold capitalize text-gray-800">
                  {pokemon.name}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}