import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";

const docs = defineDocs({
  dir: "docs",
  docs: {
    lastModified: true,
    // TODO: Fix this when we upgrade to zod v4.
    // schema: frontmatterSchema.extend({
    //   links: z.optional(
    //     z.object({
    //       doc: z.string().optional(),
    //       api: z.string().optional(),
    //     })
    //   ),
    // }),
  },
});

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});
