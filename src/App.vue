<template>
  <div class="app">
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo">
          <svg width="32" height="32" viewBox="0 0 261.76 226.69" xmlns="http://www.w3.org/2000/svg">
            <path d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z" fill="#41b883"/>
            <path d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z" fill="#34495e"/>
          </svg>
        </div>
      </div>
      <Menu :model="menuItems" class="sidebar-menu" />
    </aside>
    
    <div class="main-content">
      <div class="top-bar">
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

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-color);
  margin: 0;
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



