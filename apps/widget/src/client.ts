import { createTRPCClient, httpBatchLink, httpSubscriptionLink, splitLink } from "@trpc/client";
import type { AppRouter } from "@waitwell/core";

export type Client = ReturnType<typeof createTRPCClient<AppRouter>>;

/** Talks to the API, or, with `demo`, to the in-browser demo backend. */
export async function makeClient(api: string | null, demoMode: boolean): Promise<Client> {
  if (demoMode) {
    const { demo } = await import("@waitwell/demo");
    return createTRPCClient<AppRouter>({ links: [(await demo()).link] });
  }
  const url = `${(api ?? "").replace(/\/$/, "")}/trpc`;
  return createTRPCClient<AppRouter>({
    links: [
      splitLink({
        condition: (op) => op.type === "subscription",
        true: httpSubscriptionLink({ url }),
        false: httpBatchLink({ url }),
      }),
    ],
  });
}
