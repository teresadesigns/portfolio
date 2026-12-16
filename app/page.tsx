import Link from "next/link";
import { Container } from "@/components/container";

export default function Home() {
  return (
    <div className="home-page" style={{ "--spacing-section": "170px" } as React.CSSProperties}>
      {/* Hero / Introduction */}
      <section id="hero">
        <Container size="wide">
          <p
            className="wordmark"
            style={{
              fontSize: "clamp(56px, 9vw, 104px)",
              lineHeight: 1,
              marginTop: "60px",
            }}
          >
            [teresa yeh]
          </p>
          <h1
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "clamp(30px, 5vw, 50px)",
              fontWeight: 600,
              color: "#525252",
              lineHeight: "normal",
              letterSpacing: "-1.2px",
              marginTop: "40px",
              maxWidth: "1096px",
            }}
          >
            studies what stands between{" "}<br className="br-desktop" />
            people and the support they need.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "16px",
              color: "#525252",
              lineHeight: "25px",
              letterSpacing: "-0.2px",
              marginTop: "50px",
              maxWidth: "827px",
            }}
          >
            UX Researcher. Currently an MS HCDE student at UW.{" "}<br className="br-desktop" />
            I focus on healthcare, behavior change, and long-term adoption,{" "}<br className="br-desktop" />
            with a background in industrial design and a master&apos;s thesis on swallowing training.
          </p>
          <div style={{ marginTop: "55px" }}>
            <Link href="/work" style={{ borderBottom: "none", color: "#525252", letterSpacing:"-0.2px", fontSize: "14px", textDecoration: "underline", textDecorationColor: "#525252", textUnderlineOffset: "5px" }}>
              See my [ work ] ↗
            </Link>
          </div>
        </Container>
      </section>

      {/* Selected Work */}
      <section id="selected-work" style={{ marginTop: "clamp(100px, 20vw, 200px)" }}>
        <Container size="wide">
          <p
            style={{
              fontSize: "14px",
              letterSpacing: "2px",
              textAlign: "center",
              color: "#525252",
              textTransform: "uppercase",
              marginBottom: "0px"
            }}
          >
            Selected Work
          </p>
        </Container>
        <Container size="wide">

          {/* CTAR — featured full-width card */}
          <article style={{ marginTop: "var(--spacing-block)" }}>
            <Link href="/work/ctar-training" className="work-card" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
              <div
                style={{
                  width: "100%",
                  height: "clamp(220px, 48.75vw, 546px)",
                  background: "#E8E8E8",
                  borderRadius: "4px",
                  marginTop: "50px",
                  overflow: "hidden",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/work/ctar/cover.jpg"
                  alt="An older woman eating a spoonful of food with a focused expression"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }}
                />
              </div>
              <div style={{ marginTop: "15px", maxWidth: "650px" }}>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "16px", color: "#525252", fontWeight: 600, letterSpacing:"-0.2px" }}>
                  The Adoption Gap: Why Older Adults Don&apos;t Keep Training?
                </p>
                <p style={{ marginTop: "0px", fontFamily: "var(--font-inter)", fontSize: "16px", color: "#525252",letterSpacing:"-0.2px",lineHeight: 1.5 }}>
                  Investigating how flow-informed interaction design influences engagement and continuous
                  intention to use in preventive swallowing training.
                </p>
                <div className="work-card-tags">
                  <p style={{ marginTop: "10px", fontFamily: "var(--font-inter)", fontSize: "16px", color: "#6E6E6E",letterSpacing:"-0.2px", lineHeight: 1.5 }}>
                    Research design · Moderated user testing · SEM analysis · Contextual observation ·
                    Interdisciplinary collaboration
                  </p>
                </div>
              </div>
            </Link>
          </article>

          {/* Deskes — full-width card */}
          <div
            style={{
              marginTop: "0px",
            }}
          >
            {/* Deskes */}
            <article>
              <Link href="/work/deskes" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
                <div
                  style={{
                    width: "100%",
                    height: "clamp(220px, 48.75vw, 546px)",
                    background: "#E8E8E8",
                    borderRadius: "4px",
                    marginTop: "50px",
                    overflow: "hidden",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/work/deskes/cover.jpg"
                    alt="Də'skəs home page with activity feed and AI assistant, tested in the study"
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
                  />
                </div>
                <div style={{ marginTop: "15px", maxWidth: "600px" }}>
                  <p style={{ fontFamily: "var(--font-inter)", fontSize: "16px", color: "#525252", fontWeight: 600, letterSpacing: "-0.2px" }}>
                    Də&apos;skəs Usability Study
                  </p>
                  <p style={{ marginTop: "0px", fontFamily: "var(--font-inter)", fontSize: "16px", color: "#525252", letterSpacing: "-0.2px", lineHeight: 1.5 }}>
                    End-to-end usability evaluation of a mental wellness social platform for young people
                    in Kenya.
                  </p>
                </div>
              </Link>
            </article>

            {/* SpendSense */}
            <article>
              <Link href="/work/spendsense" className="work-card" style={{ display: "block", borderBottom: "none", color: "inherit" }}>
                <div
                  style={{
                    width: "100%",
                    height: "clamp(220px, 48.75vw, 546px)",
                    background: "#E8E8E8",
                    borderRadius: "4px",
                    marginTop: "50px",
                    overflow: "hidden",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/work/spendsense/hero.jpg"
                    alt="SpendSense app screens: goal setting, visual tracking, budget rebalance, and personalized support"
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div style={{ marginTop: "15px", maxWidth: "600px" }}>
                  <p style={{ fontFamily: "var(--font-inter)", fontSize: "16px", color: "#525252", fontWeight: 600, letterSpacing: "-0.2px" }}>
                    SpendSense: a budget you can recover from
                  </p>
                  <p style={{ marginTop: "0px", fontFamily: "var(--font-inter)", fontSize: "16px", color: "#525252", letterSpacing: "-0.2px", lineHeight: 1.5 }}>
                    A budgeting app that helps early-career professionals rebalance after overspending, without guilt.
                  </p>
                  <div className="work-card-tags">
                    <p style={{ marginTop: "10px", fontFamily: "var(--font-inter)", fontSize: "16px", color: "#6E6E6E", letterSpacing: "-0.2px", lineHeight: 1.5 }}>
                      Survey &amp; interviews · Synthesis · Usability testing · Rebalance flow design
                    </p>
                  </div>
                </div>
              </Link>
            </article>

          </div>

          <div style={{ marginTop: "90px" }} />
        </Container>
      </section>

      <div
        style={{
          marginLeft: "calc(-1 * var(--page-padding-x))",
          marginRight: "calc(-1 * var(--page-padding-x))",
          borderTop: "1px solid var(--border)",
        }}
      />
      <Container size="wide">
        <div
          style={{
            marginTop: "30px",
            textAlign: "center",
          }}
        >
          <Link href="/work" style={{ color: "#525252", borderBottom: "none", fontSize: "14px", textDecoration: "underline", textDecorationColor: "#525252", textUnderlineOffset: "5px" }}>
            See more [ work ] ↗
          </Link>
        </div>
      </Container>

      {/* Thinking Out Loud */}
      <section id="thinking-out-loud">
        <Container size="wide">
          <p
            style={{
              fontSize: "14px",
              letterSpacing: "2px",
              textAlign: "center",
              color: "#525252",
              textTransform: "uppercase",
              marginTop: "clamp(140px, 25vw, 300px)",
              marginBottom: "0px",
            }}
          >
            Thinking Out Loud
          </p>

          <div
            style={{
              marginTop: "var(--spacing-block)",
              paddingTop: "var(--spacing-block)",
              paddingBottom: "var(--spacing-block)",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <p style={{ fontFamily: "var(--font-inter)", fontSize: "16px", color: "#6E6E6E", fontWeight: 600, letterSpacing: "-0.2px" }}>
              coming soon.
            </p>
            <p style={{ marginTop: "4px", fontFamily: "var(--font-inter)", fontSize: "16px", color: "#6E6E6E", fontWeight: 400, letterSpacing: "-0.2px" }}>
              my thoughts on trends, technology, design, and more.
            </p>
          </div>
        </Container>
      </section>

      {/* Playground Teaser */}
      <section
        id="playground-teaser"
        style={{ position: "relative", overflow: "hidden", marginTop: "clamp(140px, 25vw, 300px)" }}
      >
        <Container size="wide">
          {/* Decorative oval */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              paddingTop: "var(--spacing-block)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "min(660px, 100%)",
                aspectRatio: "660 / 260",
                borderRadius: "50%",
                border: "1px solid var(--accent)",
              }}
            >
              <span
                style={{
                  color: "var(--accent)",
                  textAlign: "center",
                  fontFamily: "var(--font-inter)",
                  fontSize: "clamp(40px, 10vw, 80px)",
                  fontWeight: 400,
                  lineHeight: 1,
                  letterSpacing: "-1.6px",
                }}
              >
                Playground
              </span>
            </div>
          </div>

          {/* "[ ]t" letterform beside "more?" + link, centered below the oval */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              columnGap: "clamp(40px, 8vw, 120px)",
              rowGap: "20px",
              marginTop: "clamp(60px, 10vw, 120px)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-serif), Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(90px, 15vw, 180px)",
                fontWeight: 400,
                color: "var(--accent)",
                lineHeight: 1,
                opacity: 0.25,
                userSelect: "none",
                pointerEvents: "none",
              }}
            >
              [ ]t
            </span>
            <div style={{ textAlign: "center" }}>
              <div aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", opacity: 0.2 }}>
                {[
                  { char: "m", rotate: "-8deg" },
                  { char: "o", rotate: "5deg" },
                  { char: "r", rotate: "-3deg" },
                  { char: "e", rotate: "10deg" },
                  { char: "?", rotate: "-6deg" },
                ].map(({ char, rotate }) => (
                  <span
                    key={char}
                    style={{
                      fontFamily: "var(--font-serif), Georgia, serif",
                      fontStyle: "italic",
                      fontSize: "clamp(50px, 8vw, 96px)",
                      fontWeight: 400,
                      color: "var(--accent)",
                      lineHeight: 1,
                      display: "inline-block",
                      transform: `rotate(${rotate})`,
                    }}
                  >
                    {char}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: "calc(var(--spacing-element) + 10px)" }}>
                <Link href="/playground" style={{ color: "#525252", borderBottom: "none", fontSize: "14px", textDecoration: "underline", textDecorationColor: "#525252", textUnderlineOffset: "5px" }}>
                  here you go ;P ↗
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Closing / CTA */}
      <section id="closing" style={{ marginTop: "clamp(120px, 21vw, 250px)" }}>
        <Container size="wide">
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
              color: "#525252",
              letterSpacing: "-0.2px",
              textAlign: "center",
            }}
          >
            Still curious about [ teresa ]?{" "}
            <a href="mailto:chyeh12@uw.edu" style={{ color: "#525252", borderBottom: "none", textDecoration: "underline", textDecorationColor: "#525252", textUnderlineOffset: "5px" }}>
              Let&apos;s connect!
            </a>
          </p>
        </Container>
      </section>
    </div>
  );
}
