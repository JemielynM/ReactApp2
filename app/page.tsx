export default function Home() {
  return (
    <main>
      <section style={{ textAlign: "center" }}>
        <h1>Hi, I'm Jemielyn 👋</h1>
        <p>
          I am a business owner and web developer in progress.
        </p>
        <p>
          I build websites and custom solutions for businesses.
        </p>

        <div style={{ marginTop: "30px" }}>
          <a
            href="/projects"
            style={{
              background: "#111827",
              color: "white",
              padding: "12px 20px",
              borderRadius: "8px",
              marginRight: "10px",
              textDecoration: "none"
            }}
          >
            View My Projects
          </a>

          <a
            href="/contact"
            style={{
              border: "2px solid #111827",
              padding: "12px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              color: "#111827"
            }}
          >
            Contact Me
          </a>
        </div>
      </section>
    </main>
  );
}