const BASE_URL = 'https://6a0511d8aa826ca75c097374.mockapi.io'

export const endpoints = {
 estudiantes: `${BASE_URL}/Estudiantes?limit=100`,
  asignaturas: `${BASE_URL}/Asignaturas`,
}

export async function getAll(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error al obtener datos')
  return res.json()
}
export async function createOne(url, data) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Error al crear')
  return res.json()
}
