import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddPet from './components/AddPet'
import DeletePet from './components/DeletePet'
import SearchPet from './components/SearchPet'
import NavBar from './components/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewPets from './components/ViewPets'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    < BrowserRouter>
 
<Routes>
  <Route path="/" element={<ViewPets />} />
  <Route path="/add" element={<AddPet />} />
  <Route path="/search" element={<SearchPet />} />
  <Route path="/delete" element={<DeletePet />} />
</Routes>


 </BrowserRouter>

    </>
  )
}

export default App
