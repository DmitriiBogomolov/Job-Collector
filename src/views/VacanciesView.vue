<template>
  <div class="vacancies-page">
    <div class="page-header">
      <h1>Вакансии</h1>
      <div class="header-actions">
        <Button label="Добавить поиск" icon="pi pi-plus" class="mr-2" />
        <Button label="Обновить все" icon="pi pi-refresh" outlined />
      </div>
    </div>

    <div class="vacancies-list">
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
                <Button label="Подробнее" icon="pi pi-arrow-right" text size="small" />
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
                <Button label="Обновить" icon="pi pi-refresh" size="small" outlined />
              </div>
              
              <div class="employer-info">
                <h4>Работодатель:</h4>
                <p class="employer-name">{{ vacancy.employer.name }}</p>
                <div class="employer-rating">
                  <Rating :modelValue="vacancy.employer.rating" :readonly="true" :stars="5" />
                  <span class="rating-text">{{ vacancy.employer.rating }}/5</span>
                </div>
              </div>
            </div>

            <!-- Блок 4: Действия пользователя -->
            <div class="block block-4">
              <div class="user-rating">
                <h4>Моя оценка:</h4>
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
        </template>
      </Card>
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
    status: 'Активна',
    updates: [
      { id: 1, text: 'Удаленка FastAPI', date: '12.09.2025 12:00' },
      { id: 2, text: 'Удаленка Django', date: '12.09.2025 12:00' }
    ],
    employer: {
      name: 'TechCorp Solutions',
      rating: 4.2,
      email: 'hr@techcorp.ru',
      phone: '+7 (495) 123-45-67'
    },
    userRating: 0,
    responseLeft: false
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
    status: 'Активна',
    updates: [
      { id: 1, text: 'Добавлен TypeScript', date: '14.09.2025 15:30' }
    ],
    employer: {
      name: 'Digital Innovations',
      rating: 4.5,
      email: 'jobs@digital.ru',
      phone: '+7 (812) 987-65-43'
    },
    userRating: 0,
    responseLeft: false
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
    status: 'Активна',
    updates: [
      { id: 1, text: 'Обновлен Kubernetes', date: '13.09.2025 10:15' },
      { id: 2, text: 'Добавлен Terraform', date: '13.09.2025 10:15' }
    ],
    employer: {
      name: 'CloudTech Systems',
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
</script>

<style scoped>
.vacancies-page {
  max-width: 1400px;
  margin: 0 auto;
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
  margin: 0 0 0.5rem 0;
  font-weight: 600;
  color: var(--text-color);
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

@media (max-width: 1200px) {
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
}
</style>
