import { privecyMenu } from "@/constants/menu";
import { Link } from "react-router-dom";

const FooterBar = () => {
  return (
    <>
      <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 text-sm mb-4 md:mb-0">
          © 2025 Company. All rights reserved.
        </p>
        <div className="flex space-x-6">
          {privecyMenu.map(({ label, route }) => (
            <Link
              to={route}
              className="text-gray-500 hover:text-white text-sm transition"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default FooterBar;
