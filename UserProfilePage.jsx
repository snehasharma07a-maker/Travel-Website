import React from 'react'
import AccountNav from '../AccountNav'
import { useContext, useState } from "react";
import { UserContext } from "../UserContext";


function UserProfilePage() {
    const { ready, user,setUserId } = useContext(UserContext);
    const [redirect, setRedirect] = useState(null);
    console.log(user);

    // Logout function
    async function logout() {
        try {
            await axios.post('/logout');
            
            // setRedirect('/'); // Redirect to homepage after logout
            // setUserId(null);
            window.location.href = '/';
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    // Handle loading and unauthorized access
    if (!ready) {
        return <div className="flex items-center justify-center h-screen text-lg font-semibold text-gray-500">Loading...</div>;
    }
    if (ready && !user && !redirect) {
        return <Navigate to={'/login'} />;
    }
    if (redirect) {
        return <Navigate to={redirect} />;
    }
  return (
    <div>
        <AccountNav/>
        <div className="p-4">
            {/* Responsive Title */}
            <h1 className="text-3xl font-bold text-center my-6 text-primary md:text-4xl lg:text-5xl">
                Welcome, {user.data.name}!
            </h1>
        </div>
        <div className="text-center max-w-lg mx-auto mt-8 p-6 bg-gray-50 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Profile Information</h2>
        
        {/* Profile Image */}
        <div className="flex justify-center mb-4">
            <img
                src="https://mrwallpaper.com/images/thumbnail/angel-default-pfp-a1ur2igijuw6g02n.webp" 
                alt="Profile"
                className="w-32 h-32 object-cover rounded-full border-4 border-primary shadow-lg hover:scale-105 transition-transform duration-300"
            />
        </div>
        
        
        {/* User Info */}
        <p className="text-gray-700 text-lg">
            Logged in as <span className="font-bold underline">{user.data.name}</span> ({user.data.email})
        </p>
        
        {/* Logout Button */}
        <button
            onClick={logout}
            className="mt-6 px-6 py-2 bg-red-500 text-white font-semibold rounded-full shadow hover:bg-red-600 hover:scale-105 transition duration-300 ease-in-out"
        >
            Logout
        </button>
    </div>
    </div>
  )
}

export default UserProfilePage