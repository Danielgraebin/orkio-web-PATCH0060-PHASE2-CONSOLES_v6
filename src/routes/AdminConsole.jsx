import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../ui/api.js";
import { getToken, getTenant, getUser, isAdmin } from "../lib/auth.js";

export default function AdminConsole() {
  const nav = useNavigate();
  const token = getToken();
  const tenant = getTenant();
  const user = getUser();

  const [overview, setOverview] = useState(null);
  const [audit, setAudit] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!token) nav("/auth");
    if (!isAdmin(user)) setStatus("Você não é admin. (Se você usar ADMIN_API_KEY, pode chamar os endpoints via curl.)");
  }, [token]);

  async function load() {
    setStatus("Carregando...");
    try {
      const { data: ov } = await apiFetch("/api/admin/overview", { token, org: tenant });
      setOverview(ov);
      const { data: au } = await apiFetch("/api/admin/audit?limit=30", { token, org: tenant });
      setAudit(au);
      setStatus("");
    } catch (e) {
      setStatus(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div style={{ maxWidth: 1000, margin: "30px auto", padding: 16, fontFamily: "system-ui" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>Admin</h2>
        <button style={btnSecondary} onClick={() => nav("/app")}>Voltar</button>
      </div>

      {overview ? (
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
          {Object.entries(overview).map(([k, v]) => (
            <div key={k} style={card}>
              <div style={{ fontSize: 12, color: "#666" }}>{k}</div>
              <div style={{ fontSize: 24 }}>{v}</div>
            </div>
          ))}
        </div>
      ) : null}

      <h3 style={{ marginTop: 24 }}>Audit (últimos 30)</h3>
      <div style={{ border: "1px solid #eee", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              <th style={th}>quando</th>
              <th style={th}>org</th>
              <th style={th}>action</th>
              <th style={th}>path</th>
              <th style={th}>status</th>
            </tr>
          </thead>
          <tbody>
            {audit.map((r) => (
              <tr key={r.id}>
                <td style={td}>{new Date((r.created_at || 0) * 1000).toLocaleString()}</td>
                <td style={td}>{r.org_slug}</td>
                <td style={td}>{r.action}</td>
                <td style={td}>{r.path}</td>
                <td style={td}>{r.status_code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {status ? <p style={{ marginTop: 12, color: "#444" }}>{status}</p> : null}
    </div>
  );
}

const card = { border: "1px solid #eee", borderRadius: 12, padding: 14, minWidth: 140 };
const th = { textAlign: "left", padding: 10, fontSize: 12, color: "#555", borderBottom: "1px solid #eee" };
const td = { padding: 10, fontSize: 12, borderBottom: "1px solid #f1f1f1" };
const btnSecondary = { background: "#f3f3f3", color: "#111", padding: "10px 12px", borderRadius: 10, border: "1px solid #ddd", cursor: "pointer" };
