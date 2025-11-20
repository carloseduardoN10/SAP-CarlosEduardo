import { createBrowserRouter } from "react-router-dom";

import RotasProtegidas from "./pages/RotasProtegidas.jsx";
import PaginaErro from "./pages/PaginaErro.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";

const router = createBrowserRouter([
   {
    path: "/",
    element: <App />,
    errorElement: <PaginaErro />,
    children: [
      {
        index:true,
        element:<Login />
      },
      {
        path: "login",
        element: <Login />,
      }
    ],
  },
  {
    path: "/",
    element: <RotasProtegidas />,
    errorElement: <PaginaErro />,
    children: [
      {
        path: "home",
        element: <Home />,
     },

    ],
    },
]);
export default router;