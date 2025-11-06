import styled from "styled-components";

export const HeaderContainer = styled.div`
  height: 100px;
  background: linear-gradient(90deg, #2a6658, #4caf8c);
  border-radius: 0 0 20px;

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;

  position: sticky; 
  top: 0; 
  z-index: 998;

  > img {
    height: 40px;
    width: 40px;
  }
`;
