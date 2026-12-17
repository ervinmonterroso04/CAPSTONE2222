import { Route, Routes } from "react-router";
import Layout from "./layout/Layout";
import NotFound from "./layout/NotFound";
import Login from "./auth/Login";
import Register from "./auth/Register";
import RequireAuth from "./auth/RequireAuth";
import Home from "./recipes/Home";
import RecipeDetail from "./recipes/RecipeDetail";
import RecipeForm from "./recipes/RecipeForm";
import Profile from "./users/Profile";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recipes/:id" element={<RecipeDetail />} />
        <Route path="/users/:id" element={<Profile />} />
        <Route element={<RequireAuth />}>
          <Route path="/recipes/new" element={<RecipeForm />} />
          <Route path="/recipes/:id/edit" element={<RecipeForm />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
