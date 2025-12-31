import './App.css'
import Menu from './components/Menu.jsx'
import CanvasComp from './components/canvas/CanvasComp.jsx'

function App() {

  return (
    <>
      <h2>Canvas App</h2>
      <div style={{ display: "flex", height: "100vh" }}>
      <Menu />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <CanvasComp />
        </div>
      </div>
    </>
  )
}

export default App
