import React from "react";
import Sidesheet from "../../containers/Sidesheet/Sidesheet";
import Header from "../../containers/Header/Header";
import Dashboard from "../../containers/Dashboard/Dashboard";
import { MainContainer, HomeSection, DashContainer } from "./Main.styles";

const Main = ({
  setIsLogin,
  setRemuneratedAccountIsActive,
  remuneratedAccountIsActive,
  setModalInfoIsActive,
  modalInfoIsActive,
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
          <Dashboard
            remuneratedAccountIsActive={remuneratedAccountIsActive}
            setRemuneratedAccountIsActive={setRemuneratedAccountIsActive}
            setModalInfoIsActive={setModalInfoIsActive}
            modalInfoIsActive={modalInfoIsActive}
          />
        </DashContainer>
      </HomeSection>
    </MainContainer>
  );
};

export default Main;
