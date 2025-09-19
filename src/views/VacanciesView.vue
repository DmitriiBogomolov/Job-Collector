<template>
  <div class="vacancies-page">
    <div class="page-header">
      <h1>Вакансии</h1>
      <div class="header-actions">
        <Button label="Обновить все" icon="pi pi-refresh" outlined />
      </div>
    </div>

    <div class="content-layout">
      <div class="vacancies-list">
        <!-- Сортировка -->
        <div class="sorting-section">
          <div class="sorting-controls">
            <label for="sort-select" class="sorting-label">Сортировка:</label>
            <Dropdown 
              v-model="selectedSort" 
              :options="sortOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Выберите сортировку"
              id="sort-select"
              class="sort-dropdown"
            />
          </div>
        </div>

        <Card v-for="vacancy in vacancies" :key="vacancy.id" class="vacancy-card">
        <template #content>
          <div class="vacancy-content">
            <!-- Блок 1: Основная информация о вакансии -->
            <div class="block block-1">
              <h3 class="vacancy-title">{{ vacancy.title }}</h3>
              <p class="salary">{{ vacancy.salary }}</p>
              
              <div class="job-details">
                <div class="detail-item">
                  <i class="pi pi-briefcase"></i>
                  <span>Опыт работы: {{ vacancy.experience }}</span>
                </div>
                <div class="detail-item">
                  <i class="pi pi-clock"></i>
                  <span>{{ vacancy.employment }}</span>
                </div>
                <div class="detail-item">
                  <i class="pi pi-calendar"></i>
                  <span>График: {{ vacancy.schedule }}</span>
                </div>
                <div class="detail-item">
                  <i class="pi pi-stopwatch"></i>
                  <span>Рабочие часы: {{ vacancy.hours }}</span>
                </div>
                <div class="detail-item">
                  <i class="pi pi-home"></i>
                  <span>Формат работы: {{ vacancy.workFormat }}</span>
                </div>
              </div>
            </div>

            <!-- Блок 2: Описание и навыки -->
            <div class="block block-2">
              <div class="publication-date">
                <i class="pi pi-calendar-plus"></i>
                <span>{{ vacancy.publishedDate }}</span>
              </div>
              
              <div class="skills-section">
                <h4>Ключевые навыки:</h4>
                <div class="skills-chips">
                  <Chip v-for="skill in vacancy.skills" :key="skill" :label="skill" />
                </div>
              </div>
              
              <div class="description-section">
                <p class="description">{{ vacancy.description }}</p>
                <Button 
                  :label="vacancy.showFullDescription ? 'Скрыть описание' : 'Подробнее'" 
                  :icon="vacancy.showFullDescription ? 'pi pi-chevron-up' : 'pi pi-chevron-down'" 
                  text 
                  size="small" 
                  @click="toggleFullDescription(vacancy.id)"
                  class="description-toggle-btn"
                />
              </div>
            </div>

            <!-- Блок 3: Статус и обновления -->
            <div class="block block-3">
              <div class="status-section">
                <Tag :value="vacancy.status" :severity="getStatusSeverity(vacancy.status)" />
              </div>
              
              <div class="updates-section">
                <h4>Последние обновления:</h4>
                <div class="updates-list">
                  <div v-for="update in vacancy.updates" :key="update.id" class="update-item">
                    <span class="update-text">{{ update.text }}</span>
                    <span class="update-date">{{ update.date }}</span>
                  </div>
                </div>
               
              </div>
              
              <div class="employer-info">
                <h4>Работодатель:</h4>
                <p class="employer-name">{{ vacancy.employer.name }}</p>
                <p class="employer-address">{{ vacancy.employer.address }}</p>
                <div class="employer-rating">
                  <span class="rating-text">Рейтинг: {{ vacancy.employer.rating }}/5</span>
                </div>
              </div>
            </div>

            <!-- Блок 4: Действия пользователя -->
            <div class="block block-4">
              <div class="user-rating">
                <h4>Моя оценка вакансии:</h4>
                <Rating 
                  :modelValue="vacancy.userRating" 
                  @update:modelValue="updateUserRating(vacancy.id, $event)"
                  :stars="5" 
                />
              </div>
              
              <div class="response-section">
                <Button 
                  v-if="!vacancy.responseLeft"
                  label="Учесть отклик" 
                  icon="pi pi-check" 
                  @click="markResponse(vacancy.id)"
                  severity="success"
                />
                <div v-else class="response-sent">
                  <i class="pi pi-check-circle text-green-500"></i>
                  <span>Отклик оставлен</span>
                </div>
              </div>
              
              <div class="contacts-section">
                <h4>Контакты работодателя:</h4>
                <div class="contact-info">
                  <p><i class="pi pi-envelope"></i> {{ vacancy.employer.email }}</p>
                  <p><i class="pi pi-phone"></i> {{ vacancy.employer.phone }}</p>
                </div>
              </div>
              
              <div class="archive-section">
                <Button 
                  label="Архивировать вакансию"
                  icon="pi pi-archive" 
                  severity="danger"
                  size="small"
                  @click="archiveVacancy(vacancy.id)"
                  outlined
                  class="archive-btn"
                />
              </div>
            </div>
          </div>
          
          <!-- Полное описание вакансии -->
          <div v-if="vacancy.showFullDescription" class="full-description">
            <div class="description-header">
              <h3>Описание вакансии</h3>
            </div>
            <div class="description-content">
              <div v-html="vacancy.fullDescription"></div>
            </div>
            <div class="description-footer">
              <Button 
                label="Скрыть описание" 
                icon="pi pi-chevron-up" 
                outlined 
                @click="toggleFullDescription(vacancy.id)"
              />
            </div>
          </div>
        </template>
      </Card>
      </div>

      <!-- Панель фильтров -->
      <div class="filters-panel">
        <Card>
          <template #title>
            <div class="flex align-items-center">
              <i class="pi pi-filter mr-2"></i>
              Фильтры
            </div>
          </template>
          <template #content>
            <!-- 1. Поиск -->
            <div class="filter-section">
              <h4>Поиск</h4>
              <div class="filter-content">
                <InputText 
                  v-model="filters.searchText" 
                  placeholder="Введите текст для поиска..."
                  class="w-full mb-3"
                />
                <div class="checkbox-group">
                  <div class="field-checkbox">
                    <Checkbox 
                      v-model="filters.searchInTitle" 
                      inputId="search-title"
                      binary
                    />
                    <label for="search-title">в названии</label>
                  </div>
                  <div class="field-checkbox">
                    <Checkbox 
                      v-model="filters.searchInDescription" 
                      inputId="search-description"
                      binary
                    />
                    <label for="search-description">в описании</label>
                  </div>
                </div>
              </div>
            </div>

            <!-- 2. Задача -->
            <div class="filter-section">
              <h4>Задача</h4>
              <div class="filter-content">
                <Dropdown 
                  v-model="filters.selectedTask" 
                  :options="taskOptions"
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Выберите задачу"
                  class="w-full mb-3"
                />
                <div class="field-checkbox">
                  <Checkbox 
                    v-model="filters.showWithResponse" 
                    inputId="show-response"
                    binary
                  />
                  <label for="show-response">показывать вакансии с откликом</label>
                </div>
              </div>
            </div>

            <!-- 3. Статус вакансии -->
            <div class="filter-section">
              <h4>Статус вакансии</h4>
              <div class="filter-content">
                <div class="checkbox-group">
                  <div class="field-checkbox">
                    <Checkbox 
                      v-model="filters.statusActive" 
                      inputId="status-active"
                      binary
                    />
                    <label for="status-active">Активна</label>
                  </div>
                  <div class="field-checkbox">
                    <Checkbox 
                      v-model="filters.statusOutdated" 
                      inputId="status-outdated"
                      binary
                    />
                    <label for="status-outdated">Устарела</label>
                  </div>
                  <div class="field-checkbox">
                    <Checkbox 
                      v-model="filters.statusArchived" 
                      inputId="status-archived"
                      binary
                    />
                    <label for="status-archived">В архиве</label>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Chip from 'primevue/chip'
