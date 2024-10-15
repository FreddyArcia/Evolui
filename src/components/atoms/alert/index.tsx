import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import Modal from 'react-native-modal'

export interface CustomAlertProps {
  isVisible: boolean
  onClose: () => void
  onConfirm: (data?: any) => void
}

const CustomAlert = ({ isVisible, onClose, onConfirm }: CustomAlertProps) => {
  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <View style={gStyles.alertContainer}>
        <Text style={gStyles.alertTitle}>Não desistas!</Text>
        <Text style={gStyles.alertMessage}>Tens a certeza que queres abandonar o treino?</Text>
        <View style={gStyles.buttonContainer}>
          <TouchableOpacity style={gStyles.button} onPress={onClose}>
            <Text style={gStyles.buttonText}>Continuar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={gStyles.button} onPress={onConfirm}>
            <Text style={[gStyles.buttonText, gStyles.buttonTextBold]}>Abandonar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

export const gStyles = StyleSheet.create({
  alertContainer: {
    backgroundColor: 'white',
    padding: 24,
    paddingBottom: 8,
    borderRadius: 12,
    alignItems: 'center',
  },
  alertTitle: {
    width: '100%',
    textAlign: 'center',
    fontSize: 16,
    color: '#67645E',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  alertMessage: {
    width: '80%',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    color: '#67645E',
  },
  buttonContainer: {
    width: '100%',
    flexDirection: 'column',
  },
  button: {
    borderTopColor: '#E3E2DF',
    borderTopWidth: 1,
    width: '100%',
    textAlign: 'center',
    padding: 14,
  },
  buttonText: {
    color: '#67645E',
    fontWeight: 'regular',
    width: '100%',
    textAlign: 'center',
  },
  buttonTextBold: {
    fontWeight: 'bold',
  },
})

export default CustomAlert
