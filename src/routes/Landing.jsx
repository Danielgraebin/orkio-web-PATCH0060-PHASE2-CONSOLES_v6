import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken, getUser, isAdmin } from "../lib/auth.js";

export default function Landing() {
  const nav = useNavigate();
  const token = getToken();
  const user = getUser();

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 16, fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: 34, marginBottom: 8 }}>Orkio</h1>
      <p style={{ color: "#444", lineHeight: 1.5 }}>
        Console interno para orquestração de agentes, conversas e ingestão de documentos.
      </p>

      <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
        {!token ? (
          <>
            <Link to="/auth" style={btnPrimary}>Entrar / Criar conta</Link>
          </>
        ) : (
          <>
            <button style={btnPrimary} onClick={() => nav("/app")}>Ir para Console</button>
            {isAdmin(user) ? (
              <button style={btnSecondary} onClick={() => nav("/admin")}>Admin</button>
            ) : null}
          </>
        )}
      </div>

      <div style={{ marginTop: 40, padding: 16, border: "1px solid #eee", borderRadius: 12 }}>
        <h3 style={{ marginTop: 0 }}>Fluxo</h3>
        <ol style={{ margin: 0, paddingLeft: 18, color: "#444" }}>
          <li>Login / Registro</li>
          <li>Crie uma conversa (thread)</li>
          <li>Envie mensagens</li>
          <li>Suba documentos (PDF/DOCX/TXT/MD)</li>
          <li>Pergunte com base no conteúdo (fallback keyword garantido)</li>
        </ol>
      </div>
    </div>
  );
}

const btnPrimary = {
  background: "#111",
  color: "#fff",
  padding: "10px 14px",
  borderRadius: 10,
  textDecoration: "none",
  border: "none",
  cursor: "pointer",
};

const btnSecondary = {
  background: "#f3f3f3",
  color: "#111",
  padding: "10px 14px",
  borderRadius: 10,
  textDecoration: "none",
  border: "1px solid #ddd",
  cursor: "pointer",
};
