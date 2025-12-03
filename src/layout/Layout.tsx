import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <div className="sticky top-0">
        <Header />
      </div>
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
