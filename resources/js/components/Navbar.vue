<template>
  <header class="navbar">
    <h1 class="title">DASHBOARD</h1>

    <div class="actions">
      <button class="icon-btn" title="Logs">
        🧾
      </button>
      <button class="icon-btn" title="Settings">
        ⚙️
      </button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.navbar {
  background-color: #1e40af;
  color: #facc15;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px 20px;
  position: relative;
}

.title {
  font-size: 20px;
  font-weight: bold;
}

.actions {
  display: flex;
  gap: 10px;
  position: absolute;
  right: 20px;
}

.icon-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: #facc15;
  cursor: pointer;
}

.icon-btn:hover {
  color: white;
}
</style>