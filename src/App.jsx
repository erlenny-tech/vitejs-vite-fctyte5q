import React, { useState } from "react";

const images = {
  hero: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=85",
  basis: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
  medium: "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?auto=format&fit=crop&w=1200&q=85",
  premium: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=85",
};

const products = [
  {
    name: "ForSove Basis",
    price: "1 020 kr",
    label: "Essential",
    headline: "Funksjonelt sengetøy uten unødvendig støy.",
    description:
      "Et lett, friskt og robust sengesett for hverdagsnetter. For deg som vil ha bedre komfort, bedre pusteevne og et enklere møte med funksjonelt sengetøy.",
    bullets: [
      "Lett og pustende",
      "God hverdagskomfort",
      "Tåler hyppig vask",
      "Rimelig inngang",
    ],
    cta: "Velg Basis",
    image: images.basis,
  },
  {
    name: "ForSove Mellomrom",
    price: "2 300 kr",
    label: "Core",
    headline: "Vår mest balanserte nattpakke.",
    description:
      "ForSove Mellomrom kombinerer temperaturfølelse, hudkomfort og slitestyrke i et sengesett som passer de fleste kropper, de fleste hjem og de fleste netter.",
    bullets: [
      "Balansert temperatur",
      "Glattere hudkontakt",
      "Komfort for helårsbruk",
      "Vår anbefaling",
    ],
    cta: "Velg Mellomrom",
    image: images.medium,
    highlighted: true,
  },
  {
    name: "ForSove Nullpunkt",
    price: "11 000 kr",
    label: "Summit",
    headline: "Det mest presise sengesettet vi lager.",
    description:
      "Premiumversjonen for deg som tar søvn, hud og restitusjon på alvor. Mer raffinert hudfølelse, mer gjennomarbeidet tekstilopplevelse og maksimal ForSove-komfort.",
    bullets: [
      "Beste materialnivå",
      "Premium hudfølelse",
      "Maksimal komfort",
      "For krevende netter",
    ],
    cta: "Velg Nullpunkt",
    image: images.premium,
  },
];

const benefits = [
  {
    title: "Temperatur",
    text: "Utviklet for en mer behagelig nattfølelse når kroppen blir varm, urolig eller klam.",
  },
  {
    title: "Pusteevne",
    text: "Tekstiler som kjennes lettere, friskere og mer responsive mot kroppen gjennom natta.",
  },
  {
    title: "Hudkontakt",
    text: "Mykere, glattere og mer behagelig kontakt mot ansikt, hår og kropp.",
  },
  {
    title: "Slitestyrke",
    text: "Laget for bruk, vask, svette, søvn og alt det usynlige en seng faktisk må tåle.",
  },
];

function Button({ children, href = "#", variant = "dark" }) {
  return (
    <a className={`button button-${variant}`} href={href}>
      {children}
    </a>
  );
}

function ImageBlock({ src, alt, className = "" }) {
  return (
    <div className={`image-block ${className}`}>
      <img src={src} alt={alt} />
    </div>
  );
}

