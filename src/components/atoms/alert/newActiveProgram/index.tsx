import React from 'react'
import { View, TouchableOpacity, StyleSheet } from 'react-native'
import Modal from 'react-native-modal'
import { CustomAlertProps, gStyles } from '..'
import { Box, Text } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'


const NewActiveProgram = ({ isVisible, onClose, onConfirm }: CustomAlertProps) => {
  const { colorScheme } = useColorScheme()

  const handleConfirm = () => {
    onClose()
    setTimeout(()=>{onConfirm()},500)
  }

  const handleClose = () => {
    onClose()
  }

  return (
    <Modal isVisible={isVisible} onBackdropPress={handleClose}>
      <View style={styles.alertContainer}>
        <View style={styles.alertContent}>
          <View style={styles.textContainer}>
            <Text style={styles.alertTitle}>Tens a certeza que queres ativar este programa?</Text>
            <Text style={styles.alertMessage}>
Já tens um programa ativo. Tens a certeza qu queres alterar? Todo o progresso do programa atual será perdido.            </Text>
          </View>
          <Box style={styles.buttonContainer} px={20} mb={8} zIndex={1}>
            <TouchableOpacity style={gStyles.button} onPress={handleConfirm}>
              <Text style={[gStyles.buttonText, gStyles.buttonTextBold]}>Sim, tenho a certeza</Text>
            </TouchableOpacity>
            <TouchableOpacity style={gStyles.button} onPress={handleClose}>
              <Text style={[gStyles.buttonText]}>Cancelar</Text>
            </TouchableOpacity>
          </Box>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  alertContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingTop: 24,
    borderRadius: 12,
  },
  alertContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 24,
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    alignSelf: 'stretch',
    paddingBottom: 24,
    gap: 8,
  },
  alertTitle: {
    width: '100%',
    maxWidth: 260,
    textAlign: 'center',
    fontSize: 16,
    color: '#67645E',
    fontWeight: 600,
  },
  alertMessage: {
    width: '100%',
    maxWidth: 240,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 24,
    color: '#67645E',
  },
  buttonContainer: {
    display: 'flex',
    paddingHorizontal: 24,
    alignItems: 'center',
    alignSelf: 'stretch',
    width: '100%',
    flexDirection: 'column',
  },
  button: {
    width: '100%',
    display: 'flex',
    textAlign: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignSelf: 'stretch',
  },
})

export default NewActiveProgram
