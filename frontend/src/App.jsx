import { RouterProvider } from "react-router"
import  router  from "./routes/app.routes"
import "./features/shared/styles/global.scss"
import './features/shared/styles/button.scss'

function App() {


  return (
    <>
    
    <RouterProvider router={router} /> 
       </>
  )
}

export default App
