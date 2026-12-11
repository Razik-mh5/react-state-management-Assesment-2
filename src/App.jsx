
import ProductDetails from "./components/part-b/Q6/ProductDetails";
import CartPage from "./components/part-b/Q7/CartPage";
import UserPage from "./components/part-b/Q8/UserProfile";
import TanStackExplanation from "./components/part-b/Q9/TanStackExplanation";
import ContextDemo from "./components/part-b/Q10/UserContext";

import "./App.css";

function App() {
  return (
    <div className="app">

      <header className="app-header">
        <h1>React State Management</h1>
        <p>Intern Assessment 2 - Part B </p>
      </header>

      <main>
        <ProductDetails />
        <CartPage />
        <UserPage />
        <TanStackExplanation />
        <ContextDemo />
      </main>

    </div>
  );
}

export default App;
