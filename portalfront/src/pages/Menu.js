import React from "react";
import DigitalClock from "../components/digitalClock";
import { useUserType } from "../components/userType";

const Menu = () => {
  const userType = useUserType();

  return (
    <div>
      <DigitalClock />
    </div>
  );
};

export default Menu;
