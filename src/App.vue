<template>
  <div class="app">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>HHParse</h2>
      </div>
      <Menu :model="menuItems" class="sidebar-menu" />
    </aside>
    
    <div class="main-content">
      <div class="top-bar">
        <h1 class="page-title">{{ currentPageTitle }}</h1>
      </div>
      
      <main class="container">
        <RouterView />
      </main>
    </div>
  </div>
  </template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterView } from 'vue-router'
import Menu from 'primevue/menu'

const route = useRoute()
const router = useRouter()

const menuItems = [
  { 
    label: 'Вакансии', 
    icon: 'pi pi-briefcase',
    command: () => navigateTo('/vacancies')
  },
  { 
    label: 'Планировщик', 
    icon: 'pi pi-calendar',
    command: () => navigateTo('/scheduler')
  },
  { 
    label: 'Статистика', 
    icon: 'pi pi-chart-bar',
    command: () => navigateTo('/statistics')
  },
  { separator: true },
  { 
    label: 'О приложении', 
    icon: 'pi pi-info-circle',
    command: () => navigateTo('/about')
  },
]

const currentPageTitle = computed(() => {
  const titles = {
    '/': 'Главная',
    '/vacancies': 'Вакансии',
    '/scheduler': 'Планировщик', 
    '/statistics': 'Статистика',
    '/about': 'О приложении'
  }
  return titles[route.path] || 'HHParse'
})

const navigateTo = (path) => {
  router.push(path)
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
}

.sidebar {
  width: 280px;
  background: var(--surface-card);
  border-right: 1px solid var(--surface-border);
  flex-shrink: 0;
}

.sidebar-header {
  padding: 1rem;
  border-bottom: 1px solid var(--surface-border);
}

.sidebar-header h2 {
  margin: 0;
  color: var(--primary-color);
}

.sidebar-menu {
  border: none;
  width: 100%;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: hidden;
}

.top-bar {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: var(--surface-card);
  border-bottom: 1px solid var(--surface-border);
}

.page-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-color);
}

.container {
  padding: 2rem;
  flex: 1;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
  }
  
  .app {
    flex-direction: column;
  }
  
  .main-content {
    flex: 1;
  }
  
  .container {
    padding: 1rem;
  }
}
</style>



