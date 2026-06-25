export interface Vehicle {
  id: number
  brand: string
  model: string
  year: number
  plate: string
  color: string
  price: number
  image: string
  type: 'carro' | 'moto' | 'caminhao'
  status: 'disponivel' | 'vendido' | 'reservado'
  description: string
}