import type { Route } from "./+types/quick-subscribe";
import { pageMeta } from "~/lib/seo";
import { CaseStudy } from "~/components/CaseStudy";
import { quickSubscribe } from "~/content";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: quickSubscribe.title,
    description: quickSubscribe.description,
    path: quickSubscribe.slug,
  });
}

export default function QuickSubscribe() {
  return <CaseStudy study={quickSubscribe} />;
}
