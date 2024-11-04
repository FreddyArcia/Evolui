import { useChangePassword } from '@Evolui/hooks/forms/useChangePassword';
import React, { useState } from 'react';
import { Button, TextInput, View } from 'react-native';

export const ChangePasswordScreen = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { submit, control, errors, setFocus } = useChangePassword();

  return (
    <View>
      <TextInput
        placeholder="New Password"
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
      />
      <TextInput
        placeholder="Confirm New Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />
      <Button
        title="Change Password"
        onPress={() => submit()}

      />
    </View>
  );
};
