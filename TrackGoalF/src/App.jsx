import Login from './Components/Login/Login'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import './App.css'
import Home from './Components/Home/Home'
function App() {

  return(
    <Router>
      <Routes>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/dashboard" element={<Home/>}></Route>
      </Routes>
    </Router>
  )
}

export default App
