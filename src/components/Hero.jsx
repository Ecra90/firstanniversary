import { useEffect, useState } from "react";

export default function Hero() {
  const fullText = "💖 Happy 1 Month Anniversary 💖";
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 100);
  }, []);

  return (
    <section>
      <h1>{text}</h1>
      <p>One month of memories, laughter, and love ❤️</p>
    </section>
  );
}
