<script setup lang="ts">
const staff = useStaff();
const { $demo } = useNuxtApp();
</script>

<template>
  <main>
    <div v-if="$demo" class="demo-bar">
      Demo with a made-up barbershop, running in your browser. <NuxtLink to="/demo">See the customer's phone side by side</NuxtLink>
    </div>
    <Board v-if="staff.token.value" />
    <Login v-else />
  </main>
</template>
