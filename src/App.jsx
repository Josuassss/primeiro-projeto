import Cartao from "./componentes/Cartao.jsx"
import Contador from "./componentes/Contador.jsx"
import "./App.css"

function App(){
  return(
    <div>
      <h1>Esse é o meu Site</h1>

      <Contador/>

      <Cartao nome= "garanhao" profissao= "ator..." imagem="https://cdn.pixabay.com/photo/2015/03/03/20/42/man-657869_1280.jpg" />

    </div>
  )
}

export default App