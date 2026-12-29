<script setup lang="ts">
const staff = useStaff();
const { $demo } = useNuxtApp();
</script>

<template>
  <main>
    <div v-if="$demo" class="demo-bar">
      <b>Waitwell runs a barbershop's walk-in queue: customers join from their phone, staff call them in, and both see the wait update live.</b> A made-up shop, running in your browser. <NuxtLink to="/demo">See the customer's phone side by side</NuxtLink>
    </div>
    <Board v-if="staff.token.value" />
    <Login v-else />
  </main>
</template>