export default function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <>
      <style>{css}</style>

      <div className="page">
        <header className="header">
          <div className="nav">
            <a href="#top" className="logo">
              ForSove
            </a>

            <nav className="nav-links">
              <a href="#system">Systemet</a>
              <a href="#produkter">Produkter</a>
              <a href="#laken">Laken</a>
              <a href="#faq">FAQ</a>
            </nav>

            <Button href="#interesse">Tidlig tilgang</Button>
          </div>
        </header>

        <main id="top">
          <section className="hero section-grid">
            <div className="hero-copy">
              <div className="eyebrow">Funksjonelt sengetøy for ekte netter</div>

              <h1>Bygget for kroppen. Laget for natta.</h1>

              <p className="lead">
                ForSove lager funksjonelt sengetøy for hud, temperatur, søvn og
                restitusjon. Naturlig i følelsen. Presist i funksjonen.
              </p>

              <div className="hero-actions">
                <Button href="#produkter">Se produktene</Button>
                <Button href="#system" variant="light">
                  Hvordan det virker
                </Button>
              </div>
            </div>

            <div className="hero-image-wrap">
              <ImageBlock
                src={images.hero}
                alt="Seng med rolig og naturlig sengetøy"
                className="hero-image"
              />

              <div className="hero-card">
                <span>Material first</span>
                <p>
                  Pusteevne, hudkontakt og temperaturfølelse i samme system.
                </p>
              </div>
            </div>
          </section>

          <section id="system" className="dark-section">
            <div className="container">
              <div className="two-col bottom-align">
                <div>
                  <p className="section-label">ForSove-systemet</p>
                  <h2>Sengetøy med teknisk ro.</h2>
                </div>

                <div className="dark-text">
                  <p>
                    ForSove er ikke laget for å se ut som et hotellrom. Det er
                    laget for det kroppen faktisk gjør om natta: regulerer varme,
                    restituerer, beveger seg, svetter og møter tekstil i time
                    etter time.
                  </p>
                  <p>
                    Derfor kombinerer vi en naturlig, lavmælt visuell stil med
                    tydelige funksjoner: pusteevne, hudkontakt, temperaturfølelse
                    og slitestyrke.
                  </p>
                </div>
              </div>

              <div className="benefit-grid">
                {benefits.map((benefit) => (
                  <div className="benefit-card" key={benefit.title}>
                    <div className="benefit-icon">◒</div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="container split-section">
            <ImageBlock
              src={images.medium}
              alt="Naturlig soverom med funksjonelt sengetøy"
              className="tall-image"
            />

            <div className="split-copy">
              <p className="section-label dark-label">Hvorfor ForSove finnes</p>
              <h2>Alt rundt søvn har utviklet seg. Bortsett fra sengetøyet.</h2>

              <p>
                Vi har klokker som måler søvn, madrasser med avansert
                konstruksjon og hudpleierutiner med flere steg enn et offentlig
                skjema.
              </p>

              <p>
                Og så legger vi ansiktet ned i et tilfeldig putetrekk og håper på
                det beste. Det gir ikke mening.
              </p>

              <p className="strong">
                ForSove er laget for gapet mellom søvn, hudpleie og restitusjon.
              </p>
            </div>
          </section>

          <section id="produkter" className="product-section">
            <div className="container">
              <div className="section-heading-row">
                <div>
                  <p className="section-label dark-label">Produkter</p>
                  <h2>Velg nivået ditt.</h2>
                </div>

                <p>
                  Tre sengesett. Samme filosofi. Ulik intensitet. Fra
                  hverdagsfunksjon til kompromissløs nattkomfort.
                </p>
              </div>

              <div className="product-grid">
                {products.map((product) => (
                  <article
                    key={product.name}
                    className={`product-card ${
                      product.highlighted ? "highlighted" : ""
                    }`}
                  >
                    <ImageBlock src={product.image} alt={product.name} />

                    <div className="product-content">
                      <div className="product-top">
                        <span>{product.label}</span>
                        <strong>{product.price}</strong>
                      </div>

                      <h3>{product.name}</h3>
                      <h4>{product.headline}</h4>
                      <p>{product.description}</p>

                      <ul>
                        {product.bullets.map((bullet) => (
                          <li key={bullet}>✓ {bullet}</li>
                        ))}
                      </ul>

                      <Button
                        href="#interesse"
                        variant={product.highlighted ? "cream" : "dark"}
                      >
                        {product.cta}
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="laken" className="container laken-section">
            <div className="laken-card">
              <ImageBlock
                src={images.premium}
                alt="ForSove Flate laken og sengesett"
                className="laken-image"
              />

              <div className="laken-copy">
                <p className="section-label">Laken</p>
                <h2>ForSove Flate</h2>
                <h3>Lakenet som holder hele systemet sammen.</h3>

                <p>
                  Alt kroppen ligger mot bør ha en funksjon. ForSove Flate skal
                  ligge godt, føles riktig, puste, tåle vask og være behagelig
                  mot kroppen natt etter natt.
                </p>

                <div className="mini-grid">
                  <span>✓ Matcher sengesettene</span>
                  <span>✓ Bedre kroppskontakt</span>
                  <span>✓ Mer komplett sovemiljø</span>
                  <span>✓ Mindre friksjon, mer ro</span>
                </div>

                <Button href="#interesse" variant="cream">
                  Meld interesse for Flate
                </Button>
              </div>
            </div>
          </section>

          <section className="gallery-section">
            <div className="container">
              <div className="gallery-heading">
                <p className="section-label dark-label">I bruk</p>
                <h2>Naturlig i rommet. Funksjonelt mot kroppen.</h2>
              </div>

              <div className="gallery">
                <ImageBlock src={images.hero} alt="ForSove produktbilde 1" />
                <ImageBlock src={images.medium} alt="ForSove produktbilde 2" />
                <ImageBlock src={images.premium} alt="ForSove produktbilde 3" />
                <ImageBlock src={images.basis} alt="ForSove produktbilde 4" />
              </div>
            </div>
          </section>

          <section id="interesse" className="signup-section">
            <div className="signup-inner">
              <div className="mail-icon">✉</div>

              <h2>Få første tilgang.</h2>

              <p>
                Vi lanserer snart. Meld deg på for tidlig tilgang, testpris og
                beskjed når ForSove Basis, Mellomrom, Nullpunkt og Flate er
                klare.
              </p>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="E-postadressen din"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">Meld meg på</button>
              </form>

              {submitted && <strong>Takk. Du er på lista.</strong>}
            </div>
          </section>

          <section id="faq" className="container faq-section">
            <p className="section-label dark-label">FAQ</p>
            <h2>Spørsmål folk kommer til å stille.</h2>

            <div className="faq-list">
              <details>
                <summary>Hva betyr funksjonelt sengetøy?</summary>
                <p>
                  Sengetøy laget for mer enn utseende. Det skal ha en tydelig
                  jobb: føles bedre mot huden, puste bedre, bidra til mer
                  behagelig temperatur og tåle livet i senga.
                </p>
              </details>

              <details>
                <summary>
                  Hva er forskjellen på Basis, Mellomrom og Nullpunkt?
                </summary>
                <p>
                  Basis er inngangen. Mellomrom er vår mest balanserte løsning.
                  Nullpunkt er premiumversjonen for deg som vil ha den mest
                  kompromissløse ForSove-opplevelsen.
                </p>
              </details>

              <details>
                <summary>Selger dere laken også?</summary>
                <p>
                  Ja. ForSove Flate er lakenet vårt, laget for å passe sammen
                  med sengesettene og gi en mer komplett ForSove-opplevelse.
                </p>
              </details>

              <details>
                <summary>Er dette hudpleie?</summary>
                <p>
                  Ikke helt. Men putetrekket ditt er i kontakt med ansiktet ditt
                  mange timer hver natt. Materialet, friksjonen og følelsen betyr
                  noe.
                </p>
              </details>

              <details>
                <summary>Er dette sleep tech?</summary>
                <p>
                  Ikke med app, skjerm eller abonnement. ForSove bruker tekstil,
                  materialvalg og produktdesign for å gjøre senga smartere uten
                  å gjøre natta mer digital.
                </p>
              </details>
            </div>
          </section>
        </main>

        <footer>
          <div className="container footer-inner">
            <strong>ForSove</strong>
            <span>Funksjonelt sengetøy for ekte netter.</span>
          </div>
        </footer>
      </div>
    </>
  );
}

const css = `
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  background: #f2eee5;
  color: #171713;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
}

.page {
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(212, 198, 165, 0.45), transparent 32rem),
    #f2eee5;
}

.container {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
}

.header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(23, 23, 19, 0.1);
  background: rgba(242, 238, 229, 0.84);
  backdrop-filter: blur(20px);
}

.nav {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.logo {
  font-size: 22px;
  font-weight: 950;
  letter-spacing: -0.05em;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
  color: rgba(23, 23, 19, 0.68);
  font-size: 14px;
  font-weight: 750;
}

.nav-links a:hover {
  color: #171713;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 999px;
  font-weight: 850;
  font-size: 14px;
  transition: 180ms ease;
  border: 1px solid transparent;
}

.button-dark {
  background: #171713;
  color: #f2eee5;
}

.button-dark:hover {
  background: rgba(23, 23, 19, 0.86);
  transform: translateY(-1px);
}

.button-light {
  background: transparent;
  color: #171713;
  border-color: rgba(23, 23, 19, 0.22);
}

.button-light:hover {
  background: rgba(255, 255, 255, 0.48);
}

.button-cream {
  background: #f2eee5;
  color: #171713;
}

.button-cream:hover {
  background: rgba(242, 238, 229, 0.85);
  transform: translateY(-1px);
}

.section-grid {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 48px;
}

.hero {
  padding: 64px 0 96px;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.eyebrow {
  width: fit-content;
  margin-bottom: 28px;
  padding: 10px 16px;
  border-radius: 999px;
  border: 1px solid rgba(23, 23, 19, 0.1);
  background: rgba(255, 255, 255, 0.46);
  color: rgba(23, 23, 19, 0.76);
  font-size: 14px;
  font-weight: 850;
  box-shadow: 0 12px 28px rgba(23, 23, 19, 0.05);
}

h1,
h2,
h3,
h4,
p {
  margin: 0;
}

h1 {
  max-width: 780px;
  font-size: clamp(56px, 8vw, 116px);
  line-height: 0.89;
  letter-spacing: -0.08em;
  font-weight: 950;
}

h2 {
  font-size: clamp(44px, 6vw, 82px);
  line-height: 0.95;
  letter-spacing: -0.07em;
  font-weight: 950;
}

.lead {
  margin-top: 28px;
  max-width: 680px;
  color: rgba(23, 23, 19, 0.7);
  font-size: clamp(20px, 2vw, 27px);
  line-height: 1.45;
}

.hero-actions {
  margin-top: 36px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-image-wrap {
  position: relative;
}

.image-block {
  overflow: hidden;
  border-radius: 32px;
  background:
    linear-gradient(135deg, #d8d0c2, #b8ac98);
  box-shadow: 0 24px 70px rgba(23, 23, 19, 0.15);
}

.image-block img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-image {
  height: 720px;
}

.hero-card {
  position: absolute;
  left: 28px;
  right: 28px;
  bottom: 28px;
  max-width: 460px;
  padding: 22px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(0, 0, 0, 0.34);
  color: #fff;
  backdrop-filter: blur(18px);
}

.hero-card span {
  display: block;
  margin-bottom: 10px;
  color: rgba(255, 255, 255, 0.66);
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.hero-card p {
  font-size: 24px;
  line-height: 1.05;
  letter-spacing: -0.04em;
  font-weight: 950;
}

.dark-section {
  padding: 96px 0;
  background: #171713;
  color: #f2eee5;
}

.two-col {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 56px;
}

.bottom-align {
  align-items: end;
}

.section-label {
  margin-bottom: 18px;
  color: rgba(242, 238, 229, 0.48);
  font-size: 13px;
  font-weight: 950;
  text-transform: uppercase;
  letter-spacing: 0.24em;
}

.dark-label {
  color: rgba(23, 23, 19, 0.45);
}

.dark-text {
  max-width: 680px;
  color: rgba(242, 238, 229, 0.72);
  font-size: 18px;
  line-height: 1.75;
}

.dark-text p + p {
  margin-top: 20px;
}

.benefit-grid {
  margin-top: 56px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.benefit-card {
  min-height: 280px;
  padding: 30px;
  border-radius: 28px;
  border: 1px solid rgba(242, 238, 229, 0.1);
  background: rgba(255, 255, 255, 0.055);
}

.benefit-icon {
  margin-bottom: 48px;
  color: #d4c6a5;
  font-size: 30px;
}

.benefit-card h3 {
  margin-bottom: 12px;
  font-size: 26px;
  letter-spacing: -0.04em;
  font-weight: 950;
}

.benefit-card p {
  color: rgba(242, 238, 229, 0.65);
  line-height: 1.55;
}

.split-section {
  padding: 96px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: center;
}

.tall-image {
  height: 640px;
}

.split-copy p {
  max-width: 620px;
  margin-top: 22px;
  color: rgba(23, 23, 19, 0.68);
  font-size: 18px;
  line-height: 1.7;
}

.split-copy .section-label {
  margin-top: 0;
}

.split-copy .strong {
  color: #171713;
  font-weight: 850;
}

.product-section {
  padding: 96px 0;
  background: #e7dfd0;
}

.section-heading-row {
  margin-bottom: 48px;
  display: grid;
  grid-template-columns: 1fr 0.72fr;
  gap: 48px;
  align-items: end;
}

.section-heading-row > p {
  color: rgba(23, 23, 19, 0.65);
  font-size: 18px;
  line-height: 1.65;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.product-card {
  overflow: hidden;
  border-radius: 32px;
  border: 1px solid rgba(23, 23, 19, 0.1);
  background: #f7f3eb;
  color: #171713;
  box-shadow: 0 12px 34px rgba(23, 23, 19, 0.08);
  transition: 220ms ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 70px rgba(23, 23, 19, 0.16);
}

.product-card.highlighted {
  background: #171713;
  color: #f2eee5;
  border-color: #171713;
}

.product-card .image-block {
  height: 430px;
  border-radius: 0;
  box-shadow: none;
}

.product-card img {
  transition: 700ms ease;
}

.product-card:hover img {
  transform: scale(1.045);
}

.product-content {
  padding: 30px;
}

.product-top {
  margin-bottom: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-top span {
  padding: 8px 12px;
  border-radius: 999px;
  background: #171713;
  color: #f2eee5;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.highlighted .product-top span {
  background: #d4c6a5;
  color: #171713;
}

.product-top strong {
  font-size: 20px;
  letter-spacing: -0.03em;
}

.product-card h3 {
  font-size: 32px;
  font-weight: 950;
  letter-spacing: -0.055em;
}

.product-card h4 {
  margin-top: 12px;
  color: rgba(23, 23, 19, 0.76);
  font-size: 21px;
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.highlighted h4 {
  color: rgba(242, 238, 229, 0.86);
}

.product-card p {
  margin-top: 22px;
  color: rgba(23, 23, 19, 0.64);
  line-height: 1.65;
}

.highlighted p {
  color: rgba(242, 238, 229, 0.68);
}

.product-card ul {
  margin: 28px 0 28px;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 12px;
  font-size: 14px;
  font-weight: 780;
}

.laken-section {
  padding: 96px 0;
}

.laken-card {
  overflow: hidden;
  border-radius: 36px;
  background: #171713;
  color: #f2eee5;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  box-shadow: 0 26px 80px rgba(23, 23, 19, 0.18);
}

.laken-image {
  min-height: 560px;
  border-radius: 0;
  box-shadow: none;
}

.laken-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 54px;
}

.laken-copy h3 {
  margin-top: 24px;
  color: rgba(242, 238, 229, 0.86);
  font-size: 27px;
  line-height: 1.15;
  letter-spacing: -0.04em;
}

.laken-copy p {
  margin-top: 24px;
  color: rgba(242, 238, 229, 0.68);
  font-size: 18px;
  line-height: 1.7;
}

.mini-grid {
  margin: 32px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.mini-grid span {
  padding: 16px;
  border-radius: 18px;
  border: 1px solid rgba(242, 238, 229, 0.1);
  background: rgba(255, 255, 255, 0.055);
  font-size: 14px;
  font-weight: 780;
}

.gallery-section {
  padding: 96px 0;
  background: #f7f3eb;
}

.gallery-heading {
  max-width: 760px;
  margin-bottom: 48px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.gallery .image-block {
  min-height: 340px;
  box-shadow: 0 14px 46px rgba(23, 23, 19, 0.1);
}

.gallery .image-block:first-child {
  grid-column: span 2;
  grid-row: span 2;
}

.signup-section {
  padding: 96px 20px;
  background: #171713;
  color: #f2eee5;
}

.signup-inner {
  width: min(780px, 100%);
  margin: 0 auto;
  text-align: center;
}

.mail-icon {
  width: 58px;
  height: 58px;
  margin: 0 auto 32px;
  border-radius: 50%;
  background: #d4c6a5;
  color: #171713;
  display: grid;
  place-items: center;
  font-size: 24px;
}

.signup-inner p {
  max-width: 680px;
  margin: 28px auto 0;
  color: rgba(242, 238, 229, 0.68);
  font-size: 18px;
  line-height: 1.65;
}

.signup-inner form {
  margin: 36px auto 0;
  max-width: 620px;
  display: flex;
  gap: 12px;
}

.signup-inner input {
  flex: 1;
  min-height: 58px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid rgba(242, 238, 229, 0.18);
  background: #f2eee5;
  color: #171713;
  font-size: 16px;
  outline: none;
}

.signup-inner button {
  min-height: 58px;
  padding: 0 26px;
  border: 0;
  border-radius: 999px;
  background: #d4c6a5;
  color: #171713;
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
}

.signup-inner strong {
  display: block;
  margin-top: 20px;
  color: #d4c6a5;
}

.faq-section {
  padding: 96px 0;
}

.faq-section h2 {
  margin-bottom: 40px;
}

.faq-list {
  display: grid;
  gap: 14px;
}

details {
  padding: 24px;
  border-radius: 24px;
  border: 1px solid rgba(23, 23, 19, 0.1);
  background: rgba(255, 255, 255, 0.5);
}

details[open] {
  background: #fff;
}

summary {
  cursor: pointer;
  font-size: 20px;
  font-weight: 950;
  letter-spacing: -0.035em;
}

details p {
  margin-top: 16px;
  color: rgba(23, 23, 19, 0.66);
  line-height: 1.65;
}

footer {
  padding: 32px 0;
  border-top: 1px solid rgba(23, 23, 19, 0.1);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: rgba(23, 23, 19, 0.6);
  font-size: 14px;
}

.footer-inner strong {
  color: #171713;
}

@media (max-width: 900px) {
  .nav-links {
    display: none;
  }

  .section-grid,
  .two-col,
  .split-section,
  .section-heading-row,
  .laken-card {
    grid-template-columns: 1fr;
  }

  .hero {
    padding-top: 44px;
  }

  .hero-image {
    height: 520px;
  }

  .benefit-grid,
  .product-grid {
    grid-template-columns: 1fr;
  }

  .gallery {
    grid-template-columns: 1fr 1fr;
  }

  .gallery .image-block:first-child {
    grid-column: span 2;
  }

  .laken-copy {
    padding: 34px;
  }
}

@media (max-width: 620px) {
  .container,
  .section-grid,
  .nav {
    width: min(100% - 28px, 1180px);
  }

  .header .button {
    display: none;
  }

  h1 {
    font-size: 58px;
  }

  h2 {
    font-size: 46px;
  }

  .hero-image {
    height: 440px;
  }

  .hero-card {
    left: 16px;
    right: 16px;
    bottom: 16px;
  }

  .hero-card p {
    font-size: 20px;
  }

  .dark-section,
  .product-section,
  .gallery-section,
  .signup-section,
  .faq-section,
  .split-section,
  .laken-section {
    padding-top: 72px;
    padding-bottom: 72px;
  }

  .gallery {
    grid-template-columns: 1fr;
  }

  .gallery .image-block:first-child {
    grid-column: span 1;
  }

  .mini-grid {
    grid-template-columns: 1fr;
  }

  .signup-inner form {
    flex-direction: column;
  }

  .signup-inner button {
    width: 100%;
  }

  .footer-inner {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
}
`;