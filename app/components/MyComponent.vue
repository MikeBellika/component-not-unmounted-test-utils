<script setup lang="ts">
const { hasFeature } = useFeatureFlags();
const { data } = useLazyAsyncData(async () => {
  if (!hasFeature("my-feature")) {
    return "no-feature";
  }
  return "feature";
});
</script>
<template>
  <div v-if="data === 'feature'">Has feature!</div>
  <div v-else>No feature :(</div>
</template>
