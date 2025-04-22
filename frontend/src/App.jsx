import { Home, Hardwares, Licenses, Assets, 
  Softwares, Login, Asset, IncidentsAndMaintenances,
  AddIncidentsMaintenances, EditIncidentsMaintenances
} from "./pages/index.jsx";
import { Navbar, Footer, Menu, Add } from "./components/index.jsx";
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
        { path: "/assets", element: <Assets /> },
        { path: "/softwares", element: <Softwares /> },
        { path: "/hardwares", element: <Hardwares /> },
        { path: "/licenses", element: <Licenses /> },
        { path: "/assets/:id", element: <Asset /> },
        { path: "/add", element: <Add />},
        { path: "/incidents-maintenances", element: <IncidentsAndMaintenances /> },
        { path: "/incidents-maintenances/add", element: <AddIncidentsMaintenances /> },
        { path: "/incidents-maintenances/edit/:id", element: <EditIncidentsMaintenances /> },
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
