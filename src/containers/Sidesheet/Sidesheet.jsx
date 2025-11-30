import React from "react";
import {
  SidesheetContainer,
  Title,
  Items,
  Item,
  Logout,
  LastConection,
  Dot,
} from "./Sidesheet.styles";
import {
  Home,
  Wallet,
  CreditCard,
  Send,
  FileText,
  Briefcase,
  BarChart3,
  DollarSign,
  HandCoins,
  ShieldCheck,
  Gift,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Sidesheet = ({ setIsLogin, remuneratedAccountIsActive }) => {
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
  };

  const logout = () => {
    setIsLogin(false);
    navigate("/banco21");
  };

  return (
    <SidesheetContainer>
      <Title>
        <div>Banco21</div>
      </Title>
      <LastConection>Última conexión: 10/11/2025 - 14:32</LastConection>

      <Items>
        <Item onClick={() => goTo("/banco21")}>
          <Home size={18} />
          <span>Inicio</span>
        </Item>
        <Item>
          <Wallet size={18} />
          <span>Cuentas</span>
        </Item>
        {remuneratedAccountIsActive && (
          <Item onClick={() => goTo("/cuenta-remunerada")}>
            <Briefcase size={18} />
            <span>Cuenta Remunerada</span>
            <Dot></Dot>
          </Item>
        )}
        <Item>
          <CreditCard size={18} />
          <span>Tarjetas</span>
        </Item>
        <Item>
          <Send size={18} />
          <span>Transferencias</span>
        </Item>
        <Item>
          <FileText size={18} />
          <span>Pagos de servicios</span>
        </Item>

        <Item>
          <BarChart3 size={18} />
          <span>Inversiones</span>
        </Item>
        <Item>
          <DollarSign size={18} />
          <span>Compra/Venta USD</span>
        </Item>
        <Item>
          <HandCoins size={18} />
          <span>Préstamos</span>
        </Item>
        <Item>
          <ShieldCheck size={18} />
          <span>Seguros</span>
        </Item>
        <Item>
          <Gift size={18} />
          <span>Beneficios</span>
        </Item>
        <Item>
          <HelpCircle size={18} />
          <span>Ayuda</span>
        </Item>
      </Items>

      <Logout onClick={logout}>
        <LogOut size={18} />
        <span>Salir</span>
      </Logout>
    </SidesheetContainer>
  );
};

export default Sidesheet;
