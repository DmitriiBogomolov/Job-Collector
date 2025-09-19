<template>
  <div class="statistics-page">
    <Card>
      <template #title>
        <div class="flex align-items-center">
          <i class="pi pi-chart-bar mr-2"></i>
          Статистика
        </div>
      </template>
      <template #content>
        <p>Аналитика и статистика по найденным вакансиям.</p>
        <div class="mt-4">
          <Button label="Обновить данные" icon="pi pi-refresh" class="mr-2" />
          <Button label="Экспорт отчета" icon="pi pi-download" outlined />
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Card from 'primevue/card'
import Button from 'primevue/button'
</script>

<style scoped>
.statistics-page {
  max-width: 1200px;
}
</style>
