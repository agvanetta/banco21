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
import { useNavigate } from "react-router-dom";

const ModalBaja = ({ setModalBajaIsActive, setRemuneratedAccountIsActive }) => {
  const navigate = useNavigate();

  const handleDeactivate = () => {
    setRemuneratedAccountIsActive(false);
    setModalBajaIsActive(false);
    navigate("/banco21");
  };

  return (
    <Overlay>
      <ModalContainer>
        <Title>Dar de baja cuenta remunerada</Title>

        <Description>
          Al dar de baja tu cuenta remunerada, dejarás de generar intereses
          automáticos sobre tu saldo disponible. Vas a poder volver a activarla
          cuando quieras.
        </Description>

        <BenefitsList>
          <li>⚠️ Dejás de percibir rendimientos sobre tu dinero.</li>
          <li>💸 Tu saldo permanece disponible en tu cuenta principal.</li>
          <li>🔐 Podés volver a activar la cuenta más adelante sin costos.</li>
        </BenefitsList>

        <TermsLink href="#" target="_blank">
          Más información sobre la baja
        </TermsLink>

        <Actions>
          <ActivateButton onClick={handleDeactivate}>
            Confirmar baja
          </ActivateButton>
          <CancelButton onClick={() => setModalBajaIsActive(false)}>
            Cancelar
          </CancelButton>
        </Actions>
      </ModalContainer>
    </Overlay>
  );
};

export default ModalBaja;
