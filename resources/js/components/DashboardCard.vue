<template>
  <div class="card">
    <h3>{{ title }}</h3>
    <p>{{ count }}</p>
  </div>
</template>

<script>
export default {
  props: ['title', 'count']
}
</script>

<style scoped>
.card {
  background-color: #1e40af;
  color: white;
  padding: 30px;
  text-align: center;
  border-radius: 8px;
  flex: 1;
  margin: 10px;
}
.card h3 {
  background-color: #facc15;
  color: #1e40af;
  padding: 10px;
  border-radius: 5px;
}
.card p {
  font-size: 36px;
  margin-top: 20px;
}
</style>