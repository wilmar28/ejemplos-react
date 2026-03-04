import React from 'react'

const TarjetaUsuario = (props) => {
  return (
    <div style={{border: '2px solid black', padding: '10px', margin: '10px'}}>
        <h3>Jugador: {props.nombre}</h3>
        <p>Juego favorito: {props.juegoFavorito}</p>
    </div>
  )
}

export default TarjetaUsuario