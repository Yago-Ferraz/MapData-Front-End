import { Navigate } from "react-router-dom";
import { useContext } from "react";
import type { ReactElement } from "react";
import { AuthContext } from "../services/AuthContext";


export default function PrivateRoute({ children }: { children: ReactElement }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/" replace />;
}
