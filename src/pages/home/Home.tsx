import { useContext } from "react";
import { AuthContext } from "../../services/AuthContext";

export default function HomeScreen() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-3xl mb-4">Bem-vindo, {user?.name || "Usuário"}!</h1>
      <button
        onClick={logout}
        className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
      >
        Sair
      </button>
    </div>
  );
}
