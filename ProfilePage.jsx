import { useContext, useState } from "react";
import { UserContext } from "../UserContext.jsx";
import { Link, Navigate, useParams } from "react-router-dom";
import axios from "axios";
import PlacesPage from "./PlacesPage";
import AccountNav from "../AccountNav";

export default function ProfilePage() {
  const [redirect, setRedirect] = useState(null);
  const { ready, user, setUser } = useContext(UserContext);
  let { subpage } = useParams();
  if (subpage === undefined) {
    subpage = "profile";
  }

  async function logout() {
    await axios.post("/logout");
    setRedirect("/");
    setUser(null);
  }

  if (!ready) {
    return (
      <div className="flex items-center justify-center h-screen text-lg font-semibold text-gray-500">
        Loading...
      </div>
    );
  }

  if (ready && !user && !redirect) {
    return <Navigate to={"/login"} />;
  }

  if (redirect) {
    return <Navigate to={redirect} />;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <AccountNav />
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
            {subpage === "profile" ? "Your Profile" : "Your Places"}
          </h1>
          {subpage === "profile" && (
            <div className="text-center">
              <img
                src="https://mrwallpaper.com/images/thumbnail/angel-default-pfp-a1ur2igijuw6g02n.webp"
                alt="Profile"
                className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-primary shadow-lg hover:scale-105 transition-transform duration-300"
              />
              <p className="text-lg text-gray-700 mb-2">
                <strong>Name:</strong> {user.name}
              </p>
              <p className="text-lg text-gray-700 mb-4">
                <strong>Email:</strong> {user.email}
              </p>
              <button
                onClick={logout}
                className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-600 hover:scale-105 transition-transform duration-300"
              >
                Logout
              </button>
            </div>
          )}
          {subpage === "places" && <PlacesPage />}
        </div>
      </div>
    </div>
  );
}
