import "./App.css";
// Importando o outlet, do REA
import { Outlet } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0)

  return (
     <div className="App d-flex">
      <Container className="text-center">
        <Outlet />
      </Container>
    </div>
  )
}

export default App
