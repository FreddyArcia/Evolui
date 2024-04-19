import { useEffect, useState } from 'react'
import { doc, onSnapshot, collection, query } from 'firebase/firestore'
import { firestore } from '@Evolui/firebase/config'
import useInternetConnection from '../useInternetConnection'
import { logErrorToFirestore } from '@Evolui/utils/logError'

/**
 * Hook para suscribirse a un documento o colección en Firestore
 * @param {string} type - Tipo de suscripción: 'document' o 'collection'
 * @param {string} path - Ruta del documento o colección en Firestore
 * @returns {Object} - Datos y estado de la suscripción
 */
function useFirestoreData(type: 'document' | 'collection', path: string) {
  const isConnected = useInternetConnection()

  const [firestoreData, setFirestoreData] = useState<any>(null)
  const [loading, setLoading] = useState<any>(true)
  const [error, setError] = useState<any>(null)

  useEffect(() => {
    let unsubscribe: any
    if (!isConnected) {
      setLoading(false)
    }

    try {
      if (type === 'document') {
        const docRef = doc(firestore, path)
        unsubscribe = onSnapshot(
          docRef,
          (doc) => {
            setFirestoreData({ id: doc.id, ...doc.data() })
            setLoading(false)
          },
          (err) => {
            setError(err)
            setLoading(false)
          }
        )
      } else if (type === 'collection') {
        const colRef = query(collection(firestore, path))
        unsubscribe = onSnapshot(
          colRef,
          (snapshot) => {
            const results = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
            setFirestoreData(results)
            setLoading(false)
          },
          (err) => {
            setError(err)
            setLoading(false)
          }
        )
      }
    } catch (error) {
      logErrorToFirestore('[useFirestoreData]', error)
      setError(error)
      setLoading(false)
    }

    // Cleanup function to unsubscribe from the snapshot listener
    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [type, path])

  return { firestoreData, loading, error }
}

export default useFirestoreData
