import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './Page/Home.jsx';
import AddCoffee from './Page/AddCoffeeForm.jsx';
import UpdateCoffe from './Page/UpdateCoffe.jsx';
import MainRout from './Main-rouet.jsx/MainRout.jsx';
import AddCoffeeForm from './Page/AddCoffeeForm.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainRout/>,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/add-coffee",
        element: <AddCoffeeForm />
      },
      {
        path: "/update-coffee/:id",
        element: <UpdateCoffe />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
