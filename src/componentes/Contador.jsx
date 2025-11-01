import React, { useState } from 'react'
import "./Contador.css"

let Contador = () => {
        let [numero, setNumero] = React.useState(0)
  
    return (
        <div className='Contador'>
            <h3>Contador: {numero} </h3>
            <button onClick={()=>{
                numero++ 
                setNumero(numero)
                }}>Clique aqui</button>
        </div>
 )
}
export default Contador;
