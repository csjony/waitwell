import { describe, expect, it } from "vitest";
import "../src/main";

const tick = (ms = 50) => new Promise((r) => setTimeout(r, ms));
async function until<T>(fn: () => T | null | undefined, ms = 3000): Promise<T> {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const v = fn();
    if (v) return v;
    await tick();
  }
  throw new Error("timed out");
}

describe("<waitwell-widget demo>", () => {
  it("shows the waits, joins the line and follows the ticket", async () => {
    localStorage.clear();
    const el = document.createElement("waitwell-widget");
    el.setAttribute("location", "harbour-street");
    el.setAttribute("demo", "");
    document.body.append(el);
    const root = await until(() => el.shadowRoot);
    await until(() => root.querySelector("form"));
    expect(root.textContent).toContain("Harbour Street Barbers");
    expect(root.querySelectorAll(".svc")).toHaveLength(3);

    const input = root.querySelector<HTMLInputElement>("label input")!;
    input.value = "Zé";
    input.dispatchEvent(new Event("input"));
    root.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
    const code = await until(() => root.querySelector(".code"));
    // The next code of the day: after the six seeded in line and whoever the demo served earlier today.
    expect(code.textContent).toMatch(/^A\d+$/);
    expect(Number(code.textContent!.slice(1))).toBeGreaterThanOrEqual(7);
    expect(root.textContent).toContain("5th in line");
    expect(JSON.parse(localStorage.getItem("waitwell:harbour-street")!).secret.length).toBeGreaterThan(16);

    expect(localStorage.getItem("waitwell:harbour-street:joining")).toBeNull();

    root.querySelector<HTMLButtonElement>(".actions button.ghost")!.click();
    const sure = await until(() => root.querySelector<HTMLButtonElement>(".actions button.danger"));
    expect(root.textContent).toContain("5th in line"); // still there until they say so twice
    sure.click();
    await until(() => root.textContent?.includes("You've left the line"));
    expect(root.querySelector(".actions button")!.textContent).toBe("Join again");
    el.remove();
  });
});