import Tag from 'primevue/tag'
import Rating from 'primevue/rating'
import InputText from 'primevue/inputtext'
import Checkbox from 'primevue/checkbox'
import Dropdown from 'primevue/dropdown'

// Filter data
const filters = ref({
  searchText: '',
  searchInTitle: true,
  searchInDescription: true,
  selectedTask: 'fastapi',
  showWithResponse: true,
  statusActive: true,
  statusOutdated: false,
  statusArchived: false
})

// Task options for dropdown
const taskOptions = ref([
  { label: 'Удаленка FastAPI', value: 'fastapi' },
  { label: 'Удаленка Django', value: 'django' },
  { label: 'React разработка', value: 'react' },
  { label: 'DevOps задачи', value: 'devops' },
  { label: 'Все задачи', value: 'all' }
])

// Sorting options
const selectedSort = ref('relevance')
const sortOptions = ref([
  { label: 'По релевантности', value: 'relevance' },
  { label: 'По оценке', value: 'rating' },
  { label: 'По зарплате', value: 'salary' }
])

// Sample data for vacancies
const vacancies = ref([
  {
    id: 1,
    title: 'Python Architect',
    salary: 'от 350 000 за месяц на руки',
    experience: 'от 5 лет',
    employment: 'Полная занятость',
    schedule: '5/2',
    hours: '8',
    workFormat: 'удалённо',
    publishedDate: 'Вакансия опубликована 16.09.2025',
    skills: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS'],
    description: 'Мы ищем опытного Python архитектора для разработки высоконагруженных систем. Работа с микросервисами, оптимизация производительности.',
    fullDescription: `
      <h4>О компании</h4>
      <p>TechCorp Solutions — ведущая IT-компания, специализирующаяся на разработке высоконагруженных систем и облачных решений. Мы работаем с клиентами из различных отраслей: финтех, e-commerce, медиа и телекоммуникации.</p>
      
      <h4>Обязанности</h4>
      <ul>
        <li>Проектирование и разработка архитектуры высоконагруженных систем на Python</li>
        <li>Создание микросервисной архитектуры с использованием FastAPI и Django</li>
        <li>Оптимизация производительности приложений и баз данных</li>
        <li>Работа с PostgreSQL, Redis, Elasticsearch</li>
        <li>Настройка CI/CD процессов с использованием Docker и Kubernetes</li>
        <li>Интеграция с облачными сервисами AWS</li>
        <li>Code review и менторство junior разработчиков</li>
        <li>Участие в планировании технических решений</li>
      </ul>
      
      <h4>Требования</h4>
      <ul>
        <li>Опыт разработки на Python от 5 лет</li>
        <li>Глубокие знания Django и FastAPI</li>
        <li>Опыт работы с PostgreSQL, Redis</li>
        <li>Знание Docker, Kubernetes</li>
        <li>Опыт работы с AWS</li>
        <li>Понимание принципов микросервисной архитектуры</li>
        <li>Опыт оптимизации производительности</li>
        <li>Знание алгоритмов и структур данных</li>
        <li>Опыт работы в команде и менторства</li>
      </ul>
      
      <h4>Условия работы</h4>
      <ul>
        <li>Удаленная работа с возможностью посещения офиса</li>
        <li>Гибкий график работы</li>
        <li>Конкурентная заработная плата</li>
        <li>Медицинская страховка</li>
        <li>Обучение и развитие за счет компании</li>
        <li>Современное оборудование</li>
        <li>Дружная команда профессионалов</li>
      </ul>
    `,
    status: 'Активна',
    updates: [
      { id: 1, text: 'Удаленка FastAPI', date: '12.09.2025 12:00' },
      { id: 2, text: 'Удаленка Django', date: '12.09.2025 12:00' }
    ],
    employer: {
      name: 'TechCorp Solutions',
      address: 'Москва, ул. Тверская, д. 15',
      rating: 4.2,
      email: 'hr@techcorp.ru',
      phone: '+7 (495) 123-45-67'
    },
    userRating: 0,
    responseLeft: false,
    showFullDescription: false
  },
  {
    id: 2,
    title: 'Senior React Developer',
    salary: 'от 280 000 до 400 000 за месяц',
    experience: 'от 3 лет',
    employment: 'Полная занятость',
    schedule: '5/2',
    hours: '8',
    workFormat: 'гибрид',
    publishedDate: 'Вакансия опубликована 15.09.2025',
    skills: ['React', 'TypeScript', 'Redux', 'Node.js', 'GraphQL'],
    description: 'Разработка пользовательских интерфейсов для крупных корпоративных клиентов. Работа в команде из 8 разработчиков.',
    fullDescription: `
      <h4>О компании</h4>
      <p>Digital Innovations — динамично развивающаяся компания, специализирующаяся на создании современных веб-приложений и мобильных решений. Мы работаем с клиентами из сферы финансов, здравоохранения и образования.</p>
      
      <h4>Обязанности</h4>
      <ul>
        <li>Разработка пользовательских интерфейсов на React и TypeScript</li>
        <li>Создание переиспользуемых компонентов и библиотек</li>
        <li>Интеграция с REST API и GraphQL</li>
        <li>Оптимизация производительности фронтенд приложений</li>
        <li>Работа с Redux для управления состоянием</li>
        <li>Написание unit и integration тестов</li>
        <li>Code review и участие в архитектурных решениях</li>
        <li>Менторство junior разработчиков</li>
      </ul>
      
      <h4>Требования</h4>
      <ul>
        <li>Опыт разработки на React от 3 лет</li>
        <li>Глубокие знания TypeScript</li>
        <li>Опыт работы с Redux, MobX или другими state management решениями</li>
        <li>Знание Node.js и Express</li>
        <li>Опыт работы с GraphQL</li>
        <li>Знание современных инструментов сборки (Webpack, Vite)</li>
        <li>Опыт написания тестов (Jest, React Testing Library)</li>
        <li>Понимание принципов UX/UI дизайна</li>
      </ul>
    `,
    status: 'Активна',
    updates: [
      { id: 1, text: 'Добавлен TypeScript', date: '14.09.2025 15:30' }
    ],
    employer: {
      name: 'Digital Innovations',
      address: 'Санкт-Петербург, Невский проспект, д. 28',
      rating: 4.5,
      email: 'jobs@digital.ru',
      phone: '+7 (812) 987-65-43'
    },
    userRating: 0,
    responseLeft: false,
    showFullDescription: false
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    salary: 'от 320 000 за месяц на руки',
    experience: 'от 4 лет',
    employment: 'Полная занятость',
    schedule: '5/2',
    hours: '8',
    workFormat: 'удалённо',
    publishedDate: 'Вакансия опубликована 14.09.2025',
    skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'Jenkins', 'Python'],
    description: 'Настройка и поддержка CI/CD процессов, автоматизация деплоя, мониторинг инфраструктуры.',
    fullDescription: `
      <h4>О компании</h4>
      <p>CloudTech Systems — компания, специализирующаяся на облачных технологиях и DevOps решениях. Мы помогаем клиентам переходить в облако и оптимизировать их инфраструктуру.</p>
      
      <h4>Обязанности</h4>
      <ul>
        <li>Настройка и поддержка CI/CD процессов с использованием Jenkins, GitLab CI</li>
        <li>Управление Kubernetes кластерами</li>
        <li>Автоматизация деплоя приложений</li>
        <li>Настройка мониторинга инфраструктуры (Prometheus, Grafana)</li>
        <li>Работа с Docker и контейнеризацией</li>
        <li>Управление облачной инфраструктурой AWS</li>
        <li>Написание Infrastructure as Code с использованием Terraform</li>
        <li>Настройка логирования и алертинга</li>
        <li>Оптимизация производительности и стоимости инфраструктуры</li>
      </ul>
      
      <h4>Требования</h4>
      <ul>
        <li>Опыт работы в DevOps от 4 лет</li>
        <li>Глубокие знания Kubernetes</li>
        <li>Опыт работы с Docker</li>
        <li>Знание AWS (EC2, S3, RDS, Lambda, CloudFormation)</li>
        <li>Опыт работы с Terraform</li>
        <li>Знание Jenkins, GitLab CI или других CI/CD систем</li>
        <li>Опыт настройки мониторинга (Prometheus, Grafana, ELK)</li>
        <li>Знание Python или других языков программирования</li>
        <li>Понимание принципов безопасности в облаке</li>
      </ul>
    `,
    status: 'Активна',
    updates: [
      { id: 1, text: 'Обновлен Kubernetes', date: '13.09.2025 10:15' },
      { id: 2, text: 'Добавлен Terraform', date: '13.09.2025 10:15' }
    ],
    employer: {
      name: 'CloudTech Systems',
      address: 'Москва, ул. Арбат, д. 42',
      rating: 4.0,
      email: 'careers@cloudtech.com',
      phone: '+7 (495) 555-12-34'
    },
    userRating: 0,
    responseLeft: true
  }
])

