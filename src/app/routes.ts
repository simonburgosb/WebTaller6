import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./pages/Home";
import Maxilibro from "./pages/Maxilibro";
import MapaDeMemorias from "./pages/MapaDeMemorias";
import Chismografo from "./pages/Chismografo";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "experiencias/maxilibro", Component: Maxilibro },
      { path: "experiencias/mapa-de-memorias", Component: MapaDeMemorias },
      { path: "experiencias/chismografo", Component: Chismografo },
      { path: "*", Component: NotFound },
    ],
  },
]);
