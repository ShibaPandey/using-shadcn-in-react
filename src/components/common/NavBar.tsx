import { navMenu } from "@/constants/menu";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      {navMenu.map(({ label, route }) => (
        <li className="flex items-center gap-6 text-sm text-black dark:text-white transition hover:text-gray-500">
          <Link to={route}>{label}</Link>
        </li>
      ))}
    </>
  );
};

export default NavBar;
