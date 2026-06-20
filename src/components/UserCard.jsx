import { Link } from "react-router-dom";

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const UserCard = ({ user }) => {
  return (
    <div className="w-72 bg-white rounded-2xl p-5 shadow-lg text-center hover:shadow-xl transition">
      {/* Avatar */}
      <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-indigo-600 text-white text-lg font-bold mb-3">
        {getInitials(user.name)}
      </div>

      {/* Name */}
      <h3 className="text-lg font-semibold">{user.name}</h3>
      <p className="text-gray-500 text-sm mb-3">@{user.username}</p>

      {/* Info */}
      <div className="text-left text-sm text-gray-700 space-y-1">
        <p>📧 {user.email}</p>
        <p>📞 {user.phone}</p>
        <p>🌐 {user.website}</p>
        <p>🏢 {user.company?.name}</p>
        <p>📍 {user.address?.city}</p>
      </div>

      {/* Button */}
      <Link
        to={`/detail/${user.id}`}
        className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl transition"
      >
        View Profile
      </Link>
    </div>
  );
};

export default UserCard;
