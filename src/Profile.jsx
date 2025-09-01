// src/Profile.jsx
import React from 'react';

function Profile({ name = "Guest", age = "N/A", city = "Unknown" }) {
  return (
    <div className="bg-red-300 shadow-md rounded-lg p-6 w-80 text-center">
      <h2 className="text-2xl font-bold text-indigo-700 mb-2">{name}</h2>
      <p className="text-gray-700">Age: <span className="font-medium">{age}</span></p>
      <p className="text-gray-700">City: <span className="font-medium">{city}</span></p>
    </div>
  );
}

export default Profile;
