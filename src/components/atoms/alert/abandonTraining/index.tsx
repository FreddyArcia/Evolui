import React, { useState } from 'react'
import { View, TouchableOpacity, Pressable } from 'react-native'
import Modal from 'react-native-modal'
import { CustomAlertProps, gStyles } from '..'
import { ButtonAtom } from '../../button'
import { Box, Icon, Text, switchColor } from '@Evolui/design-system'
import { dataList1 } from './lib'
import { RenderItem } from './lib/RenderItem'
import { useColorScheme } from '@Evolui/contexts'

export type DataList = { id: string; value?: number; actionName: string }

const CustomAlert = ({ isVisible, onClose, onConfirm }: CustomAlertProps) => {
  const { colorScheme } = useColorScheme()

  const [currentView, setCurrentView] = useState('main')
  const [selectedItem, setSelectedItem] = useState<DataList | null>(null)

  const handleSelectItem = (data?: DataList) => {
    setSelectedItem(data!)
  }

  const handleConfirm = () => {
    if (selectedItem !== null) {
      onConfirm(selectedItem)
      handleClose()
    } else {
      alert('Por favor selecciona una opción antes de continuar.')
    }
  }
  const handleClose = () => {
    setCurrentView('main')
    setSelectedItem(null)
    onClose()
  }

  return (
    <Modal isVisible={isVisible} onBackdropPress={handleClose}>
      {currentView === 'main' ? (
        <View style={gStyles.alertContainer}>
          <Text style={gStyles.alertTitle}>Não desistas!</Text>
          <Text style={gStyles.alertMessage}>Tens a certeza que queres abandonar o treino?</Text>
          <View style={gStyles.buttonContainer}>
            <TouchableOpacity style={gStyles.button} onPress={handleClose}>
              <Text style={[gStyles.buttonText, gStyles.buttonTextBold]}>Continuar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={gStyles.button} onPress={() => setCurrentView('form')}>
              <Text style={[gStyles.buttonText]}>Abandonar</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <Box style={[gStyles.alertContainer, { width: '100%', gap: 16 }]}>
          <Box style={{ flexDirection: 'row' }}>
            <Pressable style={{ flex: 1, width: 30 }} onPress={() => setCurrentView('main')}>
              <Box borderRadius={60} backgroundColor={switchColor(colorScheme, 'btn_secondary_bg')}>
                <Icon
                  name="arrow-left-s-line"
                  size={24}
                  color={switchColor(colorScheme, 'btn_secondary_text')}
                />
              </Box>
            </Pressable>
            <Text style={[gStyles.alertTitle, { flex: 7 }]}>
              Porque estás a abandonar este treino?
            </Text>
            <Box p={8} style={{ flex: 1, width: 30 }} />
          </Box>
          <Box style={{ width: '100%', overflow: 'hidden' }}>
            {dataList1.map((item, index) => (
              <RenderItem
                key={index + 1}
                item={item}
                selectedItem={selectedItem!}
                onCallBack={handleSelectItem}
              />
            ))}
          </Box>
          {selectedItem && (
            <Box style={gStyles.buttonContainer}>
              <ButtonAtom
                variant={!selectedItem ? 'disabled' : 'primary'}
                style={{ marginBottom: 16, marginTop: 20 }}
                onPress={handleConfirm}
              >
                Enviar
              </ButtonAtom>
            </Box>
          )}
        </Box>
      )}
    </Modal>
  )
}

export default CustomAlert
