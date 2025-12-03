import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Layout from "../layout/Layout";
import About from "../pages/About";
import BathRoom from "../pages/BathRoom";
import BedRoom from "../pages/BedRoom";
import Garden from "../pages/Garden";
import Kitchen from "../pages/Kitchen";
import LivingRoom from "../pages/LivingRoom";
import Home from "../pages/Home";

const Routes = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="bathroom" element={<BathRoom />} />
        <Route path="bedroom" element={<BedRoom />} />
        <Route path="garden" element={<Garden />} />
        <Route path="kitchen" element={<Kitchen />} />
        <Route path="livingroom" element={<LivingRoom />} />
      </Route>
    )
  );
  return <RouterProvider router={router} />;
};

export default Routes;
