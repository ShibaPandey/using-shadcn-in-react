import { Link } from "react-router-dom";

const Button = ({ type }: { type: string }) => {
  return (
    <>
      <Link
        className={`rounded-md px-5 py-2.5 text-sm font-medium  shadow 
            ${
              type === "LogIn"
                ? " bg-teal-600 text-white"
                : " bg-lime-400 text-black"
            }
    `}
        to="#"
      >
        {type}
      </Link>
    </>
  );
};

export default Button;
