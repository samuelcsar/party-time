import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter, RouterProvider } from "react-router-dom"

//pages
import Home from "./routes/Home.jsx"
import CreateParty from './routes/CreateParty.jsx'
import Party from './routes/Party.jsx'
import EditParty from './routes/EditParty.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path: "/party/new",
        element: <CreateParty></CreateParty>
      },
      {
        path: "/party/:id",
        element: <Party></Party>
      },
      {
        path: "/party/edit/:id",
        element: <EditParty></EditParty>
      },
    ]
  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
