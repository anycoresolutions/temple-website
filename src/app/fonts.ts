import { Amita, Eczar, Halant, Hind, Karma, Khand, Martel, Martel_Sans, Mukta, Sarala, Tiro_Devanagari_Hindi, Yatra_One } from "next/font/google";

/*
 * Two faces per theme, each covering Devanagari and Latin. Every face is declared
 * once here; the browser only downloads the ones the active theme's CSS uses.
 * (next/font needs literal options, hence the repetition.)
 */

const tiro = Tiro_Devanagari_Hindi({ subsets: ["latin", "devanagari"], weight: "400", variable: "--ff-tiro", display: "swap", preload: false });
const martel = Martel({ subsets: ["latin", "devanagari"], weight: ["400", "700"], variable: "--ff-martel", display: "swap", preload: false });
const yatra = Yatra_One({ subsets: ["latin", "devanagari"], weight: "400", variable: "--ff-yatra", display: "swap", preload: false });
const mukta = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "700"], variable: "--ff-mukta", display: "swap", preload: false });
const halant = Halant({ subsets: ["latin", "devanagari"], weight: ["400", "600"], variable: "--ff-halant", display: "swap", preload: false });
const hind = Hind({ subsets: ["latin", "devanagari"], weight: ["400", "600"], variable: "--ff-hind", display: "swap", preload: false });
const amita = Amita({ subsets: ["latin", "devanagari"], weight: "700", variable: "--ff-amita", display: "swap", preload: false });
const sarala = Sarala({ subsets: ["latin", "devanagari"], weight: ["400", "700"], variable: "--ff-sarala", display: "swap", preload: false });
const eczar = Eczar({ subsets: ["latin", "devanagari"], weight: "600", variable: "--ff-eczar", display: "swap", preload: false });
const martelSans = Martel_Sans({ subsets: ["latin", "devanagari"], weight: ["400", "700"], variable: "--ff-martel-sans", display: "swap", preload: false });
const khand = Khand({ subsets: ["latin", "devanagari"], weight: "600", variable: "--ff-khand", display: "swap", preload: false });
const karma = Karma({ subsets: ["latin", "devanagari"], weight: ["400", "600"], variable: "--ff-karma", display: "swap", preload: false });

export const fontVariables = [tiro, martel, yatra, mukta, halant, hind, amita, sarala, eczar, martelSans, khand, karma].map((f) => f.variable).join(" ");
