import React, { useState } from "react";
import "./UserCard.css"; // ✅ CSS for styling

function UserCard() {
  const [user, setUser] = useState({
    name: "",
    age: "",
    bio: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="app-background">
      <div className="container">
        <h2 className="title">✨ User Profile Card ✨</h2>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="form">
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={user.name}
              onChange={handleChange}
              className="input"
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              value={user.age}
              onChange={handleChange}
              className="input"
              required
            />
            <textarea
              name="bio"
              placeholder="Write something about yourself..."
              value={user.bio}
              onChange={handleChange}
              className="textarea"
              required
            ></textarea>

            <button type="submit" className="btn">
              Show Profile
            </button>
          </form>
        ) : (
          <div className="card">
            <img
              src={`https://api.dicebear.com/9.x/initials/svg?seed=${user.name}`}
              alt="avatar"
              className="avatar"
            />
            <h3>{user.name}</h3>
            <p>Age: {user.age}</p>
            <p>{user.bio}</p>
            <button onClick={() => setSubmitted(false)} className="btn">
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserCard;
