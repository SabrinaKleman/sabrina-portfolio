
import Link from "next/link";

export default function Home() {
  return (
    <main className="landing">
      <nav className="nav">
        <Link href="/" className="logo">SK.</Link>
        <span>UI/UX DESIGNER & DEVELOPER</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">PORTFOLIO / 2026</p>

        <h1>
          Building a new
          <br />
          site, please bear with me<span>.</span>
        </h1>

        <p className="description">
          I design thoughtful digital experiences
          through the intersection of design and technology.
        </p>

        <a href="mailto:sabrinakleman@gmail.com" className="contact">
          GET IN TOUCH ↗
        </a>
      </section>

      <footer className="footer">
        <span>SABRINA KLEMAN</span>
        <span> BASED IN NEW YORK / AVAILABLE FOR SELECT PROJECTS</span>
      </footer>
    </main>
  );
}
