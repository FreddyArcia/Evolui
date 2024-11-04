import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import Input from '@Evolui/components/molecules/Field/Inputs'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Row, Spacer, switchColor } from '@Evolui/design-system'
import { FitnessView, useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { Dispatch, SetStateAction } from 'react'

export const FilterBox = ({
  searchValue,
  setSearchValue,
  view,
  filtersAdded,
}: {
  searchValue: string
  setSearchValue: Dispatch<SetStateAction<string>>
  view?: FitnessView | 'records'
  filtersAdded?: boolean
}) => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()
  return (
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
              autoFocus={view === 'programs' || view === 'training-isolateds'}
              onChange={setSearchValue}
              value={searchValue}
              placeholder={`Pesquisar ${view === 'programs' ? 'programas' : view === 'training-isolateds' ? 'treinos' : 'treinadora'}`}
            />
          </Column>
          {(view === 'programs' || view === 'training-isolateds') && (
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
          )}
        </Row>
      </Box>
      <Spacer y={32} />
    </Box>
  )
}
