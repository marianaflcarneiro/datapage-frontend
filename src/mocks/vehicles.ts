import type {Vehicle} from '@/types/vehicle'
import golImage from '@/assets/vehicles/gol.jpg'
import hondaImage from '@/assets/vehicles/honda.webp'
import mercedesImage from '@/assets/vehicles/mercedes-benz.jpeg'
import r450Image from '@/assets/vehicles/R450.png'
import toyotaImage from '@/assets/vehicles/toyota.png'

export const vehicles: Vehicle[] = [
  {
    id: 1,
    brand: 'Volkswagen',
    model: 'Gol',
    year: 2022,
    plate: 'ABC-1234',
    color: 'Cinza',
    price: 68500,
    image: golImage,
    type: 'carro',
    status: 'disponivel',
    description: 'Veículo utilizado para visitas comerciais.'
  },
  {
    id: 2,
    brand: 'Honda',
    model: 'CG 160 Titan',
    year: 2024,
    plate: 'DEF-5678',
    color: 'Vermelho',
    price: 19800,
    image: hondaImage,
    type: 'moto',
    status: 'reservado',
    description: 'Moto utilizada para entregas rápidas.'
  },
  {
    id: 3,
    brand: 'Mercedes-Benz',
    model: 'Accelo 1016',
    year: 2021,
    plate: 'GHI-9012',
    color: 'Azul',
    price: 315000,
    image: mercedesImage,
    type: 'caminhao',
    status: 'disponivel',
    description: 'Caminhão para transporte de cargas.'
  },
  {
    id: 4,
    brand: 'Toyota',
    model: 'Corolla XEi',
    year: 2024,
    plate: 'JKL-3456',
    color: 'Branco',
    price: 164500,
    image: toyotaImage,
    type: 'carro',
    status: 'vendido',
    description: 'Sedan executivo da frota.'
  },
  {
    id: 5,
    brand: 'Scania',
    model: 'R450',
    year: 2023,
    plate: 'MNO-7890',
    color: 'Branco',
    price: 685000,
    image: r450Image,
    type: 'caminhao',
    status: 'reservado',
    description: 'Veículo de transporte rodoviário.'
  },
]