import MyLogo from "../assets/react.svg";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <div className="  px-4 flex items-center justify-between h-16 shadow-2xl ">
        {/* Logo */}
        <img src={MyLogo} alt="" />

        {/* Menu */}
        <div className="flex gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-indigo-600">
            Home
          </Link>
          <Link to="/contanct" className="hover:text-indigo-600">
            Products
          </Link>
          <Link to="/users" className="hover:text-indigo-600">
            Users
          </Link>
          <Link to="/about" className="hover:text-indigo-600">
            Posts
          </Link>
        </div>

        {/* Button */}
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
          <Link to="admin/">Login</Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
