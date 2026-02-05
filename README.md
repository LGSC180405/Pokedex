# Catalogo de Pokemon - Next.js

Este proyecto utiliza la **PokéAPI** para mostrar información de Pokémon.  
El código funciona mediante un **selector desplegable (barra)** donde eliges un Pokémon por su **ID**, y automáticamente se navega a la ruta dinámica correspondiente (`/pokemon/[id]`) para ver sus detalles.

## Tecnologías
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- PokéAPI

## Funcionamiento
- La página principal tiene una **barra desplegable** con varios Pokémon.
- Al seleccionar un Pokémon, se usa su **ID** para redirigir a `/pokemon/[id]` pero en la barra de selecion esta cargado por sus nombres.
- En esa ruta se muestran los datos obtenidos en tiempo real desde la PokéAPI.

## Despliegue
El proyecto está pensado para desplegarse en **Vercel**.  
