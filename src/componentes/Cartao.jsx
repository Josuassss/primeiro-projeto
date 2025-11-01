import React from "react"


function Cartao(props){
    return (
        <div>
            <img src={props.imagem} alt="" />
            <h1>{props.nome}</h1>
            <p>Idade: {props.idade}</p>
            <p>Profissao: {props.profissao}</p>
        </div>
    )
}

export default Cartao;