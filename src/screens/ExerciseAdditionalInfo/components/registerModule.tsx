import { SwipeableCard } from '@Evolui/components/atoms/swipeableCard'
import { Box, Text } from '@Evolui/design-system'
import { useState } from 'react'
import { Dimensions, FlatList, SafeAreaView } from 'react-native'
import { SETS } from '../testData'
import { TableRowStructure } from './tableRowStructure'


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
  return (
    <Box
      style={{ height: (SETS.length + 1) * 50, maxHeight: height - 260, minHeight: 120, gap: 16 }}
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
          data={SETS}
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
                  <Text.Body>{item.size} kg</Text.Body>,
                  <Text.Body>{item.repit}</Text.Body>,
                ]}
              />
            </SwipeableCard>
          )}
        />
      </SafeAreaView>
    </Box>
  )
}

