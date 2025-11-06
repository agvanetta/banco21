import styled from "styled-components";

export const Container = styled.div`
  max-width: 1032px;
  min-width: 850px;
  padding-left: 50px;
  padding-right: 50px;
`;

export const AccountsContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
`;

export const TransactionsContainer = styled.div`
  margin-top: 30px;
`;

export const TransactionRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
`;

export const ButtonHelp = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  background-color: #2a6658;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    background-color: #4caf8c;
  }
`;

export const InversionesContainer = styled.div`
  margin-top: 30px;
  margin-bottom: 80px;
`;

export const SeeMoreButton = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding-top: 10px;
  font-size: 12px;
  color: #3a94dd;
  cursor: pointer;
`;

export const TopSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  > div {
    display: flex;
    gap: 8px;
    > div {
      cursor: pointer;
      background-color: #2a6658;
      color: white;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 12px;
      border-radius: 16px;
      &:hover {
        background-color: #4caf8c;
      }
    }
  }
`;

export const CardContainer = styled.div`
  min-width: 220px;
  > div {
    display: flex;
    gap: 20px;
    > div {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      > span {
        font-size: 12px;
        margin-top: 8px;
        color: #1477c8;
        cursor: pointer !important;
      }
    }
  }
`;

export const BannerContainer = styled.div`
  > img {
    height: 150px;
    cursor: pointer;

    &:hover {
      box-shadow: 0 11px 18px rgba(0, 0, 0, 0.5);
    }
  }
`;

export const BannerInfo = styled.div`
  font-size: 14px;
  margin-top: 20px;
  padding: 10px 15px;
  background-color: #e6f4f1;
  border-radius: 8px;
  color: #2a6658;
  display: flex;
  justify-content: space-between;
  align-items: center;

  > span {
    font-size: 16px;
    cursor: pointer;
  }
`;
