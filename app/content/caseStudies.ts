import type { CaseStudy } from "./types";

export const quickSubscribe: CaseStudy = {
  slug: "/work/quick-subscribe",
  title: "Quick Subscribe · Ernest Annor",
  description:
    "Case study: how Ernest Annor built Quick Subscribe at Sky, letting Peacock viewers on Amazon Fire devices subscribe without leaving Amazon.",
  hero: {
    name: "Quick Subscribe",
    tagline:
      "Letting Peacock viewers on Amazon Fire devices subscribe without leaving Amazon. I built it end to end at Sky.",
  },
  facts: [
    { label: "Company", value: "Sky" },
    { label: "Product", value: "Peacock on Amazon Fire devices" },
    { label: "Integration", value: "Amazon In-App Purchasing" },
    { label: "My role", value: "End to end, from requirements to release" },
  ],
  sections: [
    {
      id: "problem",
      heading: "The problem",
      body: [
        "People found Peacock on the Amazon Appstore, opened its detail page and hit a dead end. There was no way to subscribe there. They had to download the app, open it and find the subscription flow, and many dropped off along the way.",
      ],
    },
    {
      id: "approach",
      heading: "The approach",
      body: [
        "Amazon's In-App Purchasing API lets an app start a subscription inside Amazon's own flow. I built a Quick Subscribe path that completes the subscription and signs the user in without them leaving Amazon.",
        "Signing the user in was the hardest part. It needed a sequence of calls:",
      ],
      steps: [
        "Check for a pending transaction.",
        "Get the user's consent, which depends on that transaction.",
        "Exchange the authorisation code for an access token, while fetching our partner credentials in parallel.",
        "Sign the user in with the access token and those credentials.",
      ],
    },
    {
      id: "what-broke",
      heading: "What broke",
      items: [
        {
          heading: "Race conditions",
          body: [
            "Some of the calls depended on the one before and some didn't. Responses didn't always arrive in the order the flow assumed, which caused unexpected behaviour. The fix was to make the order explicit: each step waits for the results it depends on, and only calls that are truly independent run at the same time.",
          ],
        },
        {
          heading: "Removing the feature flag",
          body: [
            "Quick Subscribe was released behind a feature flag. When the flag was removed after rollout, apps on platforms that weren't part of the feature became unresponsive. Removing a flag turned out to be a release in its own right, and it needed the same testing across every platform as the feature itself.",
          ],
        },
      ],
    },
    {
      id: "result",
      heading: "The result",
      body: [
        "Quick Subscribe became part of the standard onboarding flow on Amazon Fire devices and led to a significant increase in subscriptions from them.",
      ],
    },
    {
      id: "learnings",
      heading: "What I learned",
      list: [
        "Map async dependencies before writing code. Some calls can run in parallel, others can't.",
        "Amazon In-App Purchasing has edge cases around token expiry that need explicit handling.",
        "Test on real hardware. A Fire TV Stick behaves differently from the simulator in subtle ways.",
        "Treat removing a feature flag as a release, and test it on every platform that shares the code.",
      ],
    },
  ],
};
