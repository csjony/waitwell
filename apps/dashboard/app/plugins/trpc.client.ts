import { createTRPCClient, httpBatchLink, httpSubscriptionLink, splitLink, type TRPCLink } from "@trpc/client";
import type { AppRouter } from "@waitwell/core";

export const TOKEN_KEY = "waitwell-staff-token";

export default defineNuxtPlugin(async () => {
  const cfg = useRuntimeConfig().public;
  let link: TRPCLink<AppRouter>;
  let demo: import("@waitwell/demo").Demo | null = null;
  if (cfg.demo) {
    demo = await (await import("@waitwell/demo")).demo();
    link = demo.link;
  } else {
    const url = `${cfg.apiBase.replace(/\/$/, "")}/trpc`;
    const token = () => sessionStorage.getItem(TOKEN_KEY);
    link = splitLink({
      condition: (op) => op.type === "subscription",
      // EventSource can't send headers, so the session goes as a connection parameter.
      true: httpSubscriptionLink({ url, connectionParams: () => ({ token: token() ?? "" }) }),
      false: httpBatchLink({ url, headers: () => (token() ? { authorization: `Bearer ${token()}` } : {}) }),
    });
  }
  const trpc = createTRPCClient<AppRouter>({ links: [link] });
  return { provide: { trpc, demo } };
});
