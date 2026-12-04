import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { findPackage } from "@/lib/packages";

export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/").filter(Boolean);
  const name = parts[0];
  if (!name) return NextResponse.next();

  const pkg = findPackage(name);
  if (!pkg) return NextResponse.next();

  const major = parts.slice(1).find((part) => /^v(?:[2-9]|[1-9]\d+)$/.test(part));
  const importPath = major ? `golibs.io/${pkg.name}/${major}` : `golibs.io/${parts.join("/")}`;
  const modulePath = major ? `golibs.io/${pkg.name}/${major}` : `golibs.io/${pkg.name}`;

  if (request.nextUrl.searchParams.get("go-get") !== "1") {
    return NextResponse.redirect(`https://pkg.go.dev/${importPath}`);
  }

  const source = `${modulePath} ${pkg.repo} ${pkg.repo}/tree/master{/dir} ${pkg.repo}/blob/master{/dir}/{file}#L{line}`;
  const html = `<!DOCTYPE html>
<html><head>
<meta charset="utf-8">
<meta name="go-import" content="${modulePath} git ${pkg.repo}">
<meta name="go-source" content="${source}">
<title>${modulePath}</title>
</head><body><p>${modulePath}</p></body></html>`;

  return new NextResponse(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-cache",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
