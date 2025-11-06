import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import styled from "styled-components";

const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const Tabs = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 10px;

  button {
    background: none;
    border: none;
    font-weight: bold;
    padding: 8px 16px;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    color: #555;

    &.active {
      border-bottom: 2px solid #2a6658;
      color: #2a6658;
    }
  }
`;

const Total = styled.div`
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const SubText = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
`;

const RendimientosChart = () => {
const [tab, setTab] = useState("mensual");

  const dataAnual = [
    { mes: "2022", valor: 32210 },
    { mes: "2023", valor: 30000 },
    { mes: "2024", valor: 150000 },
    { mes: "2025", valor: 200000},
  ];

  const dataMensual = [
    { dia: "Ene", valor: 3221.91 },
    { dia: "Feb", valor: 3000 },
    { dia: "Mar", valor: 15000 },
    { dia: "Abr", valor: 20000 },
    { dia: "May", valor: 7000 },
    { dia: "Jun", valor: 10000 },
    { dia: "Jul", valor: 2000 },
    { dia: "Ago", valor: 5000 },
    { dia: "Sep", valor: 10000 },
    { dia: "Oct", valor: 15000 },
    { dia: "Nov", valor: 24500.91 },
    { dia: "Dic", valor: 0 },
  ];

  const data = tab === "anual" ? dataAnual : dataMensual;

  return (
    <ChartContainer>
      <Tabs>
        <button
          className={tab === "anual" ? "active" : ""}
          onClick={() => setTab("anual")}
        >
          Anual
        </button>
        <button
          className={tab === "mensual" ? "active" : ""}
          onClick={() => setTab("mensual")}
        >
          Mensual
        </button>
      </Tabs>

      <SubText>Rendimientos</SubText>
      <Total>$24500,91</Total>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={tab === "anual" ? "mes" : "dia"} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="valor" fill="#2a6658" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <SubText style={{ marginTop: 10, cursor: "pointer", textDecoration: "underline" }}>
        Ver movimientos diarios
      </SubText>
    </ChartContainer>
  );
};

export default RendimientosChart;
