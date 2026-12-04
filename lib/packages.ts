export type PackageInfo = {
  name: string;
  title: string;
  tag: string;
  glyph: string;
  desc: string;
  bg: string;
  fg: string;
  repo: string;
};

export const packages: PackageInfo[] = [
  {
    name: "uuid",
    title: "UUID",
    tag: "Identifiers",
    glyph: "id",
    desc: "Generate and parse UUIDs.",
    bg: "rgba(45,212,191,0.12)",
    fg: "#5eead4",
    repo: "https://github.com/base-encode/uuid",
  },
  {
    name: "crypto",
    title: "Crypto",
    tag: "Security",
    glyph: "#",
    desc: "Cryptography helpers.",
    bg: "rgba(251,191,36,0.12)",
    fg: "#fcd34d",
    repo: "https://github.com/base-encode/crypto",
  },
  {
    name: "godotenv",
    title: "Godotenv",
    tag: "Environment",
    glyph: "env",
    desc: "Load variables from .env files.",
    bg: "rgba(74,222,128,0.12)",
    fg: "#86efac",
    repo: "https://github.com/base-encode/godotenv",
  },
  {
    name: "base58",
    title: "Base58",
    tag: "Encoding",
    glyph: "58",
    desc: "Base58 encoding and decoding.",
    bg: "rgba(56,189,248,0.12)",
    fg: "#7dd3fc",
    repo: "https://github.com/base-encode/base58",
  },
  {
    name: "base62",
    title: "Base62",
    tag: "Encoding",
    glyph: "62",
    desc: "Base62 encoding and decoding.",
    bg: "rgba(129,140,248,0.14)",
    fg: "#a5b4fc",
    repo: "https://github.com/base-encode/base62",
  },
  {
    name: "base85",
    title: "Base85",
    tag: "Encoding",
    glyph: "85",
    desc: "Base85 encoding and decoding.",
    bg: "rgba(167,139,250,0.14)",
    fg: "#c4b5fd",
    repo: "https://github.com/base-encode/base85",
  },
];

export const promises = [
  {
    t: "Every version is pinned",
    d: "Once a version is published, its checksum is recorded in sum.golang.org. If the code ever changed, go would refuse to build.",
    icon: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
  },
  {
    t: "Read the source first",
    d: "go mod download gives you every file of a package. Review it before you import it.",
    icon: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  },
  {
    t: "No custom tooling",
    d: "Downloads come from proxy.golang.org, the same proxy that serves every other Go module.",
    icon: "M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z",
  },
  {
    t: "Small and focused",
    d: "One job per package, so there is less code to review and less to trust.",
    icon: "M21 16V8l-9-5-9 5v8l9 5 9-5zM3.3 7L12 12l8.7-5M12 22V12",
  },
];

export const steps = [
  { n: 1, t: "You run go get", d: "The Go toolchain asks golibs.io where the package lives." },
  { n: 2, t: "golibs.io answers", d: "It returns go-import metadata pointing to the source repository." },
  { n: 3, t: "Go does the rest", d: "The module proxy downloads it and the checksum database verifies it." },
];

export const infra = [
  { k: "Import path", v: "golibs.io" },
  { k: "Download", v: "proxy.golang.org" },
  { k: "Integrity", v: "sum.golang.org" },
  { k: "Docs", v: "pkg.go.dev" },
];

export const faqs = [
  {
    q: "Why a golibs.io import path?",
    a: "The import path stays the same even if the repositories move, so your code never has to change.",
  },
  {
    q: "What happens if I open golibs.io/base58 in a browser?",
    a: "You are taken to the package documentation on pkg.go.dev.",
  },
  {
    q: "How are versions handled?",
    a: "With normal semantic-version tags, like any other Go module.",
  },
  {
    q: "How do I know the code wasn’t changed after release?",
    a: "Each version’s checksum is stored in sum.golang.org, a public log run by the Go team. go checks every download against it and stops if anything differs.",
  },
  {
    q: "Should I review golibs.io/crypto before using it?",
    a: "Yes. Review any crypto code you depend on. Run go mod download -json golibs.io/crypto to get the full source and read it first.",
  },
  {
    q: "How do I report a security issue?",
    a: "Email security@golibs.io. Please don’t post security issues in public.",
  },
];

export function findPackage(name: string) {
  return packages.find((pkg) => pkg.name === name);
}
