import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home/Home";
import Articles from "../pages/Articles/Articles";
import Login from "../pages/Login/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "dashboard/home",
        element: <Home />,
      },
      {
        path: "dashboard/articles",
        element: <Articles />,
      },
    ],
  },
]);

export default router;
