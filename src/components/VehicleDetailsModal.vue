<template>
  <q-dialog v-model="isOpen">
    <q-card style="min-width: 700px; max-width: 900px">
      <q-img
        :src="vehicle?.image"
        height="300px"
      />

      <q-card-section>
        <div class="row justify-between items-center">

          <div>
            <div class="text-h5">
              {{ vehicle?.brand }} {{ vehicle?.model }}
            </div>

            <div class="text-subtitle2 text-grey">
              {{ vehicle?.year }}
            </div>
          </div>

          <q-chip
            :color="statusColor(vehicle?.status)"
            text-color="white"
          >
            {{ vehicle?.status }}
          </q-chip>

        </div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <div class="row q-col-gutter-lg">

          <div class="col-6">
            <div class="text-caption text-grey">Placa</div>
            <div>{{ vehicle?.plate }}</div>
          </div>

          <div class="col-6">
            <div class="text-caption text-grey">Cor</div>
            <div>{{ vehicle?.color }}</div>
          </div>

          <div class="col-6">
            <div class="text-caption text-grey">Tipo</div>
            <div>{{ vehicle?.type }}</div>
          </div>

          <div class="col-6">
            <div class="text-caption text-grey">Valor</div>
            <div class="text-h6">
              R$ {{ vehicle?.price.toLocaleString('pt-BR') }}
            </div>
          </div>

        </div>

        <div class="q-mt-lg">
          <div class="text-caption text-grey">
            Descrição
          </div>

          <div>
            {{ vehicle?.description }}
          </div>
        </div>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn
          flat
          color="primary"
          label="Fechar"
          v-close-popup
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import type { Vehicle } from '@/types/vehicle'

const { vehicle } = defineProps<{
  vehicle: Vehicle | null
}>()

const isOpen = defineModel<boolean>({
  default: false
})

const statusColor = (status?: Vehicle['status']) => {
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