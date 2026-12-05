import { PageHero } from "~/components/PageHero";
import { RoleBlock } from "~/components/RoleBlock";
import { roles, workHero } from "~/content";
import type { Route } from "./+types/work";
import { pageMeta } from "~/lib/seo";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Work . Ernest Annor",
    description:
      "Where Ernest Annor has worked - Sky (NOW, Peacock, SkyShowtime, Showmax), AND Digital, OLM Systems and earlier studios",
    path: "/work",
  });
}

export default function Work() {
  return (
    <>
      <PageHero hero={workHero} />
      {roles.map((role, i) => (
        <RoleBlock role={role} index={i} key={role.company} />
      ))}
    </>
  );
}
