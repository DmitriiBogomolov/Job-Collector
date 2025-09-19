<template>
  <div class="app-wrapper">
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
    
    <!-- Футер -->
    <footer class="app-footer">
      <div class="footer-content">
        <!-- Основные блоки слева -->
        <div class="footer-main">
          <!-- Блок 1: Логотип и описание -->
          <div class="footer-block">
            <div class="footer-logo">
              <svg width="40" height="40" viewBox="0 0 261.76 226.69" xmlns="http://www.w3.org/2000/svg">
                <path d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z" fill="#41b883"/>
                <path d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z" fill="#34495e"/>
              </svg>
            </div>
            <p class="footer-description">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore
            </p>
          </div>

          <!-- Блок 2: Разработчик -->
          <div class="footer-block">
            <h4>Разработчик</h4>
            <div class="footer-links">
              <a href="mailto:developer@email.com" class="footer-link">
                <i class="pi pi-envelope"></i>
                developer@email.com
              </a>
              <a href="https://github.com" class="footer-link" target="_blank">
                <i class="pi pi-github"></i>
                GitHub
              </a>
              <a href="https://t.me" class="footer-link" target="_blank">
                <i class="pi pi-telegram"></i>
                Telegram
              </a>
            </div>
          </div>

          <!-- Блок 3: Технологии -->
          <div class="footer-block">
            <h4>Технологии</h4>
            <div class="tech-grid">
              <span class="tech-item">FastAPI</span>
              <span class="tech-item">PostgreSQL</span>
              <span class="tech-item">Redis</span>
              <span class="tech-item">RabbitMQ</span>
              <span class="tech-item">Vue3</span>
            </div>
          </div>
        </div>

        <!-- Блок 4: Копирайт справа -->
        <div class="footer-copyright">
          <p>© Copyright 2025</p>
        </div>
      </div>
    </footer>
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
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app {
  flex: 1;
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

/* Footer Styles */
.app-footer {
  background: var(--surface-card);
  border-top: 1px solid var(--surface-border);
  padding: 3rem 0 2rem 0;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 3rem;
}

.footer-main {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
  flex: 1;
}

.footer-block {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-logo {
  margin-bottom: 0.5rem;
}

.footer-description {
  margin: 0;
  color: var(--text-color-secondary);
  line-height: 1.6;
  font-size: 0.9rem;
}

.footer-block h4 {
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-color);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-color-secondary);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.footer-link:hover {
  color: var(--primary-color);
}

.footer-link i {
  width: 16px;
  color: var(--primary-color);
}

.tech-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.tech-item {
  color: var(--text-color-secondary);
  font-size: 0.9rem;
  padding: 0.25rem 0;
}

.footer-copyright {
  display: flex;
  align-items: flex-end;
  text-align: right;
  flex-shrink: 0;
}

.footer-copyright p {
  margin: 0;
  color: var(--text-color-secondary);
  font-size: 0.9rem;
}

@media (max-width: 1024px) {
  .footer-content {
    flex-direction: column;
    gap: 2rem;
  }
  
  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  
  .footer-copyright {
    align-items: center;
    text-align: center;
    margin-top: 1rem;
  }
}

@media (max-width: 768px) {
  .footer-content {
    padding: 0 1rem;
  }
  
  .footer-main {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .footer-copyright {
    margin-top: 0;
  }
  
  .tech-grid {
    grid-template-columns: 1fr;
  }
}
</style>



