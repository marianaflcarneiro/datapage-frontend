<template>
  <q-dialog v-model="isOpen">
    <q-card style="min-width: 600px">
      <q-card-section>
        <div class="text-h6">
          Novo Veículo
        </div>
      </q-card-section>

      <q-card-section >
        <q-form
          class="column q-gutter-md"
          @submit="handleSubmit"
        >
        <div class="row q-col-gutter-md q-pl-md">
          <div class="col-6">
            <q-input
              v-model="form.brand"
              label="Marca"
              outlined
            />
          </div>

          <div class="col-6">
            <q-input
              v-model="form.model"
              label="Modelo"
              outlined
            />
          </div>

          <div class="col-6">
            <q-input
              v-model="form.year"
              label="Ano"
              type="number"
              outlined
            />
          </div>

          <div class="col-6">
            <q-input
              v-model="form.plate"
              label="Placa"
              outlined
            />
          </div>

          <div class="col-6">
            <q-input
              v-model="form.price"
              label="Valor"
              type="number"
              outlined
            />
          </div>

          <div class="col-6">
            <q-select
              v-model="form.type"
              label="Tipo"
              :options="typeOptions"
              outlined
            />
          </div>

          <div class="col-6">
            <q-select
              v-model="form.status"
              label="Status"
              :options="statusOptions"
              outlined
            />
          </div>

        </div>

          <q-card-actions align="right">
            <q-btn
              flat
              label="Cancelar"
              v-close-popup
            />

            <q-btn
              type="submit"
              color="primary"
              label="Salvar"
            />
          </q-card-actions>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {useQuasar} from 'quasar'

const $q = useQuasar()

const isOpen = defineModel<boolean>({
  default: false
})

const emit = defineEmits<{
  (e: 'create', vehicle: any): void
}>()

const typeOptions = [
  'carro',
  'moto',
  'caminhao'
]

const statusOptions = [
  'disponivel',
  'reservado',
  'vendido'
]

const form = ref({
  brand: '',
  model: '',
  year: null,
  plate: '',
  price: null,
  type: '',
  status: ''
})

const handleSubmit = () => {
  emit('create', {
    ...form.value,
    id: Date.now(),
    color: '',
    image: '',
    description: ''
  })

  $q.notify({
    type: 'positive',
    message: 'Veículo cadastrado com sucesso'
  })

  isOpen.value = false
}
</script>