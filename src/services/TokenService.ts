import { ASYNC_STORAGE_KEYS } from '@Evolui/constants'
import { secureStore } from '@Evolui/utils'

const { USER_TOKEN } = ASYNC_STORAGE_KEYS

// TODO: Modify this type with token value that is accepted by your backend

export function setToken(token: string) {
  return secureStore.setItem(USER_TOKEN, token)
}

export async function getToken(): Promise<string | undefined> {
  const token = await secureStore.getItem(USER_TOKEN)

  if (!token) {
    return
  }

  return token
}

export async function deleteToken() {
  const token = await secureStore.getItem(USER_TOKEN)

  if (!token) return

  return secureStore.removeItem(USER_TOKEN)
}
