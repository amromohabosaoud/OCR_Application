import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Description from './components/Description'
import TransformerFlow from './components/TransformerFlow'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <div id="description">
        <Description />
      </div>
      <div id="pipeline">
        <TransformerFlow />
      </div>
    </>
  )
}

export default App
