import { Outlet } from 'react-router-dom'
import './App.css'

//components
import NavBar from './components/NavBar'

import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {


  return (
    <div className='App'>
      <ToastContainer></ToastContainer>
      <NavBar></NavBar>

      <Outlet></Outlet>

    </div>
  )
}

export default App
