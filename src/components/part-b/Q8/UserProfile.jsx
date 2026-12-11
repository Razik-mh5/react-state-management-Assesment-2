
import { useState } from "react";
import "./UserProfile.css";

// Child Component
function UserProfile({ user }) {
    return (
        <div className="user-card">
            <h3>Child Component</h3>

            <p>User Name: {user.name}</p>

            <p>Email: {user.email}</p>
        </div>
    );
}

// Parent Component
function UserPage() {

    const [user, setUser] = useState({
        name: "Razik",
        email: "razik@gmail.com"
    });

    const updateUser = (e) => {
        setUser({
            ...user,
            name: e.target.value
        });
    };

    return (
        <div className="user-page">

            <h2>Q8 - Props vs useState</h2>

            <div className="input-section">
                <h3>Parent Component</h3>

                <label>Update User Name:</label>

                <input
                    type="text"
                    value={user.name}
                    onChange={updateUser}
                    placeholder="Enter user name"
                />
            </div>

            <UserProfile user={user} />

        </div>
    );
}

export default UserPage;