const getStatusSeverity = (status) => {
  switch (status) {
    case 'Активна': return 'success'
    case 'Приостановлена': return 'warning'
    case 'Закрыта': return 'danger'
    default: return 'info'
  }
}

const updateUserRating = (vacancyId, rating) => {
  const vacancy = vacancies.value.find(v => v.id === vacancyId)
  if (vacancy) {
    vacancy.userRating = rating
  }
}

const markResponse = (vacancyId) => {
  const vacancy = vacancies.value.find(v => v.id === vacancyId)
  if (vacancy) {
    vacancy.responseLeft = true
  }
}

const archiveVacancy = (vacancyId) => {
  const index = vacancies.value.findIndex(v => v.id === vacancyId)
  if (index > -1) {
    vacancies.value.splice(index, 1)
  }
}

const toggleFullDescription = (vacancyId) => {
  const vacancy = vacancies.value.find(v => v.id === vacancyId)
  if (vacancy) {
    vacancy.showFullDescription = !vacancy.showFullDescription
  }
}
</script>

<style scoped>
.vacancies-page {
  max-width: 1600px;
  margin: 0 auto;
}

.content-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 2rem;
  align-items: start;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--surface-border);
}

.page-header h1 {
  margin: 0;
  font-size: 2rem;
  font-weight: 600;
  color: var(--text-color);
}

.header-actions {
  display: flex;
  gap: 0.5rem;
}

.vacancies-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.sorting-section {
  margin-bottom: 1rem;
  padding: 1rem;
  background: var(--surface-card);
  border: 1px solid var(--surface-border);
  border-radius: var(--border-radius);
}

.sorting-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sorting-label {
  font-weight: 600;
  color: var(--text-color);
  margin: 0;
  white-space: nowrap;
}

.sort-dropdown {
  min-width: 200px;
}

.vacancy-card {
  margin-bottom: 0;
}

.vacancy-content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 2rem;
  padding: 0;
}

.block {
  padding: 1rem;
  border-right: 1px solid var(--surface-border);
}

.block:last-child {
  border-right: none;
}

.block-1 {
  min-width: 280px;
}

.block-2 {
  min-width: 300px;
}

.block-3 {
  min-width: 250px;
}

.block-4 {
  min-width: 280px;
  position: relative;
}

.vacancy-title {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-color);
}

.salary {
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--green-500);
}

.job-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-color-secondary);
}

.detail-item i {
  width: 16px;
  color: var(--primary-color);
}

.publication-date {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  color: var(--text-color-secondary);
}

.publication-date i {
  color: var(--primary-color);
}

.skills-section h4,
.updates-section h4,
.employer-info h4,
.user-rating h4,
.contacts-section h4 {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-color);
}

