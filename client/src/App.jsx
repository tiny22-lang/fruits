
import './App.css'

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import ShowFruits from './components/ShowFruits'
import AddFruit from './components/AddFruit'
import NavBarLink from './components/NavBarLink'
import FruitDetail from './components/FruitDetail'
import UpdateFruit from './components/UpdateFruit'

function App() {
  

  return (
    <>
      <Router>
        <NavBarLink />
        <Routes>

            <Route path='/' element={<ShowFruits />} />
            <Route path='/addFruit' element={<AddFruit />} />
            <Route path='/:id/' element={<FruitDetail />} />
            <Route path='/:id/' element={<FruitDetail />} />
            <Route path="/:id/update" element={<UpdateFruit />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
