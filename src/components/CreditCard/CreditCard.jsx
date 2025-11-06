import React from "react";
import logoVisa from "../../assets/visa.webp";
import logoMaster from "../../assets/master.png";
import { CreditCardContainer } from "./CreditCard.styles";

const CreditCard = ({ brand }) => {
  const logoToRender = brand === "VISA" ? logoVisa : logoMaster;
  const numberCard =
    brand === "VISA" ? "**** **** **** 1434" : "**** **** **** 5678";
  return (
    <CreditCardContainer>
      <div>
        <img
          src={logoToRender}
          alt={`${brand} logo`}
          style={{ width: "55px", height: "45px" }}
        />
      </div>
      <div>{numberCard}</div>
    </CreditCardContainer>
  );
};

export default CreditCard;
