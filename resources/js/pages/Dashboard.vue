<template>
  <div class="dashboard">
    <div class="cards">
      <DashboardCard title="VISITOR(s) INSIDE MDC CC" :count="0"/>
      <DashboardCard title="VISITOR(s) WHO LEFT MDC CC" :count="0"/>
      <DashboardCard title="TOTAL VISITOR(s)" :count="0"/>
    </div>
  </div>
</template>

<script>
import DashboardCard from '../components/DashboardCard.vue'

export default {
  components: { DashboardCard }
}
</script>

<style scoped>
.cards {
  display: flex;
  margin: 20px;
}
</style>