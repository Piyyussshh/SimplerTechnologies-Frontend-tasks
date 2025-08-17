import React from "react";
import Navbar from "./components/Navbar";
import Signup from "./pages/Signup";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div>
      <Navbar />
      <Signup />
      <h2 style={{ textAlign: "center", marginTop: "30px" }}>User Card Demo</h2>
      <UserCard name="Piyush Jaiswal" email="piyush@example.com" />
    </div>
  );
}

export default App;
