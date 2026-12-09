import { getCollection } from "astro:content";

/** Published posts, newest first (drafts only show in local dev) */
export async function getPosts() {
	const posts = await getCollection("blog", (p) => import.meta.env.DEV || !p.data.draft);
	return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const MONTHS = {
	es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
	en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

/** "Sep 23" (short, for the list) */
export function shortDate(date: Date, lang: "es" | "en") {
	return `${MONTHS[lang][date.getUTCMonth()]} ${String(date.getUTCDate()).padStart(2, "0")}`;
}

/** "23 de septiembre de 2026" / "September 23, 2026" (for the post page) */
export function longDate(date: Date, lang: "es" | "en") {
	return date.toLocaleDateString(lang === "es" ? "es-ES" : "en-US", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
}
