import { serviceMenu } from "@/constants/menu";
import { Link } from "react-router-dom";

const Service = () => {
  return (
    <>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Services</h3>
        <ul className="space-y-2">
          {serviceMenu.map(({ label, route }) => (
            <li className="text-pirmary">
              <Link to={route}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Service;
