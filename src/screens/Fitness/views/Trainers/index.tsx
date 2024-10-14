import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Row, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { FilterBox } from '../../components/filters/filterBox'
import { useTrainerListView } from '../../hooks/useTrainersListView'
import { TrainerItem } from '../../components/trainers/trainerItem'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { Dimensions } from 'react-native'

interface TrainersListViewProps {
  trainer_uuid: string
}
export const TrainersListView = ({ trainer_uuid }: TrainersListViewProps) => {
  const { colorScheme } = useColorScheme()
  const { searchValue, setSearchValue, cleanData } = useTrainerListView()
  const { width } = Dimensions.get('window')
  const baseGap = 16
  const basePaging = 16
  const baseSize = width / 2 - basePaging - baseGap / 2
  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader
        bkIcon={false}
        title={<Text.H3Bold textAlign="center">Treinadoras</Text.H3Bold>}
      />
      <FilterBox searchValue={searchValue} setSearchValue={setSearchValue} view={'trainer'} />
      <Row style={{ flexWrap: 'wrap', gap: baseGap }} px={basePaging}>
        {cleanData?.map((item, index) => {
          if (!item.attributes.IsActive) return
          return (
            <Box key={index + 1} style={{ minWidth: baseSize, maxWidth: baseSize, flex: 1 }}>
              <TrainerItem variant="big" data={item as TrainerPopulate} />
            </Box>
          )
        })}
      </Row>
    </StandardView>
  )
}
