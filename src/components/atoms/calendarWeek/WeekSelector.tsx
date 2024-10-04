import React from "react";
import { Image, TouchableOpacity, StyleProp, ViewStyle, ImageStyle, ImageSourcePropType } from "react-native";
import moment, { Moment } from "moment";
import styles from "./CalendarStyle";

interface WeekSelectorProps {
  controlDate?: Moment;
  iconComponent?: React.ReactElement<{ style?: StyleProp<ImageStyle | ViewStyle> }> | React.ReactNode[];
  iconContainerStyle?: StyleProp<ViewStyle>;
  iconInstanceStyle?: StyleProp<ImageStyle>;
  iconStyle?: StyleProp<ImageStyle>;
  imageSource?: string | ImageSourcePropType;  // Ensure imageSource matches ImageSourcePropType
  size?: number;
  onPress?: () => void;
  weekStartDate?: Moment;
  weekEndDate?: Moment;
}

const WeekSelector: React.FC<WeekSelectorProps> = ({
  controlDate,
  iconComponent,
  iconContainerStyle,
  iconInstanceStyle,
  iconStyle,
  imageSource,
  onPress,
  weekStartDate,
  weekEndDate,
  size,
}) => {
  // Utility function to check if the date control is enabled based on start/end dates
  const isEnabled = (controlDate?: Moment, weekStartDate?: Moment, weekEndDate?: Moment): boolean => {
    if (controlDate && weekStartDate && weekEndDate) {
      return !moment(controlDate).isBetween(weekStartDate, weekEndDate, "day", "[]");
    }
    return true;
  };

  const enabled = isEnabled(controlDate, weekStartDate, weekEndDate);
  const opacityStyle = { opacity: enabled ? 1 : 0.5 };

  let component;

  // Safely handle `iconComponent` and check if it's a valid React element before cloning
  if (React.isValidElement(iconComponent)) {
    // Cast iconComponent to React.ReactElement with the expected `style` prop
    component = React.cloneElement(iconComponent as React.ReactElement<{ style?: StyleProp<ImageStyle | ViewStyle> }>, {
      style: [iconComponent.props?.style, opacityStyle], // Apply opacity based on the enabled state
    });
  } else if (Array.isArray(iconComponent)) {
    // Handle if iconComponent is an array of nodes
    component = iconComponent;
  } else {
    // Handle image source rendering if no custom component is provided
    const imageSize = { width: size, height: size };

    // Correctly format the imageSource prop to ensure it is valid for the Image component
    const formattedImageSource: ImageSourcePropType | undefined =
      typeof imageSource === "string" ? { uri: imageSource } : imageSource;

    component = (
      <Image
        style={[styles.icon, imageSize, iconStyle, iconInstanceStyle, opacityStyle]}
        source={formattedImageSource}  // Ensure source is correctly typed
      />
    );
  }

  return (
    <TouchableOpacity
      style={[styles.iconContainer, iconContainerStyle]}
      onPress={onPress}
      disabled={!enabled}
    >
      {component}
    </TouchableOpacity>
  );
};

export default WeekSelector;
