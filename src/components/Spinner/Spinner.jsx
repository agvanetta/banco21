import React from "react";
import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Loader = styled.div`
  border: 3px solid rgba(68, 133, 3, 0.844);
  border-top: 3px solid white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${spin} 1s linear infinite;
`;

const Spinner = ({ margin }) => (
  <SpinnerWrapper style={{ margin: margin || "0" }}>
    <Loader />
  </SpinnerWrapper>
);

export default Spinner;
