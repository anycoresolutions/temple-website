import { NextResponse, type NextRequest } from "next/server";

/**
 * Demo links: with DEMO_MODE=true, "/?theme=shakti" (and optionally "&lang=en")
 * saves the choice in a cookie and redirects to the clean URL, so a prospect can be
 * sent straight to one design. Does nothing in production (DEMO_MODE unset).
 */
const THEMES = ["vrindavan", "shakti", "minimal", "sandhya", "kailash", "dravida"];
const YEAR = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
  if (process.env.DEMO_MODE !== "true") return NextResponse.next();
  const url = request.nextUrl;
  const theme = url.searchParams.get("theme");
  const lang = url.searchParams.get("lang");
  if (!theme && !lang) return NextResponse.next();

  const clean = url.clone();
  clean.searchParams.delete("theme");
  clean.searchParams.delete("lang");
  const res = NextResponse.redirect(clean);
  if (theme && THEMES.includes(theme)) res.cookies.set("demo-theme", theme, { maxAge: YEAR, sameSite: "lax", path: "/" });
  if (lang === "hi" || lang === "en") res.cookies.set("lang", lang, { maxAge: YEAR, sameSite: "lax", path: "/" });
  return res;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico|robots.txt|sitemap.xml).*)"],
};
