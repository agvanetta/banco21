import React, { useState } from "react";
import Card from "../../components/Card/Card";
import {
  AccountsContainer,
  Container,
  TransactionRow,
  TransactionsContainer,
  ButtonHelp,
  InversionesContainer,
  SeeMoreButton,
  TopSection,
  CardContainer,
  BannerContainer,
  BannerInfo,
} from "./Dashboard.styles";
import TradingViewWidget from "../../components/USD/USD";
import TrackingChart from "../../components/TrackingChart/TrackingChart";
import CreditCard from "../../components/CreditCard/CreditCard";
import banner from "../../assets/bannerWALLET.png";
import ModalRendimientos from "../../components/ModalRendimientos/ModalRendimientos";

export default function Dashboard({
  setRemuneratedAccountIsActive,
  remuneratedAccountIsActive,
  setModalInfoIsActive,
  modalInfoIsActive,
}) {
  const [transactions] = useState([
    { id: 1, date: "01/11/2025", description: "Pago de luz", amount: -1200 },
    {
      id: 2,
      date: "02/11/2025",
      description: "Depósito sueldo",
      amount: 50000,
    },
    {
      id: 3,
      date: "03/11/2025",
      description: "Compra supermercado",
      amount: -4500,
    },
    {
      id: 4,
      date: "04/11/2025",
      description: "Transferencia recibida",
      amount: 10000,
    },
    { id: 5, date: "05/11/2025", description: "Pago Netflix", amount: -1500 },
  ]);
  const [modalIsActive, setModalIsActive] = useState(false);

  return (
    <Container>
      {modalIsActive && (
        <ModalRendimientos
          setModalIsActive={setModalIsActive}
          setRemuneratedAccountIsActive={setRemuneratedAccountIsActive}
          setModalInfoIsActive={setModalInfoIsActive}
        />
      )}
      {modalInfoIsActive && (
        <BannerInfo>
          <div>
            La {remuneratedAccountIsActive ? "activacion" : "desactivacion"} de
            Cuenta Remunerada se realizo con exito.
          </div>
          <span onClick={() => setModalInfoIsActive(false)}>x</span>
        </BannerInfo>
      )}
      <TopSection>
        <h1>Inicio</h1>
      </TopSection>

      {!remuneratedAccountIsActive && (
        <BannerContainer>
          <img
            src={banner}
            alt="Promotional Banner"
            style={{ width: "100%", marginBottom: "20px", borderRadius: "8px" }}
            onClick={() => setModalIsActive(true)}
          />
        </BannerContainer>
      )}

      <h2>Cuentas</h2>
      <AccountsContainer>
        {remuneratedAccountIsActive ? (
          <div>
            <Card
              key={"remunerated"}
              title={"Cuenta Remunerada"}
              subtitle={"Saldo Total: $156667,13"}
              detail={`Rendimientos de este mes: $24500,05`}
              selected={"remuneratedAccount"}
            />
          </div>
        ) : (
          <>
            <Card
              title={"Cuenta Corriente"}
              subtitle={`Saldo: $815000,50`}
              detail={"001-123456/7"}
            />
            <Card
              title={"Caja de Ahorro"}
              subtitle={`Saldo: $115550,50`}
              detail={"001-123456/7"}
            />
          </>
        )}
      </AccountsContainer>

      <CardContainer>
        <h2>Tarjetas</h2>
        <div>
          <div>
            <CreditCard brand={"VISA"}></CreditCard>
            <span>Ver más</span>
          </div>

          <div>
            <CreditCard brand={"MASTER"}></CreditCard>
            <span>Ver más</span>
          </div>
        </div>
      </CardContainer>

      <TransactionsContainer>
        <h2>Últimas Transacciones</h2>

        <TransactionRow style={{ fontWeight: "bold" }}>
          <span>Fecha</span>
          <span>Descripción</span>
          <span>Monto</span>
        </TransactionRow>

        {transactions.map((t) => (
          <TransactionRow key={t.id}>
            <span>{t.date}</span>
            <span>{t.description}</span>
            <span style={{ color: t.amount < 0 ? "red" : "green" }}>
              ${t.amount}
            </span>
          </TransactionRow>
        ))}
        <SeeMoreButton>
          <div>Ver más</div>
        </SeeMoreButton>
      </TransactionsContainer>

      <InversionesContainer>
        <h2>Cotizacion USD/ARS</h2>
        <TradingViewWidget />
        <h2>Mercado de valores</h2>
        <TrackingChart />
      </InversionesContainer>

      <ButtonHelp>?</ButtonHelp>
    </Container>
  );
}
