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

interface FilteringResultProps {
  filterData: Partial<FilterData>
}

export const FilteringResult = ({ filterData }: FilteringResultProps) => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()
  const { view, searchValue, setSearchValue, cleanData, filtersAdded } =
    useFilteringResult(filterData)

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
      <Box px={16}>
        <Spacer y={16} />
        <Box
          px={16}
          style={{ backgroundColor: switchColor(colorScheme, 'body_primary_bg'), borderRadius: 10 }}
        >
          <Row style={{ gap: 8 }} alignItems="center">
            <ButtonAtom variant="ghost" style={{ padding: 0, borderRadius: 18 }}>
              <IconAtom
                name="magnifying-glass-evolui"
                color={switchColor(colorScheme, 'body_primary_text')}
                size={18}
              />
            </ButtonAtom>

            <Column flex={1}>
              <Input.search
                autoFocus
                onChange={setSearchValue}
                value={searchValue}
                placeholder={`Pesquisar ${view === 'programs' ? 'programas' : 'treinos'}`}
              />
            </Column>
            <ButtonAtom
              variant="ghost"
              style={{ padding: 0, borderRadius: 18 }}
              onPress={() => goToFitnessViews({ subView: 'filters', params: { view: 'programs' } })}
            >
              {filtersAdded && (
                <Box
                  style={{
                    backgroundColor: switchColor(colorScheme, 'brand_primary_color'),
                    width: 6,
                    height: 6,
                    borderRadius: 6,
                    position: 'absolute',
                    top: 1,
                    right: -1,
                  }}
                />
              )}
              <IconAtom
                name="filter-evolui"
                color={switchColor(colorScheme, 'body_primary_text')}
                size={20}
              />
            </ButtonAtom>
          </Row>
        </Box>
        <Spacer y={32} />
      </Box>
      <Row px={16} style={{ gap: 16 }} flexWrap="wrap">
        {cleanData.map((item, index) => {
          if (view === 'programs') {
            return (
              <Box key={index + 1} style={{ flex: 1, minWidth: '60%' }}>
                <ProgramItem data={item as ProgramPopulate} onCallBack={() => {}} />
              </Box>
            )
          }
          return (
            <Box key={index + 1} style={{ flex: 1, minWidth: '40%' }}>
              <TrainingIsolatedsItem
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
