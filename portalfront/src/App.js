import React, { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LoginPage from "./pages/LoginPage";
import Menu from "./pages/Menu";
import Header from "./components/Header";
import Footer from "./components/Footer";
import VisitasEscaneo from "./pages/visitasEscaneo";
import VisitasManual from "./pages/visitasManual";
import ConfirmationPage from "./pages/confirmationPage"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(
    localStorage.getItem("userType") || ""
  );
  const { i18n } = useTranslation();

  const handleUserChange = (newUser) => {
    setUserType(newUser);
    localStorage.setItem("userType", newUser);
  };

  async function isAuth() {
    if (!userType) return;
    try {
      const response = await axios.post(
        userType === "admin"
          ? "http://localhost:4000/authAdmin/is-verify"
          : "http://localhost:4000/authJanitor/is-verify",
        null,
        {
          headers: { token: localStorage.token },
        }
      );
      const parseRes = response.data;
      setIsAuthenticated(parseRes);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    isAuth();
  }, [userType]);
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="container">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/menu" />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/menu" />
              ) : (
                <LoginPage
                  setIsAuthenticated={setIsAuthenticated}
                  onUserChange={handleUserChange}
                  changeLanguage={changeLanguage}
                />
              )
            }
          />
          <Route
            path="/menu"
            element={
              isAuthenticated ? (
                <>
                  <Header
                    setIsAuthenticated={setIsAuthenticated}
                    changeLanguage={changeLanguage}
                  />
                  <Menu userType={userType} changeLanguage={changeLanguage} />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/visitasEscaneo"
            element={
              isAuthenticated ? (
                <>
                  <Header
                    setIsAuthenticated={setIsAuthenticated}
                    changeLanguage={changeLanguage}
                  />
                  <VisitasEscaneo />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/visitasManual"
            element={
              isAuthenticated ? (
                <>
                  <Header
                    setIsAuthenticated={setIsAuthenticated}
                    changeLanguage={changeLanguage}
                  />
                  <VisitasManual />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/confirmationPage"
            element={
              isAuthenticated ? (
                <>
                  <Header
                    setIsAuthenticated={setIsAuthenticated}
                    changeLanguage={changeLanguage}
                  />
                  <ConfirmationPage />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </BrowserRouter>
      {isAuthenticated && <Footer />}
    </div>
  );
}

export default App;
