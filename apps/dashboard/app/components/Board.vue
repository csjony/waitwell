<script setup lang="ts">
import type { Board, BoardTicket } from "@waitwell/core";

const { $trpc } = useNuxtApp();
const cfg = useRuntimeConfig().public;
const staff = useStaff();
const board = ref<Board | null>(null);
const error = ref("");
const busy = ref<string | null>(null);
const now = ref(Date.now());
let sub: { unsubscribe(): void } | null = null;
let tick: ReturnType<typeof setInterval>;
let again: ReturnType<typeof setTimeout>;
const offline = ref(false);

function watch() {
  sub?.unsubscribe();
  sub = $trpc.staff.watch.subscribe({ slug: cfg.slug }, {
    onData: (b) => { board.value = b; offline.value = false; },
    onError: (e) => {
      if (e.data?.code === "UNAUTHORIZED") return staff.signOut(false);
      // The server restarted or the network dropped: say so, and pick the line up again.
      offline.value = true;
      again = setTimeout(watch, 3000);
    },
  });
}
onMounted(() => {
  tick = setInterval(() => (now.value = Date.now()), 10_000);
  watch();
});
onBeforeUnmount(() => { sub?.unsubscribe(); clearInterval(tick); clearTimeout(again); });

const serving = computed(() => board.value?.tickets.filter((t) => t.status === "serving") ?? []);
const line = computed(() => board.value?.tickets.filter((t) => t.status !== "serving") ?? []);
const firstService = computed(() => board.value?.location.services[0]);
const freeChairs = computed(() => (board.value ? board.value.location.staffOnDuty - serving.value.length : 0));

async function act(kind: "notify" | "start" | "finish" | "noShow", t: BoardTicket) {
  busy.value = t.id;
  error.value = "";
  try {
    await $trpc.staff[kind].mutate({ slug: cfg.slug, ticketId: t.id, version: t.version });
  } catch (e) {
    error.value = errorText(e);
  } finally {
    busy.value = null;
  }
}

async function setStaff(n: number) {
  try { await $trpc.staff.setStaff.mutate({ slug: cfg.slug, staffOnDuty: n }); } catch (e) { error.value = errorText(e); }
}
async function setOpen(open: boolean) {
  try { await $trpc.staff.setOpen.mutate({ slug: cfg.slug, open }); } catch (e) { error.value = errorText(e); }
}

const inChairFor = (t: BoardTicket) => (t.startedAt ? Math.max(0, Math.round((now.value - t.startedAt) / 60000)) : 0);
const arriveLeft = (t: BoardTicket) =>
  t.notifiedAt && board.value ? Math.min(board.value.location.arriveWithinMin, Math.ceil((t.notifiedAt + board.value.location.arriveWithinMin * 60000 - now.value) / 60000)) : null;
</script>

<template>
  <div v-if="board" class="board">
    <header class="top">
      <div>
        <h1>{{ board.location.name }}</h1>
        <p class="muted">Signed in as {{ staff.name.value }} · <button class="link" @click="staff.signOut()">Sign out</button></p>
      </div>
      <div class="controls">
        <label class="toggle">
          <input type="checkbox" :checked="board.location.open" @change="setOpen(($event.target as HTMLInputElement).checked)" />
          <span>{{ board.location.open ? "Taking walk-ins" : "Walk-ins paused" }}</span>
        </label>
        <div class="stepper" role="group" aria-label="Staff on duty">
          <button :disabled="board.location.staffOnDuty <= 1" aria-label="One fewer on duty" @click="setStaff(board.location.staffOnDuty - 1)">−</button>
          <span>{{ board.location.staffOnDuty }} on duty</span>
          <button aria-label="One more on duty" @click="setStaff(board.location.staffOnDuty + 1)">+</button>
        </div>
      </div>
    </header>

    <section class="stats">
      <div><b>{{ line.length }}</b><span>waiting</span></div>
      <div v-if="firstService"><b>{{ firstService.waitMin }} min</b><span>wait for a new {{ firstService.name.toLowerCase() }}</span></div>
      <div><b>{{ board.today.served }}</b><span>served today</span></div>
      <div><b>{{ board.today.avgWaitMin == null ? "–" : `${board.today.avgWaitMin} min` }}</b><span>average wait today</span></div>
      <div><b>{{ board.today.noShows }}</b><span>no-shows</span></div>
    </section>

    <p v-if="offline" class="error" role="status">No connection to the server. The line below may be out of date; trying again…</p>
    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <div class="cols">
      <section>
        <h2>In the chair <span class="muted">{{ serving.length }} of {{ board.location.staffOnDuty }}</span></h2>
        <article v-for="t in serving" :key="t.id" class="card serving">
          <div class="row"><span class="code">{{ t.code }}</span><b>{{ t.name }}</b><span class="muted">{{ t.serviceName }}</span></div>
          <div class="row"><span class="muted">{{ inChairFor(t) }} min in the chair · usual {{ board.today.avgServiceMin[t.serviceId] ?? board.location.services.find((s) => s.id === t.serviceId)?.minutes }} min</span>
            <button :disabled="busy === t.id" @click="act('finish', t)">Finish</button></div>
        </article>
        <p v-if="!serving.length" class="empty">Nobody in the chair.</p>
      </section>

      <section>
        <h2>Next up</h2>
        <article v-for="t in line" :key="t.id" class="card" :class="{ notified: t.status === 'notified', overdue: t.overdue }">
          <div class="row">
            <span class="pos">{{ t.position }}</span><span class="code">{{ t.code }}</span><b>{{ t.name }}</b>
            <span v-if="t.partySize > 1" class="tag">{{ t.partySize }} people</span>
            <span class="muted">{{ t.serviceName }}</span>
            <span v-if="t.lateCount" class="tag">running late</span>
            <span v-if="t.phoneHint" class="tag" :title="`Will get a text at ${t.phoneHint}`">text {{ t.phoneHint }}</span>
          </div>
          <div class="row">
            <span class="muted">
              Waited {{ mins(t.waitedMin) }}
              <template v-if="t.status === 'waiting'"> · starts in about {{ mins(t.waitMin) }}</template>
              <template v-else-if="t.overdue"> · called {{ clock(t.notifiedAt) }}, past the {{ board.location.arriveWithinMin }} minutes</template>
              <template v-else> · called, {{ arriveLeft(t) }} min left to arrive</template>
            </span>
            <span class="btns">
              <button v-if="t.status === 'waiting'" class="ghost" :disabled="busy === t.id" @click="act('notify', t)">Call</button>
              <button :disabled="busy === t.id || freeChairs <= 0" :title="freeChairs <= 0 ? 'Every chair is busy' : ''" @click="act('start', t)">Start</button>
              <button v-if="t.status === 'notified'" class="ghost danger" :disabled="busy === t.id || (arriveLeft(t) ?? 0) > 0" :title="(arriveLeft(t) ?? 0) > 0 ? 'They still have time to arrive' : ''" @click="act('noShow', t)">No-show</button>
            </span>
          </div>
        </article>
        <p v-if="!line.length" class="empty">Nobody waiting.</p>
      </section>

      <aside>
        <h2>Texts sent</h2>
        <p class="muted small">Customers who asked get one text when called. Numbers are shown as their last two digits and deleted when the visit ends.</p>
        <ul class="texts">
          <li v-for="m in board.outbox" :key="m.createdAt + m.ticketCode"><b>{{ m.ticketCode }}</b> to {{ m.to }} at {{ clock(m.createdAt) }}<br><span class="muted">{{ m.body }}</span></li>
          <li v-if="!board.outbox.length" class="muted">None yet today.</li>
        </ul>
      </aside>
    </div>
  </div>
  <p v-else-if="offline" class="error" role="status">Can't reach the server; trying again…</p>
  <p v-else class="muted pad">Loading the line…</p>
</template>
