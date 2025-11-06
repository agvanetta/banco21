import React from "react";
import {
  Overlay,
  ModalContainer,
  Title,
  Description,
  BenefitsList,
  Actions,
  ActivateButton,
  CancelButton,
  TermsLink,
} from "./ModalRendimientos.styles";

const ModalRendimientos = ({
  setModalIsActive,
  setRemuneratedAccountIsActive,
  setModalInfoIsActive,
}) => {
  const handleActivate = () => {
    setRemuneratedAccountIsActive(true);
    setModalInfoIsActive(true);
    setModalIsActive(false);
  };

  return (
    <Overlay>
      <ModalContainer>
        <Title>Activa tu cuenta remunerada</Title>
        <Description>
          Empezá a ganar intereses con tu saldo disponible. Tu dinero trabaja
          por vos de forma automática.
        </Description>

        <BenefitsList>
          <li>💰 Podés usar la plata cuando quieras.</li>
          <li>🔄 Se suscribe automáticamente con cada ingreso.</li>
          <li>⚡ Rescate inmediato al transferir fondos.</li>
          <li>🪙 Sin comisión ni costos de mantenimiento.</li>
        </BenefitsList>

        <TermsLink href="#" target="_blank">
          Ver términos y condiciones
        </TermsLink>

        <Actions>
          <ActivateButton onClick={handleActivate}>Activar</ActivateButton>
          <CancelButton onClick={() => setModalIsActive(false)}>
            Cancelar
          </CancelButton>
        </Actions>
      </ModalContainer>
    </Overlay>
  );
};

export default ModalRendimientos;
