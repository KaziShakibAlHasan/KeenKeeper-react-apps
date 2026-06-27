import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Route, RouterProvider } from 'react-router'
import { router } from './Router/Router.jsx'
import FriendsProvider from './Component/Contex/FriendsProvider.jsx'
import { ToastContainer } from 'react-toastify'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FriendsProvider>
    <RouterProvider router={router}/>
     <ToastContainer />
      </FriendsProvider>  
  </StrictMode>,
)
