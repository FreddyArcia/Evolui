import { Box, Text, switchColor } from '@Evolui/design-system'
import { useEffect, useMemo, useState } from 'react'
import { Alert, Dimensions, SafeAreaView, View } from 'react-native'
import { TableRowStructure } from './tableRowStructure'
import { useExerciseHistory } from '../hooks/useExerciseHistory'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { FlatListItem } from './flatListItem'
import { Cta } from './Cta'
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable'
import { RenderRightActions } from '@Evolui/components/atoms/swipeableCard/components/renderRightActions'
import { useDerivedValue, useSharedValue } from 'react-native-reanimated'
import { StagesDataStorePlayer, useColorScheme } from '@Evolui/contexts'
import { GetHistoriesData, HistoriesSets } from '@Evolui/api/firestore/fitness/records/type'

export const RegisterModule = ({
  currentRecord,
  stagesData,
}: {
  currentRecord: GetHistoriesData
  stagesData: StagesDataStorePlayer
}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const [openCard, setOpenCard] = useState<string | null>(null)
  const { handleUpdateRecord, itemActivated } = useExerciseHistory(stagesData)
  const [setsData, setSetsData] = useState<GetHistoriesData>(currentRecord)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const exerciseData = useMemo(
    () =>
      itemActivated?.altExercise.find((i) => i.is_selected)?.Main_exercise.data?.attributes ??
      itemActivated?.exercise?.Main_exercise.data?.attributes,
    [itemActivated]
  )

  useEffect(() => {
    if (currentRecord) {
      setSetsData(currentRecord)
    }
  }, [currentRecord])

  useEffect(() => {
    console.log('[setsData]', setsData)
  }, [setsData])
  const handleOpenCard = (id: string) => {
    setOpenCard(id)
  }

  const handleCloseCard = () => {
    setOpenCard(null)
  }

  const handleDeleteSet = (id: string) => {
    console.log(id)
    if (!setsData || !appStore?.user?.user_uuid || !exerciseData) return

    const newSetsData = setsData.sets.filter((i) => String(i.id) !== id)
    setSetsData({ ...setsData, sets: newSetsData })
    handleUpdateRecord({
      user_uuid: appStore?.user?.user_uuid!,
      history_uuid: setsData.history_uuid,
      updatedSets: { ...setsData, sets: newSetsData },
      exercise_uuid: exerciseData.uuid,
      training_uuid: stagesData.generalData?.training_uuid!,
    })
  }

  const handleDeleteItem = (id: string) => {
    Alert.alert(
      'Delete this item?',
      'Are you sure you want to delete this set?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => handleDeleteSet(id) },
      ],
      { cancelable: true }
    )
  }

  const handleAddItem = () => {
    if (!setsData || !appStore?.user?.user_uuid || !exerciseData) return

    const newSet: HistoriesSets = {
      id: setsData.sets.length + 1,
      weight: 0,
      hits: itemActivated?.exercise?.repeats_by_sets ?? 0,
    }
    const updatedSets = [...setsData.sets, newSet]
    setSetsData({ ...setsData, sets: updatedSets })
    handleUpdateRecord({
      user_uuid: appStore?.user?.user_uuid!,
      history_uuid: setsData.history_uuid,
      updatedSets: { ...setsData, sets: updatedSets },
      exercise_uuid: exerciseData.uuid,
      training_uuid: stagesData.generalData?.training_uuid!,
    })
  }

  const handleUpdateItem = (data: HistoriesSets) => {
    if (!data || !setsData || !appStore?.user?.user_uuid || !exerciseData) return
    const index = setsData.sets.findIndex((set) => set.id === data.id)
    if (index === -1) return

    const updatedSets = setsData.sets.map((set, i) => (i === index ? data : set))
    setSetsData({ ...setsData, sets: updatedSets })
    handleUpdateRecord({
      user_uuid: appStore?.user?.user_uuid!,
      history_uuid: setsData.history_uuid,
      updatedSets: { ...setsData, sets: updatedSets },
      exercise_uuid: exerciseData.uuid,
      training_uuid: stagesData.generalData?.training_uuid!,
    })
  }

  const SIZE = 80
  const offset = useSharedValue<number>(0)
  const actionWidth = useDerivedValue(() => SIZE, [offset])
  const damping = 1000
  const stiffness = 2000

  if (!setsData || !Array.isArray(setsData.sets)) {
    return <Text>No data available</Text>
  }

  return (
    <View style={{ paddingHorizontal: 16 }}>
      <Box
        maxHeight={height / 1.56}
        height={(setsData.sets.length + 1) * 70 + 70}
        style={{
          gap: 24,
          backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
          paddingVertical: 16,
          borderRadius: 12,
        }}
      >
        <TableRowStructure
          columnsData={[
            { flex: 3, node: <Text.Body>Set</Text.Body> },
            { flex: 4, node: <Text.Body>Carga</Text.Body> },
            { flex: 4, node: <Text.Body>Repetições</Text.Body> },
          ]}
        />
        <SafeAreaView style={{ flex: 1 }}>
          <Box maxHeight={height / 1.8} height={(setsData.sets.length + 1) * 70} minHeight={65}>
            {setsData.sets.map((item, index) => {
              return (
                <Swipeable
                  key={index + 1}
                  renderRightActions={() => (
                    <RenderRightActions
                      actionWidth={actionWidth}
                      onRightAction={() => handleDeleteItem(String(item.id))}
                    />
                  )}
                >
                  <Box
                    style={{
                      paddingVertical: 4,
                      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
                    }}
                  >
                    <FlatListItem
                      item={item}
                      index={index}
                      onCallBack={(value) => {
                        console.log('[FlatListItem]', value)
                        if (value) {
                          handleUpdateItem(value)
                        }
                      }}
                    />
                  </Box>
                </Swipeable>
              )
            })}
            <Cta handleAddItem={handleAddItem} />
          </Box>
        </SafeAreaView>
      </Box>
    </View>
  )
}
