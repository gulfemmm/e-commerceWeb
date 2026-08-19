import App from "../component/App";
import HomePage from "../pages/HomePages";
import AboutPage from "../pages/AboutPages ";
import ContactPage from "../pages/ContactPages";
import CatalogPage from "../pages/catalog/CataloPage";
import ProductDetailsPage from "../pages/catalog/ProductDetails";
import { createBrowserRouter } from "react-router";
import ShoppingCartPage from "../pages/cart/ShoppingCartPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "catalog", element: <CatalogPage /> },
      { path: "cart", element: <ShoppingCartPage /> },
      { path: "catalog/:id", element: <ProductDetailsPage /> },


    ],
  },
]);