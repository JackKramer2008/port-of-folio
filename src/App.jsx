
import {HashRouter, Routes, Route} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Resume from './pages/Resume'
import Work from './pages/Work'
import Home from './pages/Home'
import './index.css'

function App() {

return (
  <div>
  <HashRouter>
  <Header />
  <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/resume" element={<Resume />} />
  </Routes>
  <Footer />
  </HashRouter>

  </div>
)
}




export default App
