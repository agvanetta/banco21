import React from "react";
import Sidesheet from "../../containers/Sidesheet/Sidesheet";
import { DashContainer, HomeSection, MainContainer } from "../Main/Main.styles";
import Header from "../../containers/Header/Header";
import RemuneratedAccountDetail from "../../containers/RemuneratedAccountDetail/RemuneratedAccountDetail";

const RemuneratedAccount = ({
  setIsLogin,
  setRemuneratedAccountIsActive,
  remuneratedAccountIsActive,
  setModalInfoIsActive,
}) => {
  return (
    <MainContainer>
      <div>
        <Sidesheet
          setIsLogin={setIsLogin}
          remuneratedAccountIsActive={remuneratedAccountIsActive}
        />
      </div>
      <HomeSection>
        <Header />
        <DashContainer>
          <RemuneratedAccountDetail
            setRemuneratedAccountIsActive={setRemuneratedAccountIsActive}
            setModalInfoIsActive={setModalInfoIsActive}
          ></RemuneratedAccountDetail>
        </DashContainer>
      </HomeSection>
    </MainContainer>
  );
};

export default RemuneratedAccount;
