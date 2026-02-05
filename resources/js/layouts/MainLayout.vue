<template>
  <div class="main-layout">
    <Sidebar @navigate="navigate" :active="activeMenu"/>
    <div class="content">
      <Navbar/>
      <router-view/>
    </div>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue'
import Navbar from '../components/Navbar.vue'

export default {
  components: { Sidebar, Navbar },
  data() {
    return { activeMenu: 'dashboard' }
  },
  methods: {
    navigate(menu) {
      this.activeMenu = menu
      this.$router.push({ name: menu })
    }
  }
}
</script>

<style scoped>
.main-layout {
  display: flex;
}
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>