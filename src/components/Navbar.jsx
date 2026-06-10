import MyLogo from "../assets/react.svg";

const Navbar = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
      {/* Logo */}
      <img src={MyLogo} alt="" />

      {/* Menu */}
      <div className="flex gap-6 text-gray-700 font-medium">
        <a href="#" className="hover:text-indigo-600">
          Home
        </a>
        <a href="#" className="hover:text-indigo-600">
          Products
        </a>
        <a href="#" className="hover:text-indigo-600">
          Users
        </a>
      </div>

      {/* Button */}
      <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
        Login
      </button>
    </div>
  );
};

export default Navbar;
