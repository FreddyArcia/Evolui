import { useColorScheme } from '@Evolui/contexts'
import { Text, useBottomSheet } from '@Evolui/design-system'
import { useGetProgramByUuid } from '@Evolui/hooks/api/programs/useGetProgramByUuid'
import { useCallback, useEffect, useState } from 'react'
import { SelecteNivelSheet } from '../components/programs/selectNevelSheet'

export const useProgramDetails = (program_uuid: string) => {
  const { colorScheme } = useColorScheme()
  const { handleGetProgramByUuid, program, loading } = useGetProgramByUuid({ populate: true })

  const [nivels, setNivels] = useState<number[] | null>(null)

  useEffect(() => {
    if (!program) {
      handleGetProgramByUuid(program_uuid)
    }
  }, [])

  useEffect(() => {
    if (program) {
      const { attributes } = program
      const nivelData = [
        attributes.beginner_level.length,
        attributes.middle_level.length,
        attributes.advanced_level.length,
      ]
      setNivels(nivelData)
    }
  }, [program])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, height, bottomSheetRef } =
    useBottomSheet({
      titleNode: <Text.H4Bold style={{ textAlign: 'center' }}>Personalizar programa</Text.H4Bold>,
    })

  const handleCloseSheet = useCallback(() => {
    bottomSheetRef?.current?.snapToPosition(-1)
  }, [bottomSheetRef])

  const handleOnPressSheetBtn = (selectedNivel: number, selectedWeek: number) => {
    console.log('[selectedNivel:]', selectedNivel, '[selectedWeek:]', selectedWeek)
    handleCloseSheet()
  }

  const bottomSheet = bottomSheetComponentRenderFunction(
    <SelecteNivelSheet onPress={handleOnPressSheetBtn} nivels={nivels} program={program} />
  )
  return { program, loading, height, presentBottomSheet, bottomSheet }
}
