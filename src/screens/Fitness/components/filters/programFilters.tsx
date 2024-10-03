import { LandingHeader } from '@Evolui/components'
import { ButtonAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Row, Spacer, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useEffect, useState } from 'react'
import { FilterGrupTags } from '../../components/filters/filterGrupTags'
import {
  programsItialFilterData,
  objertiveData,
  placeData,
  styleData,
  trainerData,
} from '../../views/Filters/libs'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'

export const ProgramsFilters = () => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()
  const [canContinue, setCanContinue] = useState(false)
  const [canReset, setCanReset] = useState(false)
  const [filterData, setFilterData] = useState(programsItialFilterData)
  const [selectedFilterData, setSelectedFData] = useState(programsItialFilterData)

  const handleReset = () => {
    setFilterData(programsItialFilterData)
    setSelectedFData(programsItialFilterData)
    setCanContinue(false)
    setCanReset(false)
  }

  const handleContinue = () => {
    setFilterData(selectedFilterData)
    setCanContinue(false)
    setCanReset(false)
    goToFitnessViews({
      subView: 'filters',
      nestedView: 'filtering-result',
      params: { view: 'programs', ...selectedFilterData },
    })
  }

  useEffect(() => {
    if (
      selectedFilterData.place !== 'all' ||
      selectedFilterData.style !== 'all' ||
      selectedFilterData.opjetive !== 'all' ||
      selectedFilterData.trainer !== 'all'
    ) {
      setCanReset(true)
    }
    if (
      selectedFilterData.place !== filterData.place ||
      selectedFilterData.style !== filterData.style ||
      selectedFilterData.opjetive !== filterData.opjetive ||
      selectedFilterData.trainer !== filterData.trainer
    ) {
      setCanContinue(true)
    }
  }, [selectedFilterData])

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Box style={{ gap: 8 }}>
        <LandingHeader
          bkIcon={false}
          title={<Text.H3Bold textAlign="center">Filtrar programas</Text.H3Bold>}
        />
        <Box p={16} style={{ gap: 32 }}>
          <FilterGrupTags
            title="Local"
            data={placeData}
            currentValue={selectedFilterData.place}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, place: value }))}
          />
          <FilterGrupTags
            title="Estilo"
            data={styleData}
            currentValue={selectedFilterData.style}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, style: value }))}
          />
          <FilterGrupTags
            title="Objetivo"
            data={objertiveData}
            currentValue={selectedFilterData.opjetive}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, opjetive: value }))}
          />
          <FilterGrupTags
            title="Treinadora"
            data={trainerData}
            currentValue={selectedFilterData.trainer}
            onPress={(value) => setSelectedFData((pref) => ({ ...pref, trainer: value }))}
          />
          <Box style={{ gap: 8 }}>
            <ButtonAtom onPress={handleContinue} disabled={!canContinue}>
              Aplicar
            </ButtonAtom>

            <ButtonAtom
              onPress={handleReset}
              disabled={!canReset}
              variant="ghost"
              style={{ padding: 8 }}
            >
              Limpar Filtros
            </ButtonAtom>
          </Box>
          <Spacer y={8} />
        </Box>
      </Box>
    </StandardView>
  )
}
