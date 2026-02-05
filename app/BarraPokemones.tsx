'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const SelecionPokemon = [
  { id: 1, name: 'Bulbasaur' },
  { id: 4, name: 'Charmander' },
  { id: 7, name: 'Squirtle' },
  { id: 25, name: 'Pikachu' },
  { id: 6, name: 'Charizard' },
  { id: 94, name: 'Gengar' },
  { id: 150, name: 'Mewtwo' },
  { id: 143, name: 'Snorlax' },
]

export default function BarraPokemones() {
  const router = useRouter()
  const [selectedId, setSelectedId] = useState('')

  const handlePokemonSelector = (value: string) => {
    setSelectedId(value)
    if (value) {
      router.push(`/pokemon/${value}`)
    }
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Pokédex
          </h1>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <select
              value={selectedId}
              onChange={(e) => handlePokemonSelector(e.target.value)}
              className="border-2 border-gray-300 rounded-lg px-4 py-2 w-full sm:w-64 focus:border-blue-500 focus:outline-none font-semibold text-gray-700 cursor-pointer"
            >
              <option value="">Selecciona un Pokémon</option>
              {SelecionPokemon.map((pokemon) => (
                <option key={pokemon.id} value={pokemon.id}>
                  {pokemon.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  )
}