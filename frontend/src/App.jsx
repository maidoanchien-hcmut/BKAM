import { Home, Hardwares, Licenses, Products, Softwares, Login, Product } from "./pages/index.jsx";
import { Navbar, Footer, Menu, Add, DataTable } from "./components/index.jsx";
import "./styles/index.scss";
import { RouterProvider, createBrowserRouter, Outlet } from "react-router";
function App() {
  const Layout = () => {
    return (
      <div className="main">
        <Navbar />
        <div className="container">
          <div className="menuContainer">
            <Menu />
          </div>
          <div className="contentContainer">
            <Outlet />
          </div>
        </div>
        <Footer />
      </div>
    );
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout/>,
      children: [
        { path: "/", element: <Home /> },
        { path: "/products", element: <Products /> },
        { path: "/softwares", element: <Softwares /> },
        { path: "/hardwares", element: <Hardwares /> },
        { path: "/licenses", element: <Licenses /> },
        { path: "/products/:id", element: <Product /> },
        { path: "/add", element: <Add />}
      ],
    },
    {
        path: "/login",
        element: <Login/>
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
