export const getGoogleClientId = () => {
  return import.meta.env.VITE_GOOGLE_CLIENT_ID as string
}
export const getGooogleClientSecret = () => {
  return import.meta.env.VITE_GOOGLE_CLIENT_SECRET as string
}

export const getMicrosoftClientId = () => {
  return import.meta.env.VITE_MICROSOFT_CLIENT_ID as string
}
export const getMicrosoftClientSecret = () => {
  return import.meta.env.VITE_MICROSOFT_CLIENT_SECRET as string
}
