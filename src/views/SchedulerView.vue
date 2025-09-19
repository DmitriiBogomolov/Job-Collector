<template>
  <div class="scheduler-page">
    <div class="page-header">
      <h1>Планировщик</h1>
    </div>

    <!-- Таблица задач поиска -->
    <div class="tasks-table-container">
      <DataTable 
        :value="tasks" 
        class="tasks-table"
        :paginator="false"
        :rows="10"
        responsiveLayout="scroll"
      >
        <!-- Описание -->
        <Column field="description" header="Описание" class="description-column">
          <template #body="slotProps">
            <div class="task-description">
              {{ slotProps.data.description }}
            </div>
          </template>
        </Column>

        <!-- Фильтры -->
        <Column field="filters" header="Фильтры" class="filters-column">
          <template #body="slotProps">
            <div class="task-filters">
              <div v-for="filter in slotProps.data.filters" :key="filter.id" class="filter-item">
                <span class="filter-tag">{{ filter.tag }}</span>
                <span class="filter-count">{{ filter.count }}</span>
              </div>
            </div>
          </template>
        </Column>

        <!-- Вакансии -->
        <Column field="vacancies" header="Вакансии" class="vacancies-column">
          <template #body="slotProps">
            <div class="vacancies-info">
              <span class="total-vacancies">{{ slotProps.data.vacancies.total }}</span>
              <span class="new-vacancies">({{ slotProps.data.vacancies.new }} новых)</span>
            </div>
          </template>
        </Column>

        <!-- За всё время -->
        <Column field="totalTime" header="За всё время" class="total-time-column">
          <template #body="slotProps">
            <div class="total-time">
              {{ slotProps.data.totalTime }}
            </div>
          </template>
        </Column>

        <!-- Задача создана -->
        <Column field="createdDate" header="Задача создана" class="created-date-column">
          <template #body="slotProps">
            <div class="created-date">
              {{ slotProps.data.createdDate }}
            </div>
          </template>
        </Column>

        <!-- Статус задачи -->
        <Column field="status" header="Статус задачи" class="status-column">
          <template #body="slotProps">
            <Tag 
              :value="slotProps.data.status" 
              :severity="getStatusSeverity(slotProps.data.status)"
              class="status-tag"
            />
          </template>
        </Column>

        <!-- Действия -->
        <Column header="Действия" class="actions-column">
          <template #body="slotProps">
            <Button 
              icon="pi pi-pencil" 
              class="p-button-text p-button-sm edit-button"
              @click="editTask(slotProps.data)"
              v-tooltip.top="'Редактировать задачу'"
            />
          </template>
        </Column>
      </DataTable>
    </div>

    <!-- Нижняя панель с кнопкой добавления и счетчиком -->
    <div class="bottom-panel">
      <div class="add-task-section">
        <Button 
          icon="pi pi-plus" 
          label="Добавить задачу"
          class="add-task-button"
          @click="addTask"
        />
      </div>
      
      <div class="tasks-counter">
        <span class="counter-text">Всего: {{ tasks.length }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import Tag from 'primevue/tag'

// Данные задач поиска
const tasks = ref([
  {
    id: 1,
    description: 'Удаленка FastAPI',
    filters: [
      { id: 1, tag: 'Удаленка', count: 86 },
      { id: 2, tag: 'FastAPI', count: 32 },
      { id: 3, tag: 'Python', count: 75 }
    ],
    vacancies: {
      total: 150,
      new: 4
    },
    totalTime: 300,
    createdDate: '14 августа 2025',
    status: 'Активна'
  },
  {
    id: 2,
    description: 'Python разработчик',
    filters: [
      { id: 1, tag: 'Python', count: 120 },
      { id: 2, tag: 'Django', count: 45 },
      { id: 3, tag: 'Опыт 3+', count: 89 }
    ],
    vacancies: {
      total: 89,
      new: 2
    },
    totalTime: 180,
    createdDate: '12 августа 2025',
    status: 'Активна'
  },
  {
    id: 3,
    description: 'Frontend React',
    filters: [
      { id: 1, tag: 'React', count: 95 },
      { id: 2, tag: 'TypeScript', count: 67 },
      { id: 3, tag: 'Удаленка', count: 43 }
    ],
    vacancies: {
      total: 75,
      new: 1
    },
    totalTime: 150,
    createdDate: '10 августа 2025',
    status: 'Приостановлена'
  }
])

// Функция для определения цвета статуса
const getStatusSeverity = (status) => {
  switch (status) {
    case 'Активна':
      return 'success'
    case 'Приостановлена':
      return 'warning'
    case 'Завершена':
      return 'info'
    default:
      return 'secondary'
  }
}

// Функции для работы с задачами
const addTask = () => {
  console.log('Добавить новую задачу')
  // Здесь будет логика добавления новой задачи
}

const editTask = (task) => {
  console.log('Редактировать задачу:', task)
  // Здесь будет логика редактирования задачи
}
</script>

<style scoped>
.scheduler-page {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
}

.page-header h1 {
  margin: 0;
  font-size: 2rem;
  font-weight: 600;
  color: var(--text-color);
}

.tasks-table-container {
  background: var(--surface-card);
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  overflow: hidden;
}

.tasks-table {
  width: 100%;
}

.tasks-table :deep(.p-datatable-thead > tr > th) {
  background: var(--surface-100);
  color: var(--text-color);
  font-weight: 600;
  padding: 1rem;
  border-bottom: 1px solid var(--surface-border);
}

.tasks-table :deep(.p-datatable-tbody > tr > td) {
  padding: 1rem;
  border-bottom: 1px solid var(--surface-border);
  vertical-align: top;
}

.tasks-table :deep(.p-datatable-tbody > tr:hover) {
  background: var(--surface-50);
}

.task-description {
  font-weight: 500;
  color: var(--text-color);
}

.task-filters {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-tag {
  font-weight: 500;
  color: var(--text-color);
}

.filter-count {
  color: var(--text-color-secondary);
  font-size: 0.9rem;
}

.vacancies-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.total-vacancies {
  font-weight: 600;
  color: var(--text-color);
  font-size: 1.1rem;
}

.new-vacancies {
  color: var(--primary-color);
  font-size: 0.9rem;
  font-weight: 500;
}

.total-time {
  font-weight: 500;
  color: var(--text-color);
}

.created-date {
  color: var(--text-color-secondary);
  font-size: 0.9rem;
}

.status-tag {
  font-weight: 500;
}

.edit-button {
  color: var(--primary-color);
  transition: all 0.2s;
}

.edit-button:hover {
  background: var(--primary-50);
  color: var(--primary-600);
}

.bottom-panel {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 0;
  margin-top: 1rem;
  border-top: 1px solid var(--surface-border);
  background: var(--surface-card);
  border-radius: 8px;
  padding: 1.5rem 2rem;
}

.add-task-section {
  flex: 1;
  display: flex;
  justify-content: center;
}

.add-task-button {
  background: #3b82f6 !important;
  border: none !important;
  padding: 0.75rem 1.5rem !important;
  border-radius: 6px !important;
  font-weight: 500 !important;
  transition: all 0.2s !important;
  color: white !important;
  font-size: 0.9rem !important;
}

.add-task-button:hover {
  background: #2563eb !important;
  transform: translateY(-1px) !important;
  color: white !important;
}

.tasks-counter {
  flex-shrink: 0;
  background: var(--surface-100);
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: 1px solid var(--surface-border);
}

.counter-text {
  color: var(--text-color);
  font-size: 0.9rem;
  font-weight: 600;
}

/* Responsive */
@media (max-width: 768px) {
  .scheduler-page {
    padding: 1rem;
  }
  
  .bottom-panel {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
  
  .add-task-section {
    justify-content: stretch;
  }
  
  .add-task-button {
    width: 100%;
  }
  
  .tasks-counter {
    text-align: center;
  }
  
  .tasks-table :deep(.p-datatable-thead > tr > th),
  .tasks-table :deep(.p-datatable-tbody > tr > td) {
    padding: 0.75rem 0.5rem;
    font-size: 0.9rem;
  }
}
</style>