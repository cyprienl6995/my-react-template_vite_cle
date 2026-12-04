import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'

// Electron charge l'app depuis `file://`, où l'historique HTML5 (BrowserRouter)
// ne peut pas résoudre les routes. On bascule donc sur HashRouter dans Electron,
// et on garde BrowserRouter sur le web.
const isElectron = navigator.userAgent.includes('Electron')

function App() {
  const routes = (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )

  return isElectron ? (
    <HashRouter>{routes}</HashRouter>
  ) : (
    <BrowserRouter>{routes}</BrowserRouter>
  )
}

export default App
