import React, { useState } from 'react'
import { View, TouchableOpacity, Pressable, StyleSheet } from 'react-native'
import Modal from 'react-native-modal'
import { CustomAlertProps, gStyles } from '..'
import { ButtonAtom } from '../../button'
import { Box, Icon, Text, switchColor } from '@Evolui/design-system'
import { dataList1 } from './lib'
import { RenderItem } from './lib/RenderItem'
import { useColorScheme } from '@Evolui/contexts'

export type DataList = { id: string; value?: number; actionName: string }

const SuccessAddedProgramAlert = ({ isVisible, onClose, onConfirm }: CustomAlertProps) => {
  const { colorScheme } = useColorScheme()

  const handleConfirm = () => {
    handleClose()
  }

  const handleClose = () => {
    onClose()
  }

  return (
    <Modal isVisible={isVisible} onBackdropPress={handleClose}>
      <View style={styles.alertContainer}>
        <View style={styles.alertContent}>
          <Icon
            name={'checkbox-circle-fill'}
            size={46}
            color={switchColor(colorScheme, 'brand_primary_color')}
          />
          <View style={styles.textContainer}>
            <Text style={styles.alertTitle}>Programa agendado</Text>
            <Text style={styles.alertMessage}>
              O programa será adicionado aos teus programas ativos
            </Text>
          </View>
          <Box style={styles.buttonContainer} px={20} mb={8} zIndex={1}>
            <ButtonAtom variant={'primary'} style={styles.button} onPress={onClose}>
              Entendi
            </ButtonAtom>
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
    paddingVertical: 32,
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
    textAlign: 'center',
    fontSize: 22,
    color: '#67645E',
    fontWeight: 'bold',
  },
  alertMessage: {
    width: '100%',
    maxWidth: 250,
    textAlign: 'center',
    fontSize: 16,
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
    paddingVertical: 8,
    paddingHorizontal: 32,
    alignSelf: 'stretch',
  },
})

export default SuccessAddedProgramAlert
