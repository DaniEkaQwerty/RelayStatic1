import { useEffect, useRef, useState } from "react";

const NAVY_900 = "#011F4B";
const NAVY_700 = "#03396C";
const BLUE_600 = "#005B96";
const BLUE_400 = "#6497B1";
const BLUE_100 = "#B3CDE0";
const BLUE_50 = "#E7F0F7";

function Header() {
  return (
    <header
      style={{
        background: NAVY_900,
        height: 64,
        display: "flex",
        alignItems: "center",
        padding: "0 30px",
        color: "white",
        boxShadow: "0 2px 8px rgba(1,31,75,.25)",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: BLUE_100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: NAVY_900,
          fontWeight: "bold",
          marginRight: 15,
          fontSize: 18,
        }}
      >
        ⇄
      </div>
      <h2 style={{ margin: 0, fontSize: 18 }}>Relay Console</h2>
    </header>
  );
}

function BackLink({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "transparent",
        border: "none",
        color: BLUE_400,
        fontSize: 13,
        padding: 0,
        marginBottom: 20,
        display: "flex",
        alignItems: "center",
        gap: 4,
      }}
    >
      ← Kembali
    </button>
  );
}

export default function Home() {
  const [view, setView] = useState("dashboard");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState("");
  const [received, setReceived] = useState(null);
  const [receiveStatus, setReceiveStatus] = useState("waiting");
  const [resetting, setResetting] = useState(false);
  const pollRef = useRef(null);
  const lastIdRef = useRef(null);

  useEffect(() => {
    if (view === "receiver") {
      poll();
      pollRef.current = setInterval(poll, 2000);
      return () => clearInterval(pollRef.current);
    }
  }, [view]);

  async function poll() {
    try {
      const res = await fetch("/api/message");
      const data = await res.json();
      if (data.message) {
        lastIdRef.current = data.message.id;
        setReceived(data.message);
      } else {
        setReceived(null);
      }
      setReceiveStatus("ok");
    } catch (e) {
      setReceiveStatus("error");
    }
  }

  async function handleSend() {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    setSending(true);
    setSendStatus("mengirim…");
    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSendStatus("gagal: " + (data.error || "unknown"));
      } else {
        setSendStatus("terkirim");
        setText("");
        setTimeout(() => setSendStatus(""), 1800);
      }
    } catch (e) {
      setSendStatus("gagal: " + e.message);
    }
    setSending(false);
  }

  async function handleReset() {
    if (resetting) return;
    setResetting(true);
    try {
      await fetch("/api/message", { method: "DELETE" });
      setReceived(null);
      setSendStatus("pesan direset");
      setTimeout(() => setSendStatus(""), 1500);
    } catch (e) {
      setSendStatus("gagal reset: " + e.message);
    }
    setResetting(false);
  }

  const cardStyle = {
    background: "white",
    borderRadius: 15,
    padding: 30,
    border: `1px solid ${BLUE_100}`,
    boxShadow: "0 2px 10px rgba(1,31,75,.08)",
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />

      <div style={{ maxWidth: 560, margin: "50px auto", padding: "0 20px" }}>
        {view === "dashboard" && (
          <>
            <div style={{ textAlign: "center", marginBottom: 36 }}>
              <h2 style={{ margin: 0, color: NAVY_900 }}>Pilih peran</h2>
              <p style={{ color: BLUE_400, margin: "6px 0 0" }}>
                Mau jadi pengirim atau penerima?
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 20,
              }}
            >
              <div
                style={{ ...cardStyle, cursor: "pointer", transition: ".25s" }}
                onClick={() => setView("sender")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(1,31,75,.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 10px rgba(1,31,75,.08)";
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    background: BLUE_50,
                    border: `1px solid ${BLUE_100}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    marginBottom: 16,
                  }}
                >
                  📤
                </div>
                <h3 style={{ margin: "0 0 8px", color: NAVY_900 }}>Sender</h3>
                <p
                  style={{
                    color: BLUE_400,
                    fontSize: 14,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Tulis dan kirim teks atau angka ke penerima.
                </p>
                <button
                  style={{
                    marginTop: 20,
                    width: "100%",
                    background: BLUE_600,
                    color: "white",
                    border: "none",
                    borderRadius: 10,
                    padding: 13,
                    fontWeight: "bold",
                  }}
                >
                  Buka
                </button>
              </div>

              <div
                style={{ ...cardStyle, cursor: "pointer", transition: ".25s" }}
                onClick={() => setView("receiver")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(1,31,75,.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 10px rgba(1,31,75,.08)";
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    background: BLUE_50,
                    border: `1px solid ${BLUE_100}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    marginBottom: 16,
                  }}
                >
                  📥
                </div>
                <h3 style={{ margin: "0 0 8px", color: NAVY_900 }}>Receiver</h3>
                <p
                  style={{
                    color: BLUE_400,
                    fontSize: 14,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Terima teks yang dikirim, otomatis update.
                </p>
                <button
                  style={{
                    marginTop: 20,
                    width: "100%",
                    background: BLUE_600,
                    color: "white",
                    border: "none",
                    borderRadius: 10,
                    padding: 13,
                    fontWeight: "bold",
                  }}
                >
                  Buka
                </button>
              </div>
            </div>
          </>
        )}

        {view === "sender" && (
          <div style={cardStyle}>
            <BackLink onClick={() => setView("dashboard")} />
            <h3 style={{ margin: "0 0 4px", color: NAVY_900 }}>Sender</h3>
            <p style={{ color: BLUE_400, fontSize: 14, margin: "0 0 20px" }}>
              Tulis pesan, lalu kirim ke receiver.
            </p>

            <div
              style={{
                marginBottom: 20,
                padding: 18,
                borderRadius: 12,
                background: BLUE_50,
                border: `1px solid ${BLUE_100}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <strong style={{ color: NAVY_900 }}>Prompt</strong>

                <button
                  onClick={() =>
                    navigator.clipboard
                      .writeText(`Extract all numbers from this image.

Return only a Markdown code block.

One value per line.`)
                  }
                  style={{
                    background: BLUE_600,
                    color: "white",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 14px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  📋 Copy
                </button>
              </div>

              <textarea
                readOnly
                value={`Extract all numbers from this image.

Return only a Markdown code block.

One value per line.`}
                style={{
                  width: "100%",
                  minHeight: 120,
                  resize: "none",
                  borderRadius: 10,
                  border: `1px solid ${BLUE_100}`,
                  background: "white",
                  color: NAVY_900,
                  padding: 14,
                  fontSize: 14,
                  lineHeight: 1.7,
                  fontFamily: "monospace",
                }}
              />
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Tulis teks atau angka di sini…"
              style={{
                width: "100%",
                minHeight: 200,
                resize: "vertical",
                fontSize: 15,
                lineHeight: 1.6,
                padding: 14,
                borderRadius: 10,
                border: `1px solid ${BLUE_100}`,
                background: BLUE_50,
                color: NAVY_900,
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  color: sendStatus.startsWith("gagal") ? "#c0392b" : BLUE_400,
                }}
              >
                {sendStatus || `${text.length} karakter`}
              </span>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button
                onClick={handleSend}
                disabled={sending || !text.trim()}
                style={{
                  flex: 1,
                  background: BLUE_600,
                  color: "white",
                  border: "none",
                  borderRadius: 10,
                  padding: 13,
                  fontWeight: "bold",
                }}
                onMouseEnter={(e) => {
                  if (!e.currentTarget.disabled)
                    e.currentTarget.style.background = NAVY_700;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = BLUE_600;
                }}
              >
                Kirim
              </button>
              <button
                onClick={handleReset}
                disabled={resetting}
                style={{
                  background: "#fde8e6",
                  color: "#b3261e",
                  border: "none",
                  borderRadius: 10,
                  padding: "13px 18px",
                  fontWeight: "bold",
                }}
              >
                Reset
              </button>
            </div>
          </div>
        )}

        {view === "receiver" && (
          <div style={cardStyle}>
            <BackLink onClick={() => setView("dashboard")} />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <h3 style={{ margin: 0, color: NAVY_900 }}>Receiver</h3>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: BLUE_400,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: receiveStatus === "ok" ? "#4caf50" : "#e0a800",
                    animation: "pulse-dot 1.4s ease-in-out infinite",
                  }}
                />
                {receiveStatus === "ok" ? "terhubung" : "menyambung…"}
              </span>
            </div>
            <p style={{ color: BLUE_400, fontSize: 14, margin: "0 0 20px" }}>
              {received
                ? `Diterima ${new Date(received.time).toLocaleTimeString()}`
                : "Belum ada pesan masuk."}
            </p>

            <div
              style={{
                minHeight: 200,
                padding: 14,
                borderRadius: 10,
                border: `1px solid ${BLUE_100}`,
                background: BLUE_50,
                fontSize: 15,
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                overflowY: "auto",
                animation: "fade-in 0.3s ease-out",
              }}
            >
              {received ? (
                received.text
              ) : (
                <span style={{ color: BLUE_400 }}>Menunggu pesan…</span>
              )}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 14,
              }}
            >
              <button
                onClick={handleReset}
                disabled={resetting}
                style={{
                  background: "#fde8e6",
                  color: "#b3261e",
                  border: "none",
                  borderRadius: 10,
                  padding: "10px 18px",
                  fontWeight: "bold",
                  fontSize: 13,
                }}
              >
                Reset pesan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
