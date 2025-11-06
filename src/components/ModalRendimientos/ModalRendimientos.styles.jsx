import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

export const ModalContainer = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 32px 40px;
  width: 90%;
  max-width: 420px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  animation: fadeIn 0.25s ease;

  @keyframes fadeIn {
    from {
      transform: scale(0.95);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
`;

export const Title = styled.h2`
  color: #2a6658;
  margin-bottom: 10px;
`;

export const Description = styled.p`
  color: #333;
  font-size: 14px;
  margin-bottom: 20px;
  line-height: 1.4;
`;

export const BenefitsList = styled.ul`
  text-align: left;
  margin: 0 0 20px 0;
  padding-left: 20px;
  color: #444;
  font-size: 14px;

  li {
    margin-bottom: 8px;
  }
`;

export const TermsLink = styled.a`
  display: inline-block;
  margin-bottom: 24px;
  font-size: 12px;
  color: #2a6658;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    color: #4caf8c;
  }
`;

export const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
`;

export const ActivateButton = styled.button`
  background-color: #2a6658;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background-color: #4caf8c;
  }
`;

export const CancelButton = styled.button`
  background-color: transparent;
  color: #2a6658;
  border: 1px solid #2a6658;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #e9f4f1;
  }
`;
