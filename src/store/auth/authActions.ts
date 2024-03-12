import { deleteToken } from '@Evolui/services'
import { store } from '@Evolui/store/store'

import { isSignedInAtom } from './authState'

export async function signOut() {
  await deleteToken()
  store.set(isSignedInAtom, false)
}
