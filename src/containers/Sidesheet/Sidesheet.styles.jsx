import styled from "styled-components";

export const SidesheetContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 250px;
  background-color: #ffffff;
  position: sticky;
  top: 0;
`;

export const LastConection = styled.div`
  font-size: 12px;
  color: #777;
  padding-left: 32px;
  margin-top: 8px;
`;

export const Title = styled.div`
  font-weight: 700;
  font-size: 30px;
  color: #ffffff;
  display: flex;
  align-items: center;
  padding-left: 60px;
  height: 100px;
  background: linear-gradient(1000deg, #2a6658, #4caf8c);
  border-radius: 0 0 0 20px;
`;

export const Items = styled.div`
  padding-left: 32px;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 24px;
  flex: 1;
`;

export const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
    padding: 5px;

  &:hover {
    color: #2a6658;
    background-color: #f5f2f2;
    border-radius: 10px;
  }

  svg {
    stroke-width: 1.8;
  }
`;

export const Logout = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  margin-top: 50px;
  padding: 10px 32px;
  color: #d32f2f;
  &:hover {
    color: #b71c1c;
    background-color: #f5f2f2;
  }
`;

export const Dot = styled.div`
  background-color: #3ccb3c;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-left: 8px;
`;