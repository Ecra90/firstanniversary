export default function Timeline() {
  return (
    <section
      style={{
        backgroundColor: "rgba(255,255,255,0.7)",
        borderRadius: "15px",
        padding: "60px 20px",
        margin: "40px auto",
        maxWidth: "700px",
        textAlign: "center",
      }}
    >
      <h2>📍 Our Timeline</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Day 1 — We met 💫</li>
        <li>Day 7 — We started bonding 💬</li>
        <li>Day 15 — We got closer ❤️</li>
        <li>Day 30 — One month together 🎉</li>
      </ul>
    </section>
  );
}