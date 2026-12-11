
import {
    createContext,
    useContext,
    useState,
    useMemo,
    useCallback
} from "react";

import "./UserContext.css";

// 1. Create Context
const UserContext = createContext(null);

// 2. Custom Context Hook
function useUser() {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error(
            "useUser must be used inside UserProvider"
        );
    }

    return context;
}

// 3. Context Provider
function UserProvider({ children }) {

    const [user, setUser] = useState({
        name: "Razik",
        email: "razik@gmail.com"
    });

    // Memoize function
    const updateUser = useCallback((newName) => {
        setUser((prevUser) => ({
            ...prevUser,
            name: newName
        }));
    }, []);

    // Memoize Provider value
    const value = useMemo(() => ({
        user,
        updateUser
    }), [user, updateUser]);

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

// 4. Consumer Component
function UserProfile() {

    const { user, updateUser } = useUser();

    return (
        <div className="context-profile">

            <h3>User Profile</h3>

            <p>Name: {user.name}</p>

            <p>Email: {user.email}</p>

            <button onClick={() => updateUser("Mohammed")}>
                Update User
            </button>

        </div>
    );
}

// 5. Main Q10 Component
function ContextDemo() {
    return (
        <UserProvider>
            <div className="context-page">

                <h2>Q10 - Context API Optimization</h2>

                <UserProfile />

            </div>
        </UserProvider>
    );
}

export default ContextDemo;
