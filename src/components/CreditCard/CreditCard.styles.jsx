import styled from "styled-components";

export const CreditCardContainer = styled.div`
  cursor: pointer;
  padding: 10px;
  width: 300px;
  height: 90px;
  border-radius: 15px;
  background: linear-gradient(135deg, #ffffff, #e9e9e9);
  border: 1px solid #000000;

  > :nth-child(2) {
    font-size: 16px;
    width: 250px;
    margin-left: 100px;
    cursor: pointer;
  }
`;
