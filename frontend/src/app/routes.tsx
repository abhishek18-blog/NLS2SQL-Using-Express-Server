import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { MainApp } from "./components/MainApp";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Toaster } from "sonner";

function Root() {
  return (
    <>
      <Toaster position="top-right" theme="system" />
      <Outlet />
    </>
  );
}

function ProtectedRoute() {
  const token = localStorage.getItem("auth-token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <MainApp />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: ProtectedRoute },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
    ],
  },
]);
