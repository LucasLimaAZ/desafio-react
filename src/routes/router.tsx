import { createBrowserRouter } from "react-router";
import Dashboard from "../pages/Dashboard/Dashboard";
import MovieList from "../pages/MoviesList/MoviesList";
import Container from "../shared/components/Container/Container";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Container>
        <Dashboard />
      </Container>
    ),
  },
  {
    path: "/list",
    element: (
      <Container>
        <MovieList />
      </Container>
    ),
  },
]);

export default router;
