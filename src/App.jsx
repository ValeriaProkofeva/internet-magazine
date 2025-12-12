import './App.css'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import CardsPage from './components/pages/CardsPage/CardsPage'
import HomePage from './components/pages/HomePage/HomePage'

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<HomePage/>}></Route>
      <Route path="/CardsPage" element={<CardsPage/>}></Route>
    </Routes>
    </>
  )
}

export default App
