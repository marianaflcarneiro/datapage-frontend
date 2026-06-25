import type { Vehicle } from '@/types/vehicle'
import {vehicles as mockVehicles} from '@/mocks/vehicles'

const STORAGE_KEY = 'vehicles'

export const getVehicles = async (): Promise<Vehicle[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const savedVehicles = localStorage.getItem(STORAGE_KEY)

      if (savedVehicles) {
        resolve(JSON.parse(savedVehicles))
        return
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(mockVehicles)
      )

      resolve(mockVehicles)
    }, 800)
  })
}

export const createVehicle = async (
  vehicle: Vehicle
): Promise<void> => {
  const currentVehicles = await getVehicles()

  currentVehicles.unshift(vehicle)

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(currentVehicles)
  )
}