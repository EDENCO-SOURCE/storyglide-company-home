import { createFileRoute, redirect } from "@tanstack/react-router";

// The FAQ page was replaced by Careers; keep the old address working.
export const Route = createFileRoute("/faq")({
  beforeLoad: () => {
    throw redirect({ to: "/careers", statusCode: 301 });
  },
});
