import { useContext, useEffect } from "react";
import { AuthContext } from "../context/Authcontext";
import { useNavigate } from "react-router-dom";
import { FaUserSecret } from 'react-icons/fa6';
import { FaUserAltSlash } from 'react-icons/fa';


function Profile() {
  const { user, profile, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      profile();
    }
  }, []);

  if (!user) {
    return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-400 via-pink-500 to-purple-600 px-6 py-12">
      <div className="bg-white bg-opacity-90 backdrop-blur-md shadow-xl rounded-xl p-8 sm:p-10 max-w-md w-full">
        <div className="flex flex-col items-center">
          <FaUserAltSlash className="text-red-500 text-6xl mb-4" />
          <h1 className="text-2xl font-semibold text-gray-800 mb-2">
            User Not Logged In
          </h1>
          <p className="text-gray-600 text-sm text-center mb-6">
            You need to be logged in to access this page.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-6 rounded-lg transition duration-200"
          >
            Go to Login
          </button>
        </div>
      </div>
    </div>
  );

  }

 return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-200 bg-opacity-60 px-4 py-10">
      <div className="bg-gradient-to-r  from-green-200 to-blue-700 bg-opacity-90 backdrop-blur-sm shadow-2xl rounded-3xl p-8 sm:p-10 max-w-md w-full">
        <div className="flex flex-col items-center">
          <FaUserSecret className="text-purple-600 text-6xl mb-4" />
          <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
            Profile Page
          </h1>
        </div>

        <div className="space-y-4 text-gray-700 text-lg">
          <p>
            <span className="font-semibold">Name:</span> {user.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg shadow-lg transition duration-300"
          >
            Logout
          </button>
          <button
            onClick={() => navigate("/product")}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg shadow-lg transition duration-300"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
