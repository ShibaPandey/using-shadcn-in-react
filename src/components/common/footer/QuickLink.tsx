import { footerMenu } from "@/constants/menu";
import { Link } from "react-router-dom";

const QuickLink = () => {
  return (
    <>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Quick Links</h3>
        <ul className="space-y-2">
          {footerMenu.map(({ label, route }) => (
            <li className="text-primary">
              <Link to={route}> {label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default QuickLink;
