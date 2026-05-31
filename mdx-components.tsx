import type { MDXComponents } from "mdx/types";

/**
 * Global MDX component mapping. Required by `@next/mdx` in the App Router.
 * Styles the project write-ups (content/projects/*.mdx) to match the
 * dark, firmware-terminal theme of the rest of the site.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => (
      <h1
        className="mt-10 mb-4 font-mono text-2xl font-bold text-heading sm:text-3xl"
        {...props}
      />
    ),
    h2: (props) => (
      <h2
        className="mt-10 mb-3 flex items-center gap-3 border-l-2 border-accent pl-3 font-mono text-xl font-bold text-heading"
        {...props}
      />
    ),
    h3: (props) => (
      <h3
        className="mt-6 mb-2 font-mono text-lg font-bold text-heading"
        {...props}
      />
    ),
    p: (props) => (
      <p className="my-4 leading-relaxed text-foreground/90" {...props} />
    ),
    ul: (props) => (
      <ul className="my-4 space-y-2 pl-1 text-foreground/90" {...props} />
    ),
    ol: (props) => (
      <ol
        className="my-4 list-decimal space-y-2 pl-6 text-foreground/90"
        {...props}
      />
    ),
    li: (props) => (
      <li
        className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-accent before:content-['▹']"
        {...props}
      />
    ),
    a: (props) => (
      <a
        className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
        {...props}
      />
    ),
    strong: (props) => (
      <strong className="font-semibold text-heading" {...props} />
    ),
    code: (props) => (
      <code
        className="rounded border border-accent/20 bg-bg px-1.5 py-0.5 font-mono text-sm text-accent"
        {...props}
      />
    ),
    pre: (props) => (
      <pre
        className="my-5 overflow-x-auto rounded-lg border border-accent/15 bg-bg p-4 font-mono text-sm text-foreground/90"
        {...props}
      />
    ),
    blockquote: (props) => (
      <blockquote
        className="my-5 border-l-2 border-amber/60 bg-amber/5 py-2 pl-4 text-muted italic"
        {...props}
      />
    ),
    hr: () => <hr className="my-8 border-t border-white/10" />,
    ...components,
  };
}
