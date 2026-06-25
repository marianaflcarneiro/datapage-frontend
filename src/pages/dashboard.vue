<template>
  <DashboardLayout>
    <q-page class="q-pa-md">
      <div class="row q-col-gutter-md q-mb-lg items-center">
        <div class="col-12 col-md-3">
          <q-select
            v-model="selectedType"
            label="Tipo"
            :options="typeOptions"
            outlined
            size="md"
          />
        </div>

        <div class="col-12 col-md-3">
          <q-select
            v-model="selectedStatus"
            label="Status"
            :options="statusOptions"
            outlined
          />
        </div>

        <div class="col flex justify-end">
          <q-btn
            label="Novo Veículo"
            color="dark"
            size="md"
            @click="isCreateModalOpen = true"
          />
        </div>
      </div>

      <div class="row q-col-gutter-md">
        <div
          v-for="vehicle in filteredVehicles"
          :key="vehicle.id"
          class="col-12 col-sm-6 col-md-4 col-lg-3"
        >
        <VehicleCard
          :vehicle="vehicle"
          @view-details="openVehicleDetails"
        />
        </div>
      </div>
      
      <VehicleDetailsModal
        v-model="isDetailsModalOpen"
        :vehicle="selectedVehicle"
      />

      <VehicleFormModal
        v-model="isCreateModalOpen"
        @create="handleCreateVehicle"
      />
    </q-page>
  </DashboardLayout>
</template>

<script setup lang="ts">
  import {ref, onMounted, computed} from 'vue'
  import {getVehicles, createVehicle} from '@/services/vehicles.service'
  import type {Vehicle} from '@/types/vehicle'
  import DashboardLayout from '@/layout/DashboardLayout.vue'
  import {typeOptions, statusOptions} from '@/constants/vehicle-options'
  import VehicleCard from '@/components/VehicleCard.vue'
  import VehicleDetailsModal from '@/components/VehicleDetailsModal.vue'
  import VehicleFormModal from '@/components/VehicleFormModal.vue'

  const vehicles = ref<Vehicle[]>([])
  const selectedType = ref('todos')
  const selectedStatus = ref('todos')

  const selectedVehicle = ref<Vehicle | null>(null)
  const isDetailsModalOpen = ref(false)
  const isCreateModalOpen = ref(false)

  const openVehicleDetails = (vehicle: Vehicle) => {
    selectedVehicle.value = vehicle
    isDetailsModalOpen.value = true
  }

  onMounted(async () => {
    vehicles.value = await getVehicles()
  })

  const filteredVehicles = computed(() => {
    return vehicles.value.filter(vehicle => {
      const matchesType =
        selectedType.value === 'todos' ||
        vehicle.type === selectedType.value

      const matchesStatus =
        selectedStatus.value === 'todos' ||
        vehicle.status === selectedStatus.value

      return matchesType && matchesStatus
    })
  })

  const handleCreateVehicle = async (
    vehicle: Vehicle
  ) => {
    await createVehicle(vehicle)

    vehicles.value = await getVehicles()
  }

  definePage({
    meta: {
      requiresAuth: true
    }
  })
</script>