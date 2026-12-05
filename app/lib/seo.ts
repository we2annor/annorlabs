import type { MetaDescriptor } from "react-router";

export const SITE_URL = "https://www.ernestannor.com";
const SHARE_IMAGE = "/portrait.jpg";

export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): MetaDescriptor[] {
  const url = SITE_URL + path;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Ernest Annor" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: SITE_URL + SHARE_IMAGE },
    { name: "twitter:card", content: "summary" },
  ];
}
