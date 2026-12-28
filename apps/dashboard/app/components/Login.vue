<script setup lang="ts">
const { $trpc, $demo } = useNuxtApp();
const cfg = useRuntimeConfig().public;
const staff = useStaff();
const name = ref("");
const pin = ref($demo ? $demo.pin : "");
const error = ref("");
const busy = ref(false);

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
</script>

<template>
  <form class="login" @submit.prevent="submit">
    <h1>Staff sign-in</h1>
    <p class="muted">Harbour Street Barbers</p>
    <label>Your name <input v-model="name" required maxlength="30" autocomplete="given-name" /></label>
    <label>Location PIN <input v-model="pin" required inputmode="numeric" type="password" autocomplete="off" /></label>
    <p v-if="$demo" class="hint">Demo PIN: {{ $demo.pin }} (it's public; a real deployment sets its own).</p>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <button :disabled="busy">{{ busy ? "Signing in…" : "Sign in" }}</button>
  </form>
</template>
