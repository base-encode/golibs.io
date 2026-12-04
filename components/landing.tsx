"use client";

import { useEffect, useState } from "react";
import { faqs, infra, packages, promises, steps } from "@/lib/packages";
import { Mark } from "@/components/mark";

const display = "var(--font-display), sans-serif";
const mono = "var(--font-mono), ui-monospace, monospace";
const sans = "var(--font-inter), sans-serif";

const orbs = [
  { width: 620, background: "rgba(56,189,248,0.2)", top: "20%", left: "-200px", duration: "16s" },
  { width: 560, background: "rgba(139,92,246,0.2)", top: "30%", right: "-160px", duration: "19s", delay: "-4s" },
  { width: 520, background: "rgba(45,212,191,0.14)", top: "46%", left: "30%", duration: "14s", delay: "-8s" },
  { width: 600, background: "rgba(129,140,248,0.2)", top: "60%", left: "-180px", duration: "18s", delay: "-2s" },
  { width: 560, background: "rgba(56,189,248,0.18)", top: "74%", right: "-140px", duration: "15s", delay: "-6s" },
  { width: 640, background: "rgba(192,132,252,0.16)", top: "86%", left: "35%", duration: "20s", delay: "-10s" },
];

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

export function Landing() {
  const [copied, setCopied] = useState<string | null>(null);
  const [open, setOpen] = useState(0);
  const [typed, setTyped] = useState(0);
  const ticker = [...packages, ...packages, ...packages, ...packages];

  useEffect(() => {
    const id = window.setInterval(() => setTyped((n) => n + 1), 7200);
    return () => window.clearInterval(id);
  }, []);

  function copy(id: string, text: string) {
    void writeClipboard(text);
    setCopied(id);
    window.setTimeout(() => setCopied((current) => (current === id ? null : current)), 1500);
  }

  return (
    <div className="pg" style={{ position: "relative", overflowX: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div className="aurora" />
        <div className="stars far" />
        <div className="stars mid" />
        <div className="stars near" />
        {orbs.map((orb) => (
          <div
            key={`${orb.top}-${orb.left ?? orb.right}`}
            className="orb"
            style={{
              width: orb.width,
              height: orb.width,
              background: orb.background,
              top: orb.top,
              left: orb.left,
              right: orb.right,
              animationDuration: orb.duration,
              animationDelay: orb.delay,
            }}
          />
        ))}
        <div className="shoot" style={{ top: "16%", left: "88%" }} />
        <div className="shoot" style={{ top: "36%", left: "70%", animationDelay: "2.6s", animationDuration: "8s" }} />
        <div className="shoot" style={{ top: "58%", left: "92%", animationDelay: "5.1s", animationDuration: "9s" }} />
        <div className="shoot" style={{ top: "78%", left: "64%", animationDelay: "7.4s", animationDuration: "7.5s" }} />
      </div>

      <header style={{ position: "sticky", top: 0, zIndex: 20, padding: "16px 20px 0" }}>
        <div
          className="up"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "10px 10px 10px 22px",
            background: "rgba(14,21,40,0.78)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(125,211,252,0.22)",
            borderRadius: 18,
            boxShadow: "0 16px 40px -16px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, color: "#f4f7fc", fontFamily: display, fontWeight: 700 }}>
            <Mark id="bgH" size={38} />
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.035em", color: "#ffffff" }}>GoLibs</span>
          </a>
          <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: 4, fontSize: 15, fontWeight: 500 }}>
            {[
              ["#packages", "Packages"],
              ["#why", "Why GoLibs"],
              ["#resolve", "How it works"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a key={href} className="nl" href={href} style={{ color: "#c3ccdf", padding: "10px 16px", borderRadius: 10 }}>
                {label}
              </a>
            ))}
          </nav>
          <a className="btn" href="#packages" style={{ display: "inline-flex", alignItems: "center", background: "#f4f7fc", color: "#05080f", fontWeight: 600, fontSize: 15, padding: "0 18px", minHeight: 44, borderRadius: 12 }}>
            Get started
          </a>
        </div>
      </header>

      <section id="top" style={{ position: "relative", marginTop: -86, padding: "190px 0 104px", overflow: "hidden" }}>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            animation: "grid 6s linear infinite",
            backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, #000, transparent)",
          }}
        />
        <div aria-hidden="true" className="orb" style={{ width: 560, height: 560, background: "rgba(56,189,248,0.28)", top: -160, right: -80, animationDuration: "11s" }} />
        <div aria-hidden="true" className="orb" style={{ width: 460, height: 460, background: "rgba(139,92,246,0.24)", bottom: -200, left: -120, animationDuration: "13s", animationDelay: "-5s" }} />
        <div aria-hidden="true" className="orb" style={{ width: 340, height: 340, background: "rgba(45,212,191,0.16)", top: "30%", left: "38%", animationDuration: "9s", animationDelay: "-3s" }} />
        <div aria-hidden="true" style={{ position: "absolute", width: 1400, height: 1400, left: "50%", top: -760, marginLeft: -700, borderRadius: "50%", background: "conic-gradient(from 0deg, #38bdf8, #818cf8, #c084fc, #2dd4bf, #38bdf8)", filter: "blur(140px)", opacity: 0.22, animation: "spin 28s linear infinite" }} />
        <div aria-hidden="true" className="ring" style={{ width: 520, height: 520, left: "74%", top: "52%", margin: "-260px 0 0 -260px", animationDuration: "22s", color: "#7dd3fc" }}><i /></div>
        <div aria-hidden="true" className="ring" style={{ width: 780, height: 780, left: "74%", top: "52%", margin: "-390px 0 0 -390px", animationDuration: "38s", animationDirection: "reverse", color: "#c4b5fd", borderStyle: "dashed" }}><i /></div>
        <div aria-hidden="true" className="ring" style={{ width: 1060, height: 1060, left: "74%", top: "52%", margin: "-530px 0 0 -530px", animationDuration: "60s", color: "#5eead4", borderColor: "rgba(125,211,252,0.08)" }}><i /></div>
        <div aria-hidden="true" className="shoot" style={{ top: "18%", left: "88%" }} />
        <div aria-hidden="true" className="shoot" style={{ top: "8%", left: "60%", animationDelay: "3.5s" }} />
        <div className="wrap" style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 64, alignItems: "center" }}>
          <div style={{ flex: "1 1 480px", minWidth: 0 }}>
            <p className="up" style={{ margin: "0 0 24px", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 600, color: "#bae6fd", background: "rgba(56,189,248,0.08)", border: "1px solid rgba(125,211,252,0.25)", borderRadius: 999, padding: "6px 14px 6px 8px" }}>
              <span style={{ background: "#38bdf8", color: "#05080f", borderRadius: 999, padding: "1px 8px", fontSize: 12 }}>6 packages</span>
              Open source · checksum-verified by Go
            </p>
            <h1 className="up" style={{ margin: 0, fontFamily: display, fontSize: "clamp(48px, 6.4vw, 84px)", lineHeight: 0.98, letterSpacing: "-0.035em", color: "#f4f7fc", animationDelay: ".08s" }}>
              Go libraries
              <br />
              <span className="shine">you can verify.</span>
            </h1>
            <p className="up" style={{ margin: "28px 0 40px", fontSize: 19, color: "#a3aec6", maxWidth: 520, animationDelay: ".16s" }}>
              Encoding, UUIDs, crypto and validation for Go. Don’t take our word for it: every version is recorded in Go’s public checksum database, documented on pkg.go.dev, and open for you to read before you install.
            </p>
            <div className="up" style={{ display: "flex", flexWrap: "wrap", gap: 12, animationDelay: ".24s" }}>
              <a className="btn" href="#packages" style={{ background: "linear-gradient(135deg, #38bdf8, #818cf8)", color: "#05080f", fontWeight: 600, padding: "15px 26px", borderRadius: 14 }}>Browse packages</a>
              <a className="ghost" href="#resolve" style={{ border: "1px solid #26324f", color: "#e6ecf7", fontWeight: 600, padding: "15px 26px", borderRadius: 14 }}>How it works</a>
            </div>
          </div>
          <div className="up" style={{ flex: "1 1 440px", minWidth: 0, animationDelay: ".3s" }}>
            <div style={{ background: "rgba(10,15,29,0.85)", backdropFilter: "blur(10px)", border: "1px solid #1f2a47", borderRadius: 20, boxShadow: "0 40px 100px -30px rgba(0,0,0,0.8), 0 0 0 1px rgba(125,211,252,0.05)", overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 18px", borderBottom: "1px solid #1a2440" }}>
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#f87171" }} />
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#fbbf24" }} />
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#4ade80" }} />
                <span style={{ marginLeft: 10, fontSize: 13, color: "#7c88a3" }}>~/hello</span>
              </div>
              <pre key={typed} style={{ margin: 0, padding: "24px 24px 28px", fontSize: 14, lineHeight: 2, color: "#c3ccdf", minHeight: 168 }}>
                <span className="ty" style={{ ["--w" as string]: "31ch", animationDelay: ".6s" }}><span style={{ color: "#4b5b7c" }}>$</span> go mod init example.com/hello</span>
                <span className="ty" style={{ ["--w" as string]: "31ch", animationDelay: "1.7s" }}><span style={{ color: "#4b5b7c" }}>$</span> go get <span style={{ color: "#7dd3fc" }}>golibs.io/base58</span></span>
                <span className="ty" style={{ ["--w" as string]: "31ch", animationDelay: "2.8s", color: "#4ade80" }}>go: added golibs.io/base58</span>
                <span className="ty" style={{ ["--w" as string]: "31ch", animationDelay: "3.6s" }}><span style={{ color: "#4b5b7c" }}>$</span> go build ./... <span className="caret" /></span>
              </pre>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 12px 12px 20px", borderTop: "1px solid #1a2440", background: "#080d1a" }}>
                <code style={{ fontSize: 14, color: "#e6ecf7" }}>go get golibs.io/base58</code>
                <button type="button" onClick={() => copy("hero", "go get golibs.io/base58")} style={{ font: `600 13px ${sans}`, color: "#05080f", background: "#7dd3fc", border: 0, borderRadius: 9, padding: "0 16px", minHeight: 38, cursor: "pointer" }}>
                  {copied === "hero" ? "Copied ✓" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="tick" style={{ borderTop: "1px solid rgba(148,196,255,0.12)", borderBottom: "1px solid rgba(148,196,255,0.12)", background: "rgba(10,16,32,0.35)", backdropFilter: "blur(14px)", padding: "22px 0", overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}>
        <div className="track">
          {ticker.map((pkg, index) => (
            <span key={`${pkg.name}-${index}`} style={{ font: `500 18px ${mono}`, color: "#55627f", whiteSpace: "nowrap" }}>
              golibs.io/<span style={{ color: "#a3aec6" }}>{pkg.name}</span>
            </span>
          ))}
        </div>
      </div>

      <section id="packages" style={{ padding: "120px 0 96px" }}>
        <div className="wrap">
          <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 56px" }}>
            <p style={{ margin: "0 0 12px", color: "#7dd3fc", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 13 }}>Packages</p>
            <h2 style={{ margin: "0 0 16px", fontFamily: display, fontSize: "clamp(36px, 4.4vw, 54px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#f4f7fc" }}>Pick what you need. Nothing more.</h2>
            <p style={{ margin: 0, color: "#a3aec6", fontSize: 18 }}>Every package installs on its own. Copy the command and go.</p>
          </div>
          <div className="g">
            {packages.map((pkg) => {
              const cmd = `go get golibs.io/${pkg.name}`;
              const on = copied === pkg.name;
              return (
                <article key={pkg.name} className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div className="ico" style={{ width: 48, height: 48, borderRadius: 14, background: pkg.bg, color: pkg.fg, display: "flex", alignItems: "center", justifyContent: "center", font: `600 15px ${mono}` }}>{pkg.glyph}</div>
                    <div>
                      <h3 style={{ margin: 0, font: `600 22px ${display}`, color: "#f4f7fc", letterSpacing: "-0.01em" }}>{pkg.title}</h3>
                      <div style={{ fontSize: 13, color: "#7c88a3" }}>{pkg.tag}</div>
                    </div>
                  </div>
                  <p style={{ margin: 0, color: "#a3aec6", fontSize: 15, flex: 1 }}>{pkg.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, background: "rgba(5,8,15,0.55)", border: "1px solid rgba(148,196,255,0.14)", borderRadius: 12, padding: "6px 6px 6px 16px" }}>
                    <code style={{ fontSize: 13.5, color: "#e6ecf7", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><span style={{ color: "#4b5b7c" }}>$ </span>{cmd}</code>
                    <button type="button" onClick={() => copy(pkg.name, cmd)} aria-label={`Copy install command for ${pkg.title}`} style={{ font: `600 12.5px ${sans}`, color: on ? "#05080f" : "#dbe3f1", background: on ? "#4ade80" : "#18223c", border: 0, borderRadius: 8, padding: "0 14px", minHeight: 36, cursor: "pointer" }}>
                      {on ? "Copied ✓" : "Copy"}
                    </button>
                  </div>
                  <a href={`https://pkg.go.dev/golibs.io/${pkg.name}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, minHeight: 32 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM20 17v4H6.5A2.5 2.5 0 0 1 4 18.5" />
                    </svg>
                    pkg.go.dev/golibs.io/{pkg.name} →
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="why" style={{ padding: "96px 0" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 340px", minWidth: 0, position: "sticky", top: 120 }}>
            <p style={{ margin: "0 0 12px", color: "#7dd3fc", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 13 }}>Why GoLibs</p>
            <h2 style={{ margin: "0 0 18px", fontFamily: display, fontSize: "clamp(36px, 4.4vw, 54px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#f4f7fc" }}>Nothing hidden. Nothing to take on faith.</h2>
            <p style={{ margin: 0, color: "#a3aec6", fontSize: 18 }}>GoLibs uses only Go’s own public infrastructure, so you can check every claim on this page with standard Go commands.</p>
          </div>
          <div style={{ flex: "999 1 560px", minWidth: 0, display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {promises.map((item) => (
              <div key={item.t} className="card">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginBottom: 16 }}>
                  <path d={item.icon} />
                </svg>
                <h3 style={{ margin: "0 0 8px", fontFamily: display, fontSize: 20, color: "#f4f7fc" }}>{item.t}</h3>
                <p style={{ margin: 0, color: "#a3aec6", fontSize: 15 }}>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="resolve" style={{ padding: "96px 0" }}>
        <div className="wrap">
          <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 64px" }}>
            <p style={{ margin: "0 0 12px", color: "#7dd3fc", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 13 }}>How it works</p>
            <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(36px, 4.4vw, 54px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#f4f7fc" }}>
              From <code style={{ fontSize: "0.8em", color: "#7dd3fc" }}>go get</code> to your build.
            </h2>
          </div>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {steps.map((step) => (
              <li key={step.n} className="glass" style={{ position: "relative", padding: "32px 28px", borderRadius: 18, border: "1px solid #1a2440" }}>
                <div className="shine" style={{ font: `700 56px ${display}`, lineHeight: 1, marginBottom: 18 }}>0{step.n}</div>
                <h3 style={{ margin: "0 0 8px", fontFamily: display, fontSize: 21, color: "#f4f7fc" }}>{step.t}</h3>
                <p style={{ margin: 0, color: "#a3aec6", fontSize: 15 }}>{step.d}</p>
              </li>
            ))}
          </ol>
          <div style={{ display: "grid", gap: 1, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", marginTop: 40, background: "rgba(148,196,255,0.12)", border: "1px solid rgba(148,196,255,0.14)", borderRadius: 16, overflow: "hidden", backdropFilter: "blur(18px)" }}>
            {infra.map((item) => (
              <div key={item.k} style={{ background: "rgba(10,16,32,0.55)", padding: "20px 24px" }}>
                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#7c88a3" }}>{item.k}</div>
                <code style={{ fontSize: 14.5, color: "#e6ecf7" }}>{item.v}</code>
              </div>
            ))}
          </div>
          <div className="glass" style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center", padding: 40, borderRadius: 24, border: "1px solid #1a2440" }}>
            <div style={{ flex: "1 1 340px", minWidth: 0 }}>
              <p style={{ margin: "0 0 12px", color: "#4ade80", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 13 }}>Verify it yourself</p>
              <h3 style={{ margin: "0 0 14px", fontFamily: display, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em", color: "#f4f7fc" }}>Two commands. No trust required.</h3>
              <p style={{ margin: 0, color: "#a3aec6", fontSize: 16 }}>Download the full source to read it, then let Go confirm that what you have matches the public checksum record.</p>
            </div>
            <pre style={{ flex: "1 1 420px", minWidth: 0, margin: 0, padding: 24, borderRadius: 16, background: "rgba(5,8,15,0.7)", border: "1px solid rgba(148,196,255,0.14)", fontSize: 14, lineHeight: 1.9, color: "#c3ccdf", overflowX: "auto" }}>
              <span style={{ color: "#4b5b7c" }}>$</span> go mod download -json golibs.io/base58{"\n"}
              <span style={{ color: "#7c88a3" }}># prints &quot;Dir&quot;: the folder with every source file</span>{"\n"}
              <span style={{ color: "#4b5b7c" }}>$</span> go mod verify{"\n"}
              <span style={{ color: "#4ade80" }}>all modules verified</span>
            </pre>
          </div>
        </div>
      </section>

      <section id="faq" style={{ padding: "112px 0" }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <h2 style={{ margin: "0 0 40px", fontFamily: display, fontSize: "clamp(36px, 4.4vw, 54px)", letterSpacing: "-0.03em", color: "#f4f7fc", textAlign: "center" }}>Questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map((item, index) => {
              const isOpen = open === index;
              return (
                <div key={item.q} style={{ background: "rgba(15,23,44,0.42)", backdropFilter: "blur(18px) saturate(140%)", border: `1px solid ${isOpen ? "#2f5b8a" : "#1a2440"}`, borderRadius: 14 }}>
                  <button type="button" onClick={() => setOpen(isOpen ? -1 : index)} aria-expanded={isOpen} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, background: "none", border: 0, color: "#f4f7fc", font: `600 17px ${sans}`, textAlign: "left", padding: "20px 24px", minHeight: 44, cursor: "pointer" }}>
                    {item.q}
                    <span style={{ flex: "none", width: 28, height: 28, borderRadius: "50%", background: "#131c33", color: "#7dd3fc", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, transform: isOpen ? "rotate(45deg)" : "none", transition: "transform .3s" }}>+</span>
                  </button>
                  {isOpen ? <p className="up" style={{ margin: 0, padding: "0 24px 22px", color: "#a3aec6", fontSize: 15.5, animationDuration: ".4s" }}>{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 0 120px" }}>
        <div className="wrap">
          <div className="glass" style={{ position: "relative", overflow: "hidden", borderRadius: 28, padding: "72px 40px", textAlign: "center", border: "1px solid #1f2a47" }}>
            <div aria-hidden="true" className="orb" style={{ width: 420, height: 420, background: "rgba(56,189,248,0.2)", top: -220, left: "50%", marginLeft: -210 }} />
            <h2 style={{ position: "relative", margin: "0 0 16px", fontFamily: display, fontSize: "clamp(34px, 4.4vw, 52px)", letterSpacing: "-0.03em", color: "#f4f7fc" }}>
              Start with one <span className="shine">go get</span>.
            </h2>
            <p style={{ position: "relative", margin: "0 auto 36px", maxWidth: 520, color: "#a3aec6", fontSize: 18 }}>Every package installs with a single command.</p>
            <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
              <a className="btn" href="#packages" style={{ background: "linear-gradient(135deg, #38bdf8, #818cf8)", color: "#05080f", fontWeight: 600, padding: "15px 26px", borderRadius: 14 }}>Browse packages</a>
              <a className="ghost" href="https://pkg.go.dev/search?q=golibs.io" style={{ border: "1px solid #26324f", color: "#e6ecf7", fontWeight: 600, padding: "15px 26px", borderRadius: 14 }}>Docs on pkg.go.dev</a>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid #121a2e", padding: "36px 0" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, fontSize: 14, color: "#7c88a3" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <Mark id="bgF" size={26} />
            <strong style={{ color: "#ffffff", fontFamily: display, letterSpacing: "-0.03em" }}>GoLibs</strong>
            {" "}— Go libraries you can verify.
          </span>
          <a href="#top">golibs.io</a>
        </div>
      </footer>
    </div>
  );
}
