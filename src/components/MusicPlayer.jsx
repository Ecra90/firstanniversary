export default function MusicPlayer() {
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
      <h2>🎵 Our Song</h2>
      <audio controls>
        <source src="/song.mp3" type="audio/mp3" />
      </audio>
    </section>
  );
}