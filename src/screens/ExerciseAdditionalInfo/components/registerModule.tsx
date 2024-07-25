import { SwipeableCard } from '@Evolui/components/atoms/swipeableCard'
import { Absolute, Box, Text } from '@Evolui/design-system'
import { useEffect, useState } from 'react'
import { Alert, Dimensions, SafeAreaView, View } from 'react-native'
import { TableRowStructure } from './tableRowStructure'
import { useExerciseHistory } from '../hooks/useExerciseHistory'
import { RecordData, SetsData } from '@Evolui/api/firestore/records/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import uuid from 'react-native-uuid'
import { FlatListItem } from './flatListItem'
import { Cta } from './Cta'
import { FlashList } from '@shopify/flash-list'
import { Swipeable } from 'react-native-gesture-handler'
import { RenderRightActions } from '@Evolui/components/atoms/swipeableCard/components/renderRightActions'
import { useDerivedValue, useSharedValue } from 'react-native-reanimated'

export const RegisterModule = () => {
  const { height } = Dimensions.get('window')
  const [openCard, setOpenCard] = useState<string | null>(null)
  const { fetchCurrentSets, handleUpdateRecord, itemActivated } = useExerciseHistory()
  const [setsData, setSetsData] = useState<RecordData | null>(null)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const handleOpenCard = (id: string) => {
    setOpenCard(id)
  }

  const handleCloseCard = () => {
    setOpenCard(null)
  }

  const handleDeleteSet = (id: string) => {
    if (!setsData || !appStore?.user?.user_uuid) return
    const newSetsData = setsData.sets.filter((i) => i.id !== id)
    handleUpdateRecord(appStore?.user?.user_uuid!, setsData?.id!, newSetsData).then((response) => {
      if (response) {
        setSetsData(response)
      }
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
    if (!setsData || !appStore?.user?.user_uuid) return
    const newSet: SetsData = {
      id: String(uuid.v4()),
      size: 0,
      repit: itemActivated.exercise?.alternative.find((i) => i.is_selected)?.repeats_by_sets ?? 0,
    }
    const updatedSets = [...setsData.sets, newSet]
    setSetsData({ ...setsData, sets: updatedSets })
    handleUpdateRecord(appStore?.user?.user_uuid!, setsData?.id!, updatedSets)
  }

  const handleUpdateItem = (data: SetsData) => {
    if (!data || !setsData || !appStore?.user?.user_uuid) return
    const index = setsData.sets.findIndex((set) => set.id === data.id)
    if (index === -1) return

    const updatedSets = setsData.sets.map((set, i) => (i === index ? data : set))
    setSetsData({ ...setsData, sets: updatedSets })
    handleUpdateRecord(appStore?.user?.user_uuid!, setsData?.id!, updatedSets)
  }

  useEffect(() => {
    const loadHistory = async () => {
      const response = await fetchCurrentSets()
      setSetsData(response)
    }
    if (!setsData) {
      loadHistory()
    }
  }, [setsData])

  const SIZE = 80
  const offset = useSharedValue<number>(0)
  const actionWidth = useDerivedValue(() => SIZE, [offset])
  const damping = 1000
  const stiffness = 2000

  if (!setsData) {
    return
  }

  return (
    <View style={{ flex: 1 }}>
      <Box
        style={{
          height: (setsData.sets.length + 1) * 60,
          flex: 1,
          maxHeight: height - 310,
          gap: 16,
        }}
      >
        <TableRowStructure
          columnsData={[
            <Text.Body>Set</Text.Body>,
            <Text.Body>Carga</Text.Body>,
            <Text.Body>Repetições</Text.Body>,
          ]}
        />
        <SafeAreaView style={{ flex: 1 }}>
          <FlashList
            data={setsData.sets}
            estimatedItemSize={60}
            onResponderMove={handleCloseCard}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <Swipeable
                renderRightActions={() => (
                  <RenderRightActions
                    actionWidth={actionWidth}
                    onRightAction={() => handleDeleteItem(item.id)}
                  />
                )}
              >
                <Box style={{ paddingVertical: 4, backgroundColor: '#FFFFFF' }}>
                  <FlatListItem
                    item={item}
                    index={index}
                    onCallBack={(value) => {
                      console.log(value)
                      if (value) {
                        handleUpdateItem(value)
                      }
                    }}
                  />
                </Box>
              </Swipeable>
            )}
          />
          {/* <FlashList
            data={setsData.sets}
            estimatedItemSize={60}
            onResponderMove={handleCloseCard}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <SwipeableCard
                key={index}
                onRightAction={() => handleDeleteItem(item.id)}
                onClose={() => handleOpenCard(item.id)}
                isOpenSignal={openCard === item.id}
              >
              <FlatListItem
                item={item}
                index={index}
                onCallBack={(value) => {
                  console.log(value)
                  if (value) {
                    handleUpdateItem(value)
                  }
                }}
              />
              </SwipeableCard>
            )}
          /> */}
        </SafeAreaView>
      </Box>
      <Absolute top={height / 1.75} width={'100%'}>
        <Cta handleAddItem={handleAddItem} />
      </Absolute>
    </View>
  )
}
