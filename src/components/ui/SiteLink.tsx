import type { ComponentProps } from "react";
import { siteBasePath } from "@/lib/site-path";

type SiteLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

// The host serves exported HTML directly, including navigation to sections on the other page.
export function SiteLink({ href, ...props }: SiteLinkProps) {
  return <a href={siteBasePath + href} {...props} />;
}
