
const articles = [
  {
    category: "EDUCATION",
    date: "December 2026",
    title:
      "FUOYE Introduces New Programme to Improve Students' Reading and Communication Skills",
    description:
      "A new initiative aims to strengthen students' reading habits, comprehension, public speaking and communication skills.",
    featured: true,
  },
  {
    category: "CAMPUS NEWS",
    date: "Campus Updates",
    title: "Stay Connected With What's Happening on Campus",
    description:
      "Campus News Hub brings important university developments and student stories together.",
  },
  {
    category: "STUDENT AFFAIRS",
    date: "Student Community",
    title: "Your Campus. Your Stories. Your Voice.",
    description:
      "A platform for sharing student experiences, ideas, achievements and important updates.",
  },
];

export default function Home() {
  return (
    <main>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #f5f6f8; color: #222; font-family: Arial, sans-serif; }
        a { text-decoration: none; color: inherit; }
        .top { background: #101c2c; color: white; padding: 12px 6%; font-size: 12px; }
        header { background: white; padding: 25px 6%; border-bottom: 1px solid #eee; }
        .brand { font-size: 29px; font-weight: 900; color: #101c2c; letter-spacing: -1px; }
        .tagline { color: #777; margin-top: 6px; font-size: 13px; }
        nav { background: #101c2c; padding: 15px 6%; display: flex; gap: 27px; flex-wrap: wrap; color: white; font-size: 13px; font-weight: bold; }
        nav a:hover { color: #e74747; }
        .container { max-width: 1100px; margin: 35px auto; padding: 0 20px; }
        .welcome { background: #101c2c; color: white; padding: 38px; border-radius: 8px; }
        .welcome small { color: #ff7777; font-weight: bold; letter-spacing: 2px; }
        .welcome h1 { font-size: clamp(28px, 5vw, 43px); line-height: 1.15; margin: 15px 0; }
        .welcome p { color: #d4d9e0; line-height: 1.7; max-width: 620px; }
        .section-title { margin: 35px 0 18px; font-size: 22px; color: #101c2c; border-left: 5px solid #e74747; padding-left: 12px; }
        .featured { background: white; padding: 28px; border-radius: 8px; border: 1px solid #eee; }
        .tag { color: #e74747; font-size: 11px; font-weight: bold; letter-spacing: 1px; }
        .featured h2 { color: #101c2c; font-size: 25px; line-height: 1.35; }
        .featured p, .card p { color: #666; line-height: 1.7; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; }
        .card { background: white; padding: 23px; border-radius: 8px; border: 1px solid #eee; }
        .card h3 { color: #101c2c; line-height: 1.4; }
        footer { margin-top: 50px; background: #101c2c; color: white; text-align: center; padding: 30px 15px; font-size: 13px; line-height: 1.8; }
        @media(max-width: 600px) {
          header { padding: 22px 5%; }
          .brand { font-size: 24px; }
          nav { gap: 18px; padding: 14px 5%; }
          .welcome { padding: 27px 22px; }
          .featured { padding: 22px; }
        }
      `}</style>

      <div className="top">
        FUOYE CAMPUS NEWS HUB | GROUP 11
      </div>

      <header>
        <div className="brand">CAMPUS NEWS HUB.</div>
        <div className="tagline">
          Your Campus. Your Stories. Your Voice.
        </div>
      </header>

      <nav>
        <a href="/">HOME</a>
        <a href="#education">EDUCATION</a>
        <a href="#campus">CAMPUS NEWS</a>
        <a href="#students">STUDENT AFFAIRS</a>
        <a href="#about">ABOUT US</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <div className="container">
        <section className="welcome">
          <small>WELCOME TO CAMPUS NEWS HUB</small>
          <h1>Your Source for Campus News and Student Stories.</h1>
          <p>
            Stay informed with educational updates, campus developments,
            student affairs and important stories from the university community.
          </p>
        </section>

        <h2 className="section-title">TOP STORY</h2>

        <article className="featured" id="education">
          <div className="tag">EDUCATION • DECEMBER 2026</div>
          <h2>{articles[0].title}</h2>
          <p>{articles[0].description}</p>
          <a href="#article" style={{ color: "#e74747", fontWeight: "bold" }}>
            READ LATEST STORY →
          </a>
        </article>

        <h2 className="section-title">MORE FROM CAMPUS</h2>

        <div className="cards">
          {articles.slice(1).map((article, index) => (
            <article className="card" id={index === 0 ? "campus" : "students"} key={article.title}>
              <div className="tag">{article.category}</div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
            </article>
          ))}
        </div>

        <section id="article" style={{ marginTop: 35, background: "white", padding: 25, borderRadius: 8 }}>
          <div className="tag">FEATURED EDUCATION REPORT</div>
          <h2 style={{ color: "#101c2c" }}>{articles[0].title}</h2>
          <p>
            Federal University Oye-Ekiti (FUOYE) has introduced a new programme
            aimed at strengthening students' reading habits, comprehension,
            public speaking and communication skills.
          </p>
          <p>
            The programme was inaugurated on Monday and will feature practical
            reading sessions, speech exercises, group discussions and public
            presentations.
          </p>
          <p>
            According to the university management, the initiative is designed
            to prepare students for the communication demands of academic,
            professional and social life.
          </p>
          <p>
            Some students have welcomed the development, expressing hope that
            it will improve their confidence and academic performance.
          </p>
          <p>
            The initiative is expected to provide students with opportunities
            to develop practical communication skills beyond the conventional
            classroom experience.
          </p>
        </section>

        <section id="about" style={{ marginTop: 35 }}>
          <h2 className="section-title">ABOUT US</h2>
          <p>
            Campus News Hub is an online news platform dedicated to providing
            students with educational updates, campus news, student affairs
            and important developments within the university community.
          </p>
        </section>

        <section id="contact">
          <h2 className="section-title">CONTACT US</h2>
          <p>Have a campus story or update to share? Get in touch with our editorial team.</p>
        </section>
      </div>

      <footer>
        <strong>CAMPUS NEWS HUB</strong>
        <br />
        Your Campus. Your Stories. Your Voice.
        <br />
        © 2026 Campus News Hub. Group 11.
      </footer>
    </main>
  );
}
