import { Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import HomePage from "./components/pages/HomePage";
import LoginView from "./components/auth/LoginView";
import { useEffect } from "react";
import IsTokenExpiration from "./components/auth/IsTokenExpiration";
const App = () => {
  return (
    <>
      <div className="container">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginView />} />
      </Routes>
      </div>
    </>
  );
}

export default App
