<script setup lang="ts">
const testStore = useTestStore();
const { data } = storeToRefs(testStore);

await callOnce(() => testStore.fetchData());
</script>

<template>
  <div>
    {{ data }}
  </div>
</template>
