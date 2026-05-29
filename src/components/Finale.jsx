import { useState } from "react";

export default function Finale() {
  const [show, setShow] = useState(false);

  return(
    <section>
      <h1>❤️ Thank You for This Month ❤️</h1>
      <p>Click the heart to see a surprise!</p>
      <button
        style={{ padding: "10px 20px", borderRadius: "10px", marginTop: "20px" }}
        onClick={() => setShow(true)}
      >
        💌 Reveal Surprise
      </button>
  
     {show && <p style={{ marginTop: "20px" }}>I love you more every day!You are my baby and daddyy 💖</p>}
     </section>
  );
}