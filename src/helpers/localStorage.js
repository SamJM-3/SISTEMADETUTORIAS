// Guarda un valor en LocalStorage
export function saveLocalStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// Lee un valor del LocalStorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key))
}

// Elimina un valor del LocalStorage
export function removeLocalStorage(key) {
  localStorage.removeItem(key)
}
