import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuarioNome, setUsuarioNome] = useState("");

  const logout = () => {
    setUsuarioNome("");
    localStorage.removeItem("id");
    localStorage.removeItem("imagemPerfil");
  };

  return (
    <AuthContext.Provider value={{ usuarioNome, setUsuarioNome, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