.skills-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.description-section {
  margin-top: 1rem;
}

.description {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  line-height: 1.4;
  color: var(--text-color-secondary);
}

.description-toggle-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.description-toggle-btn :deep(.p-button-icon) {
  order: 2;
}

.status-section {
  margin-bottom: 1rem;
}

.updates-list {
  margin-bottom: 1rem;
}

.update-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.25rem 0;
  font-size: 0.8rem;
  border-bottom: 1px solid var(--surface-border);
}

.update-item:last-child {
  border-bottom: none;
}

.update-text {
  color: var(--text-color);
}

.update-date {
  color: var(--text-color-secondary);
}

.employer-name {
  margin: 0 0 0.25rem 0;
  font-weight: 600;
  color: var(--text-color);
}

.employer-address {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  color: var(--text-color-secondary);
}

.employer-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.rating-text {
  font-size: 0.9rem;
  color: var(--text-color-secondary);
}

.user-rating {
  margin-bottom: 1rem;
}

.response-section {
  margin-bottom: 1rem;
}

.response-sent {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--green-500);
  font-weight: 600;
}

.contact-info {
  margin-top: 0.5rem;
}

.contact-info p {
  margin: 0.25rem 0;
  font-size: 0.9rem;
  color: var(--text-color-secondary);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.contact-info i {
  width: 16px;
  color: var(--primary-color);
}

.archive-section {
  margin-top: 1rem;
}

.archive-btn {
  transition: all 0.2s;
}

.full-description {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid var(--surface-border);
}

.description-header {
  margin-bottom: 1.5rem;
}

.description-header h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-color);
}

