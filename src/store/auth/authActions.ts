import { deleteToken } from '@app/services'
import { store } from '@app/store/store'

import { isSignedInAtom } from './authState'

export async function signOut() {
  await deleteToken()
  store.set(isSignedInAtom, false)
}
