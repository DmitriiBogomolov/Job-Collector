<template>
  <div class="scheduler-page">
    <Card>
      <template #title>
        <div class="flex align-items-center">
          <i class="pi pi-calendar mr-2"></i>
          Планировщик
        </div>
      </template>
      <template #content>
        <p>Планировщик для автоматического поиска и обработки вакансий.</p>
        <div class="mt-4">
          <Button label="Создать задачу" icon="pi pi-plus" class="mr-2" />
          <Button label="Просмотр задач" icon="pi pi-list" outlined />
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
.scheduler-page {
  max-width: 1200px;
}
</style>
