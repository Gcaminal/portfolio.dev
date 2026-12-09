import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Blog posts: one Markdown file per post in src/content/blog/.
// The file name is the URL: hello-world.md -> /personal/blog/hello-world/
const blog = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		/** Short summary for search engines and link previews */
		description: z.string().optional(),
		/** true = only visible with `bun run dev`, not on the live site */
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
