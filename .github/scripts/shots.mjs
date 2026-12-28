// README screenshots, failing if the demo doesn't behave the way the README says.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const [base, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1480, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
process.on("unhandledRejection", async (e) => {
  console.error(e);
  console.error("page errors:", errors);
  console.error("page text:", (await page.textContent("body").catch(() => "")).slice(0, 800));
  await page.screenshot({ path: `${out}/failure.png` }).catch(() => {});
  process.exit(1);
});

// Staff side, with the customer's phone next to it.
await page.goto(`${base}demo/`);
await page.getByRole("button", { name: "Sign in" }).waitFor();
await page.getByLabel("Your name").fill("Rui");
await page.getByRole("button", { name: "Sign in" }).click();
await page.getByRole("heading", { name: /In the chair/ }).waitFor();
await page.getByText("served today").waitFor();
const phone = page.frameLocator("iframe");
await phone.getByText("Join the line").waitFor();
await page.screenshot({ path: `${out}/board.png` });

// A customer joins on their phone and asks for a text.
await phone.getByLabel("Your name").fill("Noor");
await phone.getByText("Beard trim").click();
await phone.getByText("Text me when I'm next").click();
await phone.getByLabel("Mobile number").fill("+447700900178");
await phone.getByRole("button", { name: "Join the line" }).click();
await phone.getByText(/in line/).waitFor();
await page.getByText("Noor").waitFor(); // the board updated live
await page.getByText("text ••78").waitFor(); // staff see only the last two digits
await page.screenshot({ path: `${out}/joined.png` });

// Staff call Noor: the phone flips to "It's your turn" and the text shows in the outbox.
const noor = page.locator("article", { hasText: "Noor" });
await noor.getByRole("button", { name: "Call" }).click();
await phone.getByText("It's your turn").waitFor();
await page.getByText(/to ••78 at/).waitFor();
await page.screenshot({ path: `${out}/called.png` });

// Someone in the chair finishes, Noor starts, and the stats move.
await page.locator("article.serving").first().getByRole("button", { name: "Finish" }).click();
await noor.getByRole("button", { name: "Start" }).click();
await phone.getByText("You're in the chair").waitFor();
await page.screenshot({ path: `${out}/serving.png` });

// The widget alone, at phone size.
const mobile = await browser.newPage({ viewport: { width: 390, height: 780 } });
await mobile.goto(`${base}widget/`);
await mobile.getByText("Join the line").waitFor();
await mobile.screenshot({ path: `${out}/widget.png` });

if (errors.length) { console.error(errors); process.exit(1); }
await browser.close();
