import { getToken } from '@Evolui/services'
import { InternalAxiosRequestConfig } from 'axios'

export const injectTokenToRequest = async (
  config: InternalAxiosRequestConfig<object>
): Promise<InternalAxiosRequestConfig<object>> => {
  const token = await getToken()

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }

  return config
}
