
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import NavBar from './assets/components/NavBar'
import Hero from './assets/components/Hero'
import Footer from './assets/components/Footer'

import NewIn from './Pages/NewIn'
import Clothing from './Pages/Clothing'
import Jeans from './Pages/Jeans'
import Dresses from './Pages/Dresses'

function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <NewIn />
            </>
          }
        />

        <Route
          path="/clothing"
          element={<Clothing key="clothing" />}
        />

        <Route
          path="/jeans"
          element={<Jeans key="jeans" />}
        />

        <Route
          path="/dresses"
          element={<Dresses key="dresses" />}
        />
        
        <Route path="/new-in" element={<NewIn />} />
      </Routes>
      

      <Footer />
    </BrowserRouter>
  )
}

export default App
