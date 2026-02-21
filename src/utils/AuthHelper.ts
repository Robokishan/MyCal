import storage from './storage'
export const getHeaders = async () => {
  try {
    const token = storage.getToken()
    const headers = {
      Authorization: 'Bearer ' + token
    }
    return headers
  } catch {
    return undefined
  }
}
