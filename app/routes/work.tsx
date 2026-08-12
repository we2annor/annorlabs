import { PageHero } from "~/components/PageHero";
import { RoleBlock } from "~/components/RoleBlock";
import { roles, workHero } from "~/content";
import type { Route } from "./+types/work";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Work . Ernest Annor" },
    {
      name: "description",
      content:
        "Where Ernest Annor has worked - Sky (NOW, Peacock, SkyShowtime, Showmax), AND Digital, OLM Systems and earlier studios",
    },
  ];
}

export default function Work() {
  return (
    <>
      <PageHero hero={workHero} />
      {roles.map((role) => (
        <RoleBlock role={role} key={role.company} />
      ))}
    </>
  );
}
