import React, { ReactNode } from 'react';
import { RectButton } from 'react-native-gesture-handler';
import { useColorScheme } from '@Evolui/contexts';
import { Text } from '@Evolui/design-system';
import { styles } from './styles';
import { ButtonAtomProps } from './type';

export const ButtonAtom = ({
  style,
  children,
  variant,
  disabled,
  onPress,
  onLongPressCallBack,
}: ButtonAtomProps) => {
  const { colorScheme } = useColorScheme();

  const renderChildren = (child: ReactNode | string) => {
    if (typeof child === 'string') {
      return (
        <Text.BodyBold
          style={[
            styles(colorScheme)[variant ?? 'primary'],
            styles(colorScheme).text,
          ]}
        >
          {child}
        </Text.BodyBold>
      );
    }
    return child;
  };

  return (
    <RectButton
      style={[
        styles(colorScheme).btnGeneralStyle,
        styles(colorScheme)[variant ?? 'primary'],
        disabled ? styles(colorScheme).disabled : undefined,
        style,
      ]}
      onPress={onPress}
      onLongPress={onLongPressCallBack}
    >
      {renderChildren(children)}
    </RectButton>
  );
};
