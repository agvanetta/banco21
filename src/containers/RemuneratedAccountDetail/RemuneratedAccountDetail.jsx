import React, { useState } from "react";
import {
  ButtonHelp,
  Container,
  TopSection,
} from "../Dashboard/Dashboard.styles";
import {
  MidSection,
  CardsSection,
  CardTop,
  CardBottom,
  ReportSection,
  BottomSection,
  Table,
  TableHeader,
  TableRow,
  TableCell,
  YearSelector,
} from "./RemuneratedAccountDetail.styles";
import { ArrowRight } from "lucide-react";
import RendimientosChart from "../../components/RendimientosChart/RendimientosChart";
import ModalBaja from "../../components/ModalRendimientos/ModalBaja";

const RemuneratedAccountDetail = ({ setRemuneratedAccountIsActive, setModalInfoIsActive }) => {
  const [selectedYear, setSelectedYear] = useState(2025);
  const [modalBajaIsActive, setModalBajaIsActive] = useState(false);
  const desactivateHandler = () => {
    setModalInfoIsActive(true)
    setModalBajaIsActive(true);
  };

  const reports = [
    {
      id: 1,
      tipo: "Trimestral",
      periodo: "Julio - Septiembre",
      trimestre: "Trimestre 3",
    },
    {
      id: 2,
      tipo: "Trimestral",
      periodo: "Abril - Junio",
      trimestre: "Trimestre 2",
    },
    {
      id: 3,
      tipo: "Trimestral",
      periodo: "Enero - Marzo",
      trimestre: "Trimestre 1",
    },
  ];

  return (
    <div>
      <Container>
        {modalBajaIsActive && (
          <ModalBaja
            setRemuneratedAccountIsActive={setRemuneratedAccountIsActive}
            setModalBajaIsActive={setModalBajaIsActive}
          />
        )}
        <TopSection>
          <h1>Cuenta Remunerada</h1>
          <div>
            <div onClick={desactivateHandler}>Desactivar Cuenta</div>
          </div>
        </TopSection>

        <MidSection>
          <CardsSection>
            <CardTop>
              <div>
                <div>Dinero invertido</div>
                <div>+ 39,4%</div>
              </div>
              <div>$ 156667,13</div>
              <div>Ingresar más dinero</div>
            </CardTop>

            <CardBottom>
              <div>
                <div>Reporte de rendimientos</div>
                <ArrowRight size={18} />
              </div>
              <div>Dejar de invertir</div>
            </CardBottom>

            <div>¿Tenes dudas?</div>
          </CardsSection>

          <ReportSection>
            <RendimientosChart />
          </ReportSection>
        </MidSection>

        <BottomSection>
          <h2>Reporte de tenencias</h2>
          <p>
            Los reportes estarán disponibles cuando se haya terminado el período
            que necesitás consultar.
          </p>

          <YearSelector>
            <label htmlFor="year">Seleccioná el año</label>
            <select
              id="year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </YearSelector>

          <Table>
            <thead>
              <TableRow header>
                <TableHeader>Tipo de informe</TableHeader>
                <TableHeader>Período</TableHeader>
                <TableHeader>Acción</TableHeader>
              </TableRow>
            </thead>
            <tbody>
              {reports.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.tipo}</TableCell>
                  <TableCell>
                    {r.periodo}
                    <br />
                    <span className="sub">{r.trimestre}</span>
                  </TableCell>
                  <TableCell>
                    <span className="link">Generar</span>
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </BottomSection>

        <ButtonHelp>?</ButtonHelp>
      </Container>
    </div>
  );
};

export default RemuneratedAccountDetail;
