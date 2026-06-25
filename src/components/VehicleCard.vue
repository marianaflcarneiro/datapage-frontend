<template>
  <q-card
    flat
    bordered
    class="vehicle-card cursor-pointer"
    @click="$emit('view-details', vehicle)"
  >
    <q-img
      :src="vehicle.image"
      height="240px"
    />

    <q-card-section>
      <div class="row items-center justify-between">

        <div>
          <div class="text-h6">
            {{ vehicle.model }}
          </div>

          <div class="text-caption text-grey">
            {{ vehicle.brand }}
          </div>
        </div>

        <q-chip
          size="md"
          :color="statusColor(vehicle.status)"
          text-color="white"
          class="text-weight-bold"
        >
          {{ vehicle.status }}
        </q-chip>

      </div>

      <div class="text-h5 text-weight-bold q-mt-md">
        R$ {{ vehicle.price.toLocaleString('pt-BR') }}
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import type { Vehicle } from '@/types/vehicle'

defineProps<{
  vehicle: Vehicle
}>()

defineEmits<{
  (e: 'view-details', vehicle: Vehicle): void
}>()

const statusColor = (status: Vehicle['status']) => {
  switch (status) {
    case 'disponivel':
      return 'positive'
    case 'reservado':
      return 'warning'
    case 'vendido':
      return 'negative'
    default:
      return 'grey'
  }
}
</script>

<style scoped>
.vehicle-card {
  border-radius: 16px;
  overflow: hidden;
}
</style>