import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import Input from '@Evolui/components/molecules/Field/Inputs'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Row, Spacer, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { ProgramItem } from '../../components/programs/programItem'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedsItem } from '../../components/training-isolateds/trainingIsolatedsItem'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { FilterData, useFilteringResult } from '../../hooks/useFilteringResult'
import { ActivityIndicator, Dimensions } from 'react-native'
import { isFavoriteProgram, isFavoriteTrainingIso } from '../../libs/isFavorite'
import { FilterBox } from '../../components/filters/filterBox'

interface FilteringResultProps {
  filterData: Partial<FilterData>
}

export const FilteringResult = ({ filterData }: FilteringResultProps) => {
  const { height } = Dimensions.get('window')

  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()
  const {
    view,
    searchValue,
    setSearchValue,
    cleanData,
    filtersAdded,
    programWished,
    trainingWished,
  } = useFilteringResult(filterData)


  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader
        bkIcon={false}
        title={
          <Text.H3Bold textAlign="center">
            Filtrar {view === 'programs' ? 'programas' : 'treinos'}
          </Text.H3Bold>
        }
      />
      <FilterBox
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        view={view}
        filtersAdded={filtersAdded}
      />
      <Row px={16} style={{ gap: 16 }} flexWrap="wrap">
        {cleanData.map((item, index) => {
          if (view === 'programs') {
            return (
              <Box key={index + 1} style={{ flex: 1, minWidth: '60%' }}>
                <ProgramItem
                  isFavorite={isFavoriteProgram(item.attributes.uuid, programWished!)}
                  data={item as ProgramPopulate}
                  onCallBack={() => {}}
                />
              </Box>
            )
          }
          return (
            <Box key={index + 1} style={{ flex: 1, minWidth: '40%' }}>
              <TrainingIsolatedsItem
                isFavorite={isFavoriteTrainingIso(item.attributes.uuid, trainingWished!)}
                data={item as TrainingIsolatedPopulate}
                onCallBack={() => {}}
              />
            </Box>
          )
        })}
      </Row>
    </StandardView>
  )
}
