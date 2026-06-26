import { createBrowserRouter } from "react-router";
import Dashboard from "../pages/Dashboard/Dashboard";
import MoviesList from "../pages/MoviesList/MoviesList";
import App from "../App";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/movies",
    element: <MoviesList />,
  },
]);
