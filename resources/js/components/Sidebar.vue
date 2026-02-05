<template>
  <aside class="sidebar">
    <div class="logo">MDC CORPORATE CENTER</div>
    <ul class="menu">
      <li :class="{active: active === 'dashboard'}" @click="$emit('navigate', 'dashboard')">Dashboard</li>
      <li @click="$emit('navigate', 'daily-visitor-logs')">Daily Visitor Logs</li>
      <li @click="$emit('navigate', 'registered-visitors')">Registered Visitor(s)</li>
      <li @click="$emit('navigate', 'visitor-registration')">Visitor Registration</li>
    </ul>
    <div class="bottom-menu">
      <li @click="$emit('logout')">Logout a Visitor</li>
      <li @click="$emit('active-list')">Complete List of Active ID</li>
    </div>
  </aside>
</template>

<script>
export default {
  props: ['active']
}
</script>

<style scoped>
.sidebar {
  width: 200px;
  background-color: #1e40af;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
  padding: 20px 0;
}
.logo {
  text-align: center;
  font-weight: bold;
  margin-bottom: 20px;
}
.menu li, .bottom-menu li {
  list-style: none;
  padding: 10px 20px;
  cursor: pointer;
}
.menu li.active {
  background-color: #facc15;
  color: #1e40af;
}
.menu li:hover, .bottom-menu li:hover {
  background-color: #fbbf24;
  color: #1e40af;
}
.bottom-menu {
  margin-top: auto;
}
</style>