import { createBrowserRouter } from "react-router";
import Dashboard from "../pages/Dashboard/Dashboard";
import MoviesList from "../pages/MoviesList/MoviesList";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/list",
    element: <MoviesList />,
  },
]);
