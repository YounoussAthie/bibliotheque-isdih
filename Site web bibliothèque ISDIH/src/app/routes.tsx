import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Home from "./components/Home";
import About from "./components/About";
import Catalog from "./components/Catalog";
import Resources from "./components/Resources";
import News from "./components/News";
import Contact from "./components/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "catalog", Component: Catalog },
      { path: "resources", Component: Resources },
      { path: "news", Component: News },
      { path: "contact", Component: Contact },
    ],
  },
]);
