<script setup lang="ts">
const { $trpc, $demo } = useNuxtApp();
const cfg = useRuntimeConfig().public;
const staff = useStaff();
const name = ref($demo ? "Sam" : "");
const pin = ref($demo ? $demo.pin : "");
const error = ref("");
const busy = ref(false);
const shop = ref("");
$trpc.location.get.query({ slug: cfg.slug }).then((l) => (shop.value = l.name), () => { error.value = "Can't reach the server. Check the connection and reload."; });

async function submit() {
  busy.value = true;
  error.value = "";
  try {
    const { token } = await $trpc.staff.login.mutate({ slug: cfg.slug, name: name.value, pin: pin.value });
    staff.signIn(token, name.value);
  } catch (e) {
    error.value = errorText(e);
  } finally {
    busy.value = false;
  }
}
// The demo opens already signed in, so a visitor sees the live queue first. Signing out, or
// ?signin in the address, shows this form instead.
onMounted(() => {
  if ($demo && !sessionStorage.getItem("waitwell-pick") && !new URLSearchParams(location.search).has("signin")) submit();
});
</script>

<template>
  <form class="login" @submit.prevent="submit">
    <h1>Staff sign-in</h1>
    <p class="muted">{{ shop || "\u00a0" }}</p>
    <p v-if="$demo" class="intro">The walk-in queue a barbershop runs on: customers join from their phone, staff call them in, and everyone sees their place and wait update live. Sign in, then open the customer's phone view beside it to watch both sides.</p>
    <label>Your name <input v-model="name" required maxlength="30" autocomplete="given-name" /></label>
    <label>Location PIN <input v-model="pin" required inputmode="numeric" type="password" autocomplete="off" /></label>
    <p v-if="$demo" class="hint">Demo PIN: {{ $demo.pin }} (it's public; a real deployment sets its own).</p>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <button :disabled="busy">{{ busy ? "Signing in…" : $demo ? "Sign in to the demo" : "Sign in" }}</button>
  </form>
</template>
