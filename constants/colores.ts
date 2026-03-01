export const colores = {
  moradoOscuro: '#4A1D3F',
  morado: '#8A4F7A',
  moradoClaro: '#B47BA4',
  lila: '#D4A5C4',
  rosa: '#F7C5D1',
  rosaClaro: '#FFE0EB',
  blanco: '#FFFFFF',
  gris: '#666666',
  grisClaro: '#F5F5F5',
  error: '#ff4444',
  exito: '#00C851',
} as const;

export type Colores = typeof colores;