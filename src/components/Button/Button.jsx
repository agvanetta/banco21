import styled from "styled-components";

const CardWrapper = styled.div`
  border: 2px solid ${({ selected }) => (selected ? "#009639" : "#ddd")};
  padding: 20px;
  border-radius: 8px;
  cursor: pointer;
  width: 200px;
  transition: border 0.2s;
  color: #333;

  &:hover {
    border-color: #009639;
  }
`;

const Title = styled.h3`
  margin: 0 0 10px 0;
`;

const Subtitle = styled.p`
  margin: 0;
  color: #555;
`;

export default function Card({ title, subtitle, onClick, selected }) {
  return (
    <CardWrapper onClick={onClick} selected={selected}>
      <Title>{title}</Title>
      <Subtitle>{subtitle}</Subtitle>
    </CardWrapper>
  );
}
