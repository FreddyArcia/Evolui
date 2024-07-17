import { SwipeableCard } from '@Evolui/components/atoms/swipeableCard'
import { Box, Input, Text } from '@Evolui/design-system'
import { useEffect, useState } from 'react'
import { Dimensions, FlatList, SafeAreaView } from 'react-native'
import { SETS } from '../testData'
import { TableRowStructure } from './tableRowStructure'
import { useExerciseHistory } from '../hooks/useExerciseHistory'

export const RegisterModule = () => {
  const { height } = Dimensions.get('window')
  const [openCard, setOpenCard] = useState<string | null>(null)
  const handleOpenCard = (id: string) => {
    setOpenCard(id)
  }
  const handleCloseCard = (id: string) => {
    setOpenCard(null)
  }
  const handleRightAction = (id: string) => {
    alert('Delete this item?')
  }
  const { setsData } = useExerciseHistory()

  useEffect(()=>{
    console.log(setsData)
  },[setsData])
  return (
    <Box
      style={{ height: (setsData.length + 1) * 60, maxHeight: height - 260, minHeight: 120, gap: 16 }}
    >
      <TableRowStructure
        columnsData={[
          <Text.Body>Set</Text.Body>,
          <Text.Body>Carga</Text.Body>,
          <Text.Body>Repetições</Text.Body>,
        ]}
      />
      <SafeAreaView style={{ flex: 1 }}>
        <FlatList
          data={setsData}
          onResponderMove={() => {
            handleCloseCard(openCard!)
          }}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <SwipeableCard
              key={index}
              onRightAction={() => handleRightAction(item.id)}
              onClose={() => handleOpenCard(item.id)}
              isOpenSignal={openCard === item.id}
            >
              <TableRowStructure
                columnsData={[
                  <Text.Body>{index + 1}</Text.Body>,
                  <Box
                    style={{ display: 'flex', alignItems: 'center', flexDirection: 'row', gap: 8 }}
                  >
                    <Input
                      type="text"
                      fontSize="sm"
                      textAlign="center"
                      placeholder="00"
                      defaultValue={item.size ? String(item.size) : undefined}
                      style={{ maxWidth: 40, height: 30, flex: 1 }}
                    />
                    <Text.Body>kg</Text.Body>
                  </Box>,
                  <Input
                    type="text"
                    fontSize="sm"
                    textAlign="center"
                    placeholder="00"
                    defaultValue={item.repit ? String(item.repit) : undefined}
                    style={{ maxWidth: 40, height: 30, flex: 1 }}
                  />,
                ]}
              />
            </SwipeableCard>
          )}
        />
      </SafeAreaView>
    </Box>
  )
}
