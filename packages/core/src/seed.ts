import { sha256 } from "./crypto.js";
import type { Location } from "./types.js";

/** The made-up barbershop used by the demo, the tests and a fresh database. */
export const DEMO_LOCATION: Location = {
  id: "loc_harbour",
  slug: "harbour-street",
  name: "Harbour Street Barbers",
  timezone: "Europe/Lisbon",
  staffOnDuty: 2,
  open: true,
  arriveWithinMin: 10,
  services: [
    { id: "cut", name: "Haircut", minutes: 30 },
    { id: "beard", name: "Beard trim", minutes: 15 },
    { id: "kids", name: "Kids' cut", minutes: 20 },
  ],
};

/** The demo's staff PIN. It is public; a real deployment sets its own through the environment. */
export const DEMO_PIN = "2468";

export async function pinHash(slug: string, pin: string) {
  return sha256(`${slug}:${pin}`);
}
