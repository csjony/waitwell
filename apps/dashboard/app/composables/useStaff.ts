import { TOKEN_KEY } from "~/plugins/trpc.client";

/** The staff session, kept for this browser tab only. */
export function useStaff() {
  const token = useState<string | null>("staff-token", () => (import.meta.client ? sessionStorage.getItem(TOKEN_KEY) : null));
  const name = useState<string>("staff-name", () => (import.meta.client ? sessionStorage.getItem("waitwell-staff-name") ?? "" : ""));
  return {
    token,
    name,
    signIn(t: string, n: string) {
      sessionStorage.setItem(TOKEN_KEY, t);
      sessionStorage.setItem("waitwell-staff-name", n);
      token.value = t;
      name.value = n;
    },
    signOut(byChoice = true) {
      sessionStorage.removeItem(TOKEN_KEY);
      if (byChoice) sessionStorage.setItem("waitwell-pick", "1");
      token.value = null;
    },
  };
}
