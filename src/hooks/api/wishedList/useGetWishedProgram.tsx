import { getWishedProgram } from '@Evolui/api/firestore/wished'
import { WishedProgramData } from '@Evolui/api/firestore/wished/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { appProgramWishedAtom } from '@Evolui/store/programs/programWishedList'
import { useAtom } from 'jotai'
import { useState } from 'react'

export const useGetWishedProgram = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [programWished, setProgramWished] = useAtom(appProgramWishedAtom)

  const handleGetWishedProgram = async (user_uuid: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await getWishedProgram(user_uuid)
      setProgramWished((response as WishedProgramData[]) ?? [])
      return response
    } catch (error) {
      setError((error as Error).message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const isProgramWished = async ({
    program_uuid,
    reload,
  }: {
    program_uuid: string
    reload?: boolean
  }): Promise<boolean> => {
    if (!programWished || reload) {
      const response = await handleGetWishedProgram(appStore?.user?.user_uuid!)
      if (!response) return false
      return response?.some((wished) => wished.program_uuid === program_uuid) ?? false
    }
    return programWished?.some((wished) => wished.program_uuid === program_uuid) ?? false
  }

  return { handleGetWishedProgram, programWished, error, loading, isProgramWished }
}
