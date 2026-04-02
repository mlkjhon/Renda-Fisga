import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Calculadora from './pages/calculadora'
import Sobre from './pages/sobre'

function App() {
  return (
    //{/*browserRouter habilita o sistema de navegação por rotas*/}
    <BrowserRouter>
      <Navbar />

    {/*area de conteudo principal*/}
<main className='conteudo-principal'>
    <Routes>
      <Route path='/' element={<Calculadora />} />
      <Route path='/sobre' element={<Sobre />} />
    </Routes>
</main>
    </BrowserRouter>
  )
}

export default App;