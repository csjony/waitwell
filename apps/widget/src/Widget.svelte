<svelte:options
  customElement={{
    tag: "waitwell-widget",
    props: {
      api: { type: "String" },
      location: { type: "String" },
      demo: { type: "Boolean" },
    },
  }}
/>

<script lang="ts">
  import type { PublicLocation, PublicTicket } from "@waitwell/core";
  import { onDestroy, onMount } from "svelte";
  import { makeClient, type Client } from "./client";
  import { formatClock, formatWait, ordinal } from "./format";

  let { api = "", location = "harbour-street", demo = false }: { api?: string; location?: string; demo?: boolean } = $props();

  let client: Client | null = null;
  let loc = $state<PublicLocation | null>(null);
  let ticket = $state<PublicTicket | null>(null);
  let error = $state("");
  let busy = $state(false);
  let offline = $state(false);
  let leaving = $state(false);
  let now = $state(Date.now());

  let name = $state("");
  let serviceId = $state("");
  let partySize = $state(1);
  let phone = $state("");
  let sms = $state(false);

  const storeKey = () => `waitwell:${location}`;
  let unsub: { unsubscribe(): void } | null = null;
  let tick: ReturnType<typeof setInterval>;
  let again: ReturnType<typeof setTimeout>;

  function saved(): { ticketId: string; secret: string } | null {
    try { return JSON.parse(localStorage.getItem(storeKey()) ?? "null"); } catch { return null; }
  }

  function watch(ref: { ticketId: string; secret: string }) {
    unsub?.unsubscribe();
    clearTimeout(again);
    unsub = client!.ticket.watch.subscribe(ref, {
      onData: (t) => { ticket = t; offline = false; },
      onError: (e) => {
        // Only the server saying "no such ticket" ends it. A restart or a dead spot must not cost
        // anyone their place: keep the ticket on screen and try again.
        if (e.data?.code === "NOT_FOUND") {
          localStorage.removeItem(storeKey());
          ticket = null;
        } else {
          offline = true;
          again = setTimeout(() => watch(ref), 5000);
        }
      },
    });
  }

  /** The same key until a join is answered, so a second try gets the same ticket, not a second one. */
  function joinKey(): string {
    const k = `${storeKey()}:joining`;
    const key = localStorage.getItem(k) ?? crypto.randomUUID();
    localStorage.setItem(k, key);
    return key;
  }

  async function refreshLocation() {
    loc = await client!.location.get.query({ slug: location });
    if (!serviceId && loc.services[0]) serviceId = loc.services[0].id;
  }

  onMount(async () => {
    tick = setInterval(() => (now = Date.now()), 15_000);
    try {
      client = await makeClient(api, demo);
      await refreshLocation();
      const ref = saved();
      if (ref) watch(ref);
    } catch (e) {
      error = "Couldn't reach the waitlist. Please ask at the desk.";
    }
  });
  onDestroy(() => { unsub?.unsubscribe(); clearInterval(tick); clearTimeout(again); });

  async function join(e: SubmitEvent) {
    e.preventDefault();
    error = "";
    busy = true;
    try {
      const res = await client!.queue.join.mutate({
        slug: location, name, serviceId, partySize, smsConsent: sms, phone: sms && phone ? phone : undefined,
        idempotencyKey: joinKey(),
      });
      const ref = { ticketId: res.ticket.id, secret: res.secret };
      localStorage.setItem(storeKey(), JSON.stringify(ref));
      localStorage.removeItem(`${storeKey()}:joining`);
      ticket = res.ticket;
      watch(ref);
    } catch (err) {
      error = message(err);
    } finally {
      busy = false;
    }
  }

  async function act(kind: "runLate" | "leave") {
    const ref = saved();
    if (!ref) return;
    busy = true;
    error = "";
    try {
      ticket = await client!.ticket[kind].mutate(ref);
    } catch (err) {
      error = message(err);
    } finally {
      busy = false;
      leaving = false;
    }
  }

  function startOver() {
    clearTimeout(again);
    localStorage.removeItem(storeKey());
    unsub?.unsubscribe();
    ticket = null;
    name = "";
    refreshLocation();
  }

  function message(err: unknown): string {
    const m = err instanceof Error ? err.message : String(err);
    try {
      const issues = JSON.parse(m);
      if (Array.isArray(issues)) return issues.map((i: { message: string }) => i.message).join(". ");
    } catch { /* plain message */ }
    return m;
  }

  const wait = (min: number | null) => formatWait(min);
  let minutesLeft = $derived(ticket?.etaMs ? Math.max(0, Math.round((ticket.etaMs - now) / 60000)) : null);
  let arriveLeft = $derived(ticket?.arriveByMs ? Math.max(0, Math.round((ticket.arriveByMs - now) / 60000)) : null);
</script>

<section class="ww" aria-live="polite">
  {#if loc}
    <header>
      <h1 class="name">{loc.name}</h1>
      <div class="state {loc.open ? 'open' : 'closed'}">{loc.open ? "Taking walk-ins" : "Not taking walk-ins"}</div>
    </header>
  {/if}

  {#if error}<p class="error" role="alert">{error}</p>{/if}
  {#if offline && ticket}<p class="note">No connection just now. Your place is safe; this page catches up by itself.</p>{/if}

  {#snippet leave(label: string)}
    {#if leaving}
      <p class="muted">Give up your place? You'd have to join again at the end.</p>
      <button class="danger" onclick={() => act("leave")} disabled={busy}>Yes, leave the line</button>
      <button class="ghost" onclick={() => (leaving = false)} disabled={busy}>Keep my place</button>
    {:else}
      <button class="ghost" onclick={() => (leaving = true)} disabled={busy}>{label}</button>
    {/if}
  {/snippet}

  {#if ticket}
    <div class="ticket status-{ticket.status}">
      <div class="code" aria-label="Your number">{ticket.code}</div>
      {#if ticket.status === "waiting"}
        <p class="big">You're {ordinal(ticket.position ?? 1)} in line</p>
        <p>Expected around <b>{formatClock(ticket.etaMs)}</b>, {wait(minutesLeft)}.</p>
        <p class="muted">{ticket.serviceName} for {ticket.name}. You can wait wherever you like; we'll update this page as the line moves.</p>
        <div class="actions">
          <button onclick={() => act("runLate")} disabled={busy || !ticket.canRunLate}>I'm running late (+10 min)</button>
          {@render leave("Leave the line")}
        </div>
      {:else if ticket.status === "notified"}
        <p class="big">It's your turn</p>
        <p>Please come in {arriveLeft != null && arriveLeft > 0 ? `within ${arriveLeft} min (by ${formatClock(ticket.arriveByMs)})` : "now"} and show your number.</p>
        <div class="actions">{@render leave("I can't make it")}</div>
      {:else if ticket.status === "serving"}
        <p class="big">You're in the chair</p>
        <p class="muted">Enjoy your {ticket.serviceName.toLowerCase()}.</p>
      {:else}
        <p class="big">{ticket.status === "done" ? "Thanks for coming in" : ticket.status === "left" ? "You've left the line" : "We missed you"}</p>
        <div class="actions"><button onclick={startOver}>Join again</button></div>
      {/if}
    </div>
  {:else if loc}
    <form onsubmit={join}>
      <label>Your name <input bind:value={name} required maxlength="40" autocomplete="given-name" /></label>
      <fieldset>
        <legend>What would you like?</legend>
        {#each loc.services as s (s.id)}
          <label class="svc">
            <input type="radio" name="svc" value={s.id} bind:group={serviceId} />
            <span>{s.name}</span><span class="wait">{s.waitMin === 0 ? "No wait" : `~${s.waitMin} min wait`}</span>
          </label>
        {/each}
      </fieldset>
      <label>People <input type="number" min="1" max="12" bind:value={partySize} /></label>
      <label class="check"><input type="checkbox" bind:checked={sms} /> Text me when I'm next</label>
      {#if sms}
        <label>Mobile number <input type="tel" bind:value={phone} placeholder="+44 7700 900123" autocomplete="tel" required /></label>
        <p class="muted small">Used only for that one text, and deleted when your visit ends.</p>
      {/if}
      <button type="submit" disabled={busy || !loc.open}>{busy ? "Joining…" : "Join the line"}</button>
      <p class="muted small">{loc.waiting} {loc.waiting === 1 ? "person" : "people"} waiting · {loc.staffOnDuty} on duty</p>
    </form>
  {:else if !error}
    <p class="muted">Loading the line…</p>
  {/if}
</section>

<style>
  .ww { font: 15px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif; color: #18202a; max-width: 380px; margin: 0 auto; padding: 18px; }
  header { margin-bottom: 14px; }
  .name { margin: 0; font-weight: 700; font-size: 19px; }
  .state { font-size: 13px; margin-top: 2px; }
  .state.open { color: #16794a; }
  .state.closed { color: #a4361b; }
  form, .ticket { display: flex; flex-direction: column; gap: 12px; }
  label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600; }
  input:not([type]), input[type="tel"], input[type="number"] { font: inherit; font-weight: 400; padding: 10px 12px; border: 1px solid #cfd8e3; border-radius: 10px; }
  fieldset { border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
  legend { font-size: 14px; font-weight: 600; margin-bottom: 6px; }
  .svc { flex-direction: row; align-items: center; gap: 10px; font-weight: 500; border: 1px solid #dfe6ee; border-radius: 10px; padding: 10px 12px; cursor: pointer; }
  .svc:has(input:checked) { border-color: #1f6feb; background: #eef4ff; }
  .svc .wait { margin-left: auto; color: #5b6b7c; font-weight: 400; font-size: 13px; }
  .check { flex-direction: row; align-items: center; gap: 8px; font-weight: 500; }
  button { font: inherit; font-weight: 600; border: 0; border-radius: 10px; padding: 12px; background: #1f6feb; color: #fff; cursor: pointer; }
  button:disabled { opacity: .55; cursor: default; }
  button.ghost { background: #fff; color: #1f2937; border: 1px solid #cfd8e3; }
  .actions { display: flex; flex-direction: column; gap: 8px; }
  .code { font-size: 54px; font-weight: 800; letter-spacing: 1px; text-align: center; padding: 10px 0; border-radius: 16px; background: #f2f5f9; }
  .status-notified .code { background: #fff4d6; color: #8a5a00; }
  .status-serving .code { background: #e7f6ee; color: #16794a; }
  .big { font-size: 22px; font-weight: 700; margin: 0; text-align: center; }
  p { margin: 0; }
  .muted { color: #5b6b7c; }
  .small { font-size: 12.5px; }
  button.danger { background: #a4361b; }
  .note { color: #6b4a00; background: #fff8e6; padding: 10px 12px; border-radius: 10px; margin-bottom: 10px; }
  .error { color: #a4361b; background: #fdeee9; padding: 10px 12px; border-radius: 10px; margin-bottom: 10px; }
</style>
