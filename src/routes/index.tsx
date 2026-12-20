import { createFileRoute, redirect } from "@tanstack/react-router";

// The portal has no public home page: / goes to the first section, and the
// signed-in layout sends anyone who is not logged in to /login.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IAESTE LC MUJ – Offer Portal" },
      {
        name: "description",
        content: "Member portal of IAESTE LC MUJ for exchange offers, guidelines and applications.",
      },
      { property: "og:title", content: "IAESTE LC MUJ – Offer Portal" },
      {
        property: "og:description",
        content: "Member portal of IAESTE LC MUJ for exchange offers, guidelines and applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/ac-offers", replace: true });
  },
});
