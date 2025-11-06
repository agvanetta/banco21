import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const CardWrapper = styled.div`
  border: 1px solid black;
  padding: 20px;
  border-radius: 8px;
  width: 280px;
  transition: border 0.2s;
  cursor: pointer;

  &:hover {
    border-color: #2a6658;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

const Title = styled.h3`
  margin: 0 0 10px 0;
`;

const Subtitle = styled.p`
  margin: 0;
  color: #555;
`;

const Detail = styled.p`
  font-size: 14px;
  margin: 0;
  color: #3f3d3d;
  font-weight: 600;
  
`;

const Button = styled.div`
  margin-left: 230px;
  font-size: 13px;
  margin-top: 8px;
  color: #1477c8;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

export default function Card({ title, subtitle, onClick, selected, detail }) {
  const navigate = useNavigate();

  const handleVerMas = () => {
    navigate("/cuenta-remunerada");
  };

  return (
    <CardWrapper onClick={onClick} selected={selected}>
      <Title>{title}</Title>
      <Subtitle>{subtitle}</Subtitle>
      <Detail>{detail}</Detail>
      {selected === "remuneratedAccount" && (
        <Button onClick={handleVerMas}>Ver más</Button>
      )}
    </CardWrapper>
  );
}
