import React from 'react';
import { useColorScheme } from '@Evolui/contexts';
import { Box, Icon, Pressable, Text, switchColor } from '@Evolui/design-system';

interface CustomHeaderProps {
  date: any;
  onPressArrowLeft: () => void;
  onPressArrowRight: () => void;
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({ date, onPressArrowLeft, onPressArrowRight }) => {
  const { colorScheme } = useColorScheme();
  const month = date.toString('MMMM');
  const year = date.toString('yyyy');

  return (
    <Box width={'100%'} flexDirection="row" justifyContent="flex-end">
      <Box flex={1} flexDirection="row" justifyContent="flex-start">
        <Text>{`${month} ${year}`}</Text>
      </Box>
      <Box flex={1} width={100} flexDirection="row" justifyContent="flex-end">
        <Pressable onPress={onPressArrowLeft}>
          <Icon
            name={'arrow-left-s-line'}
            size={25}
            color={switchColor(colorScheme, 'btn_primary_bg')}
          />
        </Pressable>
        <Pressable onPress={onPressArrowRight}>
          <Icon
            name={'arrow-right-s-line'}
            size={25}
            color={switchColor(colorScheme, 'btn_primary_bg')}
          />
        </Pressable>
      </Box>
    </Box>
  );
};
