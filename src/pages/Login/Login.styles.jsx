import styled from "styled-components";

export const LoginContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100%;
  overflow: hidden;
`;

export const WallpaperContainer = styled.div`
  flex: 1;
  height: 100vh;

  > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const DataUser = styled.div`
  width: 360px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 40px 20px;
  background: linear-gradient(
    to right,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 1)
  );
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

  h2 {
    font-size: 22px;
    color: #2a6658;
    margin-bottom: 10px;
  }
`;

export const ImgBanco = styled.div`
  margin-top: 100px;
  display: flex;
  justify-content: center;
  width: 100%;

  > img {
    width: 200px;
  }
`;

export const FormContainer = styled.div`
  width: 100%;

  form {
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 15px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;

    label {
      font-size: 14px;
      color: #2a6658;
      font-weight: 500;
    }

    input {
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 6px;
      font-size: 14px;
      transition: border-color 0.2s ease;
      background-color: #ffffff;
      color: #333;
      width: 250px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

      &:focus {
        outline: none;
        background-color: #ffffff !important;
      }
    }
  }

  button {
    width: 100px;
    margin-top: 30px;
    padding: 10px;
    background-color: #2a6658;
    color: white;
    border: none;
    border-radius: 20px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background-color: #4caf8c;
    }
  }
`;

export const TermsAndConditions = styled.div`
  position: absolute;
  bottom: 10px;
  right: 0;
  width: 360px;
  font-size: 10px;
  color: #555;
  text-align: center;
  margin-right: 30px;
`;

export const Buttons = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  > button:last-child{
    font-size: 10px;
    padding: 5px;
    width: auto;
    background-color: unset;
    color: black;
  }
`;
