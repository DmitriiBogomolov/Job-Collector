<template>
  <div class="vacancies-page">
    <Card>
      <template #title>
        <div class="flex align-items-center">
          <i class="pi pi-briefcase mr-2"></i>
          Вакансии
        </div>
      </template>
      <template #content>
        <p>Здесь будет список вакансий с HeadHunter.</p>
        <div class="mt-4">
          <Button label="Добавить поиск" icon="pi pi-plus" class="mr-2" />
          <Button label="Обновить" icon="pi pi-refresh" outlined />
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
.vacancies-page {
  max-width: 1200px;
}
</style>
