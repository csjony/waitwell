<script setup lang="ts">
const staff = useStaff();
const { $demo } = useNuxtApp();
const base = useRuntimeConfig().app.baseURL;
const frame = ref<HTMLIFrameElement | null>(null);

async function walkIn() {
  await $demo?.walkIn();
}
async function reset() {
  await $demo?.reset();
  frame.value?.contentWindow?.localStorage.removeItem("waitwell:harbour-street");
  frame.value?.contentWindow?.location.reload();
}
</script>

<template>
  <main class="demo">
    <div class="demo-bar">
      Everything here runs in your browser: the real tRPC router and queue logic, on a store shared by the two screens.
      <button class="ghost small" @click="walkIn">Add a walk-in</button>
      <button class="ghost small" @click="reset">Reset the demo</button>
    </div>
    <div class="split">
      <div class="staff-side">
        <Board v-if="staff.token.value" />
        <Login v-else />
      </div>
      <div class="phone-side">
        <p class="muted small">The customer's phone: the Svelte widget, as a salon would embed it.</p>
        <div class="phone"><iframe ref="frame" :src="`${base}widget/`" title="Customer's phone" /></div>
      </div>
    </div>
  </main>
</template>