.description-content {
  margin-bottom: 2rem;
  line-height: 1.6;
  color: var(--text-color);
}

.description-content h4 {
  margin: 1.5rem 0 0.75rem 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--primary-color);
}

.description-content h4:first-child {
  margin-top: 0;
}

.description-content p {
  margin: 0 0 1rem 0;
  color: var(--text-color-secondary);
}

.description-content ul {
  margin: 0 0 1rem 0;
  padding-left: 1.5rem;
  color: var(--text-color-secondary);
}

.description-content li {
  margin-bottom: 0.5rem;
}

.description-footer {
  display: flex;
  justify-content: center;
  padding-top: 1rem;
  border-top: 1px solid var(--surface-border);
}

.filters-panel {
  position: sticky;
  top: 2rem;
}

.filter-section {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--surface-border);
}

.filter-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.filter-section h4 {
  margin: 0 0 1rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-color);
}

.filter-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.field-checkbox label {
  font-size: 0.9rem;
  color: var(--text-color);
  cursor: pointer;
  margin: 0;
}

@media (max-width: 1200px) {
  .content-layout {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .filters-panel {
    position: static;
    order: -1;
  }
  
  .vacancy-content {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  
  .block {
    border-right: none;
    border-bottom: 1px solid var(--surface-border);
  }
  
  .block:last-child {
    border-bottom: none;
  }
}

@media (max-width: 768px) {
  .vacancy-content {
    grid-template-columns: 1fr;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .header-actions {
    width: 100%;
    justify-content: flex-start;
  }
  
  .content-layout {
    gap: 1rem;
  }
  
  .sorting-controls {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .sort-dropdown {
    width: 100%;
    min-width: auto;
  }
}
</style>
