import React from 'react'
import Saludo from './ejemplos/Saludo'
import MatematicasMagicas from './ejemplos/MatematicasMagicas'
import TarjetaUsuario from './ejemplos/TarjetaUsuario'
import BotonLike from './ejemplos/BotonLike'
import PostConEfecto from './ejemplos/PostConEfecto'
const App = () => {
  return (
    <div>
    <Saludo/>
    <MatematicasMagicas/>
    
      <h1>Lista de jugadores</h1>
      <TarjetaUsuario nombre="Lucia" juegoFavorito="Valorant"/>
      <TarjetaUsuario nombre="Marcos" juegoFavorito="Minecraft"/>
      <TarjetaUsuario nombre="Sofia" juegoFavorito="Elden Ring"/>
    <BotonLike/>
    <PostConEfecto/>
    </div>
  )
}
export default App