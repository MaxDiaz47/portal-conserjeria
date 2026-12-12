import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

export const useUserType = () => {
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const getUserTypeFromToken = () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const decoded = jwtDecode(token);
          setUserType(decoded.userType);
        } catch (error) {
          console.error("Error decoding token:", error);
          setUserType(null);
        }
      }
    };

    getUserTypeFromToken();

    const handleStorageChange = (event) => {
      if (event.key === "token") {
        getUserTypeFromToken();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return userType;
};
