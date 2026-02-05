import Link from 'next/link'
import Image from 'next/image'

interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  sprites: {
    other: {
      'official-artwork': {
        front_default: string
      }
    }
  }
  types: Array<{
    type: { name: string }
  }>
}

async function getPokemon(id: string) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    next: { revalidate: 3600 }
  })
  if (!res.ok) {
    return null
  }
  return res.json()
}

const typeColors: { [key: string]: string } = {
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  grass: 'bg-green-500',
  electric: 'bg-yellow-400',
  psychic: 'bg-pink-500',
  ice: 'bg-cyan-400',
  dragon: 'bg-purple-600',
  dark: 'bg-gray-800',
  fairy: 'bg-pink-300',
  normal: 'bg-gray-400',
  fighting: 'bg-red-700',
  flying: 'bg-indigo-400',
  poison: 'bg-purple-500',
  ground: 'bg-yellow-600',
  rock: 'bg-yellow-700',
  bug: 'bg-green-600',
  ghost: 'bg-purple-700',
  steel: 'bg-gray-500',
}

export default async function PokemonPage({
  params,
}: {
  params: { id: string }
}) {
  const pokemon: Pokemon | null = await getPokemon(params.id)

  if (!pokemon) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Pokémon no encontrado</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
            ← Volver al inicio
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Botón Volver */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold mb-6"
        >
          ← Volver
        </Link>

        {/* Card Principal */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header con Imagen */}
          <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-6 sm:p-8 lg:p-12">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              {/* Imagen */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64">
                <Image
                  src={pokemon.sprites.other['official-artwork'].front_default}
                  alt={pokemon.name}
                  fill
                  className="object-contain drop-shadow-2xl"
                  unoptimized
                />
              </div>

              {/* Info Básica */}
              <div className="text-center sm:text-left text-white">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold capitalize mb-4">
                  {pokemon.name}
                </h1>

                {/* Tipos */}
                <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
                  {pokemon.types.map((type, i) => (
                    <span
                      key={i}
                      className={`${typeColors[type.type.name] || 'bg-gray-400'} text-white px-4 py-2 rounded-full text-sm font-semibold capitalize`}
                    >
                      {type.type.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}