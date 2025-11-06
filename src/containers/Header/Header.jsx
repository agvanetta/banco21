import React from "react";
import { HeaderContainer } from "./Header.styles";
import logo from "../../assets/21_logo.jpeg";

const Header = () => {
  return (
    <HeaderContainer>
      <img src={logo} alt="Banco21 Logo" />
    </HeaderContainer>
  );
};

export default Header;
