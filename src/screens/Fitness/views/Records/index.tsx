import { LandingHeader } from '@Evolui/components'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Column, Icon, Row, Spacer, switchColor, Text } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { FilterBox } from '../../components/filters/filterBox'
import { useRecordsView } from '../../hooks/useRecordsView'
import { FlashList } from '@shopify/flash-list'
import { ExerciseData } from '@Evolui/api/strapi/exercises/type'
import { Pressable } from 'react-native'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { ButtonAtom } from '@Evolui/components/atoms'
import { handleCreateRecord } from '@Evolui/api/firestore/fitness/records/libs/handleCreateRecord'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import moment from 'moment'
import { updateGoalsRecords } from '@Evolui/api/firestore/fitness/records/libs/updateGoalsRecords'
import { getRecordsByExerciseUuid } from '@Evolui/api/firestore/fitness/records'

const ItemList = ({ item, index }: { item: ExerciseData; index: number }) => {
  const { goToFitnessViews } = useNavigateTo()
  return (
    <Pressable
      onPress={() =>
        goToFitnessViews({
          subView: 'records',
          nestedView: 'detail',
          params: { exercise_uuid: item.attributes.uuid },
        })
      }
      style={{ padding: 4, paddingHorizontal: 16, gap: 8 }}
    >
      {index !== 0 && (
        <Box style={{ width: '100%', borderBottomWidth: 1, borderColor: '#E3E2DF' }} />
      )}
      <Row justifyContent="space-between" alignItems="center" style={{ flexWrap: 'wrap', gap: 8 }}>
        <Column>
          <Text.Body>{item.attributes.Name}</Text.Body>
        </Column>
        <Column>
          <Icon name="arrow-right-s-line" size={24} />
        </Column>
      </Row>
    </Pressable>
  )
}

const ExercisesList = ({ data, title }: { data: ExerciseData[]; title: string }) => {
  const { colorScheme } = useColorScheme()
  return (
    <Box style={{ gap: 8 }}>
      <Text.H4Bold>{title}</Text.H4Bold>
      <Box
        style={{
          backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
          borderRadius: 12,
          paddingVertical: 8,
        }}
      >
        <FlashList
          data={data}
          estimatedItemSize={320}
          renderItem={({ item, index }) => <ItemList key={index + 1} item={item} index={index} />}
        />
      </Box>
    </Box>
  )
}

export const RecordsView = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { colorScheme } = useColorScheme()
  const { searchValue, setSearchValue, filterByBodyTop, filterByBodyBottom } = useRecordsView()

  const currentMoment = moment().toString().split(/[ :]+/)
  currentMoment.pop()

  const testData = {
    exercise_uuid: '3d1589a4-b00b-46ad-a266-762e7987a5ac',
    training_uuid: '30d13b49-e521-4712-99ef-caae5e67b859',
    history_uuid: `30d13b49-${currentMoment.join('-')}`,
    program_uuid: null,
    date: new Date(),
    sets: [
      { id: 1, hits: 12, weight: 20 },
      { id: 2, hits: 15, weight: 1 },
      { id: 3, hits: 2, weight: 2 },
    ],
  }

  const addNewRecord = () => {
    handleCreateRecord({ ...testData, user_uuid: appStore?.user?.user_uuid! })
  }
  const addNewGoals = () => {
    updateGoalsRecords({ ...testData, user_uuid: appStore?.user?.user_uuid! })
  }
  const handleGetRecords = async () => {
    const response = await getRecordsByExerciseUuid(
      appStore?.user?.user_uuid!,
      testData.exercise_uuid
    )

    console.log('[getRecords] [response]', response)
  }
  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader
        bkIcon={false}
        title={<Text.H3Bold textAlign="center">Recordes de cargas</Text.H3Bold>}
      />
      <Box style={{ gap: 8 }} p={16}>
        <ButtonAtom onPress={addNewRecord}>Add Record</ButtonAtom>
        <ButtonAtom onPress={addNewGoals}>Reload Goals</ButtonAtom>
        <ButtonAtom onPress={handleGetRecords}>getRecords</ButtonAtom>
      </Box>
      <FilterBox searchValue={searchValue} setSearchValue={setSearchValue} view={'records'} />
      <Box p={16} style={{ gap: 16 }}>
        {filterByBodyTop.length > 0 && (
          <ExercisesList data={filterByBodyTop} title="Membros superiores" />
        )}
        {filterByBodyBottom.length > 0 && (
          <ExercisesList data={filterByBodyBottom} title="Membros inferiores" />
        )}
      </Box>
      <Spacer y={16} />
    </StandardView>
  )
}
