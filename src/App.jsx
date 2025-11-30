import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Main from "./pages/Main/Main";
import RemuneratedAccount from "./pages/RemuneratedAccount/RemuneratedAccount";

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [remuneratedAccountIsActive, setRemuneratedAccountIsActive] =
    useState(false);
  const [modalInfoIsActive, setModalInfoIsActive] = useState(false);
  if (!isLogin) {
    return <Login setIsLogin={setIsLogin} />;
  }
  return (
    <Routes>
      <Route
        path="/banco21"
        element={
          <Main
            setIsLogin={setIsLogin}
            setRemuneratedAccountIsActive={setRemuneratedAccountIsActive}
            remuneratedAccountIsActive={remuneratedAccountIsActive}
            setModalInfoIsActive={setModalInfoIsActive}
            modalInfoIsActive={modalInfoIsActive}
          />
        }
      />
      <Route
        path="/cuenta-remunerada"
        element={
          <RemuneratedAccount
            setIsLogin={setIsLogin}
            setRemuneratedAccountIsActive={setRemuneratedAccountIsActive}
            remuneratedAccountIsActive={remuneratedAccountIsActive}
            setModalInfoIsActive={setModalInfoIsActive}
          />
        }
      />
    </Routes>
  );
}

export default App;
