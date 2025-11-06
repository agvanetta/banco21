import React, { useState } from "react";
import login from "../../assets/login.jpg";
import logoBANCO from "../../assets/logoBANCO.png";
import {
  DataUser,
  LoginContainer,
  WallpaperContainer,
  ImgBanco,
  TermsAndConditions,
  FormContainer,
  Buttons,
} from "./Login.styles";
import Spinner from "../../components/Spinner/Spinner";

const Login = ({ setIsLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setIsLogin(true);
    }, 3000);
  };

  return (
    <LoginContainer>
      <WallpaperContainer>
        <img src={login} alt="login" />
      </WallpaperContainer>

      <DataUser>
        <ImgBanco>
          <img src={logoBANCO} alt="Logo BANCO21" />
        </ImgBanco>

        <h2>Iniciar Sesión</h2>

        <FormContainer>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Usuario</label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Ingrese su usuario"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Ingrese su contraseña"
                disabled={loading}
              />
            </div>
            {!loading ? (
              <Buttons>
                <button type="submit" disabled={loading}>
                  Ingresar
                </button>
                <button type="submit" disabled={loading}>
                  Recuperar contraseña
                </button>
              </Buttons>
            ) : (
              <Spinner margin={"35px"} />
            )}
          </form>
        </FormContainer>
      </DataUser>

      <TermsAndConditions>
        Operar con Online Banking implica aceptar los términos y condiciones en
        los que se ofrece el servicio.
      </TermsAndConditions>
    </LoginContainer>
  );
};

export default Login;
