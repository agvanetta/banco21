import styled from "styled-components";

export const MidSection = styled.div`
  flex: 1;
  padding: 20px;
  display: flex;
  gap: 20px;
`;

export const CardsSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 282px;

  > div:last-child{
    font-size: 14px;
    color: #666;
    cursor: pointer;
    margin-top: 20px;
    text-decoration: underline;
    display: flex;
    justify-content: center;
  }
`;

export const CardTop = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-right: 20px;
  border: 1px solid #ccc;
  width: 250px;
  height: 100px;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 25px;

  > div:first-child {
    display: flex;
    > div:first-child {
      font-size: 16px;
      color: #666;
      margin-right: 8px;
    }
    > div:last-child {
      display: flex;
      align-items: center;
      font-size: 10px;
      font-weight: bold;
      color: #29ab29;
      background-color: #cffdcf;
      padding: 2px 6px;
      border-radius: 8px;
    }
  }

  > div:nth-child(2) {
    font-size: 24px;
    font-weight: bold;
  }
  > div:last-child {
    font-size: 12px;
    color: #2d7a07;
    cursor: pointer;
    background-color: #00ffb31a;
    width: fit-content;
    padding: 4px 8px;
    border-radius: 8px;
  }
`;

export const CardBottom = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-right: 20px;
  border: 1px solid #ccc;
  width: 250px;
  height: 75px;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 25px;
  display: flex;

  > div:first-child {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    color: #666;
    padding-bottom: 10px;
    border-bottom: 1px solid #ccc;
    > svg {
      color: #14780f;
      cursor: pointer;
    }
  }
  > div:last-child {
    font-size: 12px;
    color: #161616;
    cursor: pointer;
    background-color: #ededed;
    width: fit-content;
    padding: 4px 8px;
    border-radius: 8px;
  }
`;


export const ReportSection = styled.div`
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const BottomSection = styled.div`
  margin-top: 30px;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  background-color: #fafafa;
  margin-bottom: 80px;

  h2 {
    margin: 0 0 5px 0;
  }

  p {
    font-size: 14px;
    color: #666;
    margin-bottom: 20px;
  }
`;

export const YearSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;

  label {
    font-size: 14px;
    color: #333;
  }

  select {
    padding: 6px 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 14px;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableRow = styled.tr`
  border-bottom: 1px solid #ddd;

  ${(props) =>
    props.header &&
    `
      background-color: #f5f5f5;
  `}
`;

export const TableHeader = styled.th`
  text-align: left;
  padding: 10px;
  font-size: 14px;
  color: #333;
`;

export const TableCell = styled.td`
  padding: 12px 10px;
  font-size: 14px;
  color: #333;
  vertical-align: top;

  .sub {
    font-size: 12px;
    color: #888;
  }

  .link {
    color: #007aff;
    font-weight: 500;
    cursor: pointer;
  }
`;
