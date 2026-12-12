import type { ComponentProps } from "react";

// Page navigation on GitHub Pages uses static HTML. The framework router also requests .rsc
// endpoints on prefetch and navigation, which don't exist in the static export.
export function Link(props: ComponentProps<"a"> & { href: string }) {
  return <a {...props} />;
}
