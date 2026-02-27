import { Route, Routes } from "react-router-dom"
import Dashboard from "./components/Dashboard"
import Layout from "./layout/Layout"

function App() {

  return (
    <>
    <Layout/>
    <Routes>
      <Route path="/" element={<Dashboard/>}/>
    </Routes>
    </>
  )
}

export default App
