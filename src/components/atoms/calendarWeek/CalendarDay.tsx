import React, { useEffect, useState, useRef } from "react";
import moment, { Moment } from "moment";
import { Text, View, Animated, Easing, LayoutAnimation, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from "react-native";
import styles from "./src/Calendar.style.js";

interface DateRange {
  start?: Moment;
  end?: Moment;
}

interface Dot {
  key?: string;
  color: string;
  selectedColor?: string;
  selectedDotColor?: string; // Deprecated
}

interface Line {
  key?: string;
  color: string;
  selectedColor?: string;
}

interface Marking {
  dots?: Dot[];
  lines?: Line[];
}

interface CustomDateStyle {
  startDate: Moment;
  endDate?: Moment;
  dateNameStyle?: StyleProp<TextStyle>;
  dateNumberStyle?: StyleProp<TextStyle>;
  dateContainerStyle?: StyleProp<ViewStyle>;
  highlightDateNameStyle?: StyleProp<TextStyle>;
  highlightDateNumberStyle?: StyleProp<TextStyle>;
}

interface DaySelectionAnimation {
  type: string;
  duration?: number;
  borderWidth?: number;
  borderHighlightColor?: string;
  highlightColor?: string;
  animType?: any;
  animUpdateType?: any;
  animProperty?: any;
  animSpringDamping?: number;
}

interface CalendarDayProps {
  date: Moment;
  selectedDate?: Moment;
  onDateSelected: (date: Moment) => void;
  dayComponent?: React.ComponentType<any>;
  datesWhitelist?: DateRange[] | ((date: Moment) => boolean);
  datesBlacklist?: DateRange[] | ((date: Moment) => boolean);
  markedDates?: Marking[] | ((date: Moment) => Marking);
  showDayName?: boolean;
  showDayNumber?: boolean;
  calendarColor?: string;
  width: number;
  height: number;
  dateNameStyle?: StyleProp<TextStyle>;
  dateNumberStyle?: StyleProp<TextStyle>;
  dayContainerStyle?: StyleProp<ViewStyle>;
  weekendDateNameStyle?: StyleProp<TextStyle>;
  weekendDateNumberStyle?: StyleProp<TextStyle>;
  highlightDateContainerStyle?: StyleProp<ViewStyle>;
  highlightDateNameStyle?: StyleProp<TextStyle>;
  highlightDateNumberStyle?: StyleProp<TextStyle>;
  highlightDateNumberContainerStyle?: StyleProp<ViewStyle>;
  disabledDateNameStyle?: StyleProp<TextStyle>;
  disabledDateNumberStyle?: StyleProp<TextStyle>;
  disabledDateOpacity?: number;
  styleWeekend?: boolean;
  customDatesStyles?: CustomDateStyle[] | ((date: Moment) => CustomDateStyle);
  markedDatesStyle?: StyleProp<ViewStyle>;
  allowDayTextScaling?: boolean;
  calendarAnimation?: { duration: number };
  registerAnimation: (animation: Animated.CompositeAnimation) => void;
  daySelectionAnimation?: DaySelectionAnimation;
  useNativeDriver?: boolean;
  scrollable?: boolean;
  upperCaseDays?: boolean;
}

const CalendarDay: React.FC<CalendarDayProps> = ({
  date,
  selectedDate,
  onDateSelected,
  dayComponent: DayComponent,
  datesWhitelist,
  datesBlacklist,
  markedDates,
  showDayName = true,
  showDayNumber = true,
  calendarColor,
  width,
  height,
  dateNameStyle,
  dateNumberStyle,
  dayContainerStyle,
  weekendDateNameStyle,
  weekendDateNumberStyle,
  highlightDateContainerStyle,
  highlightDateNameStyle,
  highlightDateNumberStyle,
  highlightDateNumberContainerStyle,
  disabledDateNameStyle,
  disabledDateNumberStyle,
  disabledDateOpacity = 0.3,
  styleWeekend = true,
  customDatesStyles,
  markedDatesStyle,
  allowDayTextScaling,
  calendarAnimation,
  registerAnimation,
  daySelectionAnimation = {
    type: "",
    duration: 300,
    borderWidth: 1,
    borderHighlightColor: "black",
    highlightColor: "yellow",
    animType: LayoutAnimation.Types.easeInEaseOut,
    animUpdateType: LayoutAnimation.Types.easeInEaseOut,
    animProperty: LayoutAnimation.Properties.opacity,
  },
  useNativeDriver = true,
  scrollable = false,
  upperCaseDays = true,
}) => {
  const [enabled, setEnabled] = useState(isDateAllowed(date, datesBlacklist, datesWhitelist));
  const [selected, setSelected] = useState(isDateSelected(date, selectedDate));
  const [customStyle, setCustomStyle] = useState(getCustomDateStyle(date, customDatesStyles));
  const [marking, setMarking] = useState(getDateMarking(date, markedDates));
  const [animatedValue] = useState(new Animated.Value(0));

  const containerStyle = {
    width: Math.round(width),
    height: Math.round(height),
    borderRadius: Math.round(width / 2),
  };

  const dateNameFontSize = Math.round(width / 5);
  const dateNumberFontSize = Math.round(width / 2.9);

  useEffect(() => {
    if (!scrollable) {
      registerAnimation(createAnimation());
    }
    LayoutAnimation.configureNext({
      duration: daySelectionAnimation.duration || 300,
      create: { type: daySelectionAnimation.animType, property: daySelectionAnimation.animProperty },
      update: { type: daySelectionAnimation.animUpdateType, springDamping: daySelectionAnimation.animSpringDamping },
      delete: { type: daySelectionAnimation.animType, property: daySelectionAnimation.animProperty },
    });
  }, [date, selectedDate]);

  function createAnimation() {
    return Animated.timing(animatedValue, {
      toValue: 1,
      duration: calendarAnimation?.duration || 300,
      easing: Easing.linear,
      useNativeDriver,
    });
  }

  function isDateSelected(date: Moment, selectedDate?: Moment) {
    return date.isSame(selectedDate, "day");
  }

  function isDateAllowed(
    date: Moment,
    datesBlacklist?: DateRange[] | ((date: Moment) => boolean),
    datesWhitelist?: DateRange[] | ((date: Moment) => boolean)
  ): boolean {
    // Implement similar logic for checking allowed dates (blacklist, whitelist)
    return true;
  }

  function getCustomDateStyle(
    date: Moment,
    customDatesStyles?: CustomDateStyle[] | ((date: Moment) => CustomDateStyle)
  ) {
    // Logic to handle custom date styles
    return {};
  }

  function getDateMarking(day: Moment, markedDates?: Marking[] | ((day: Moment) => Marking)) {
    // Logic to handle marking
    return {};
  }

  return (
    <Animated.View style={[styles.dateRootContainer, { opacity: animatedValue }]}>
      <TouchableOpacity onPress={() => onDateSelected(date)} disabled={!enabled}>
        <View style={[styles.dateContainer, containerStyle]}>
          {showDayName && (
            <Text style={[{ fontSize: dateNameFontSize }, dateNameStyle]}>{upperCaseDays ? date.format("ddd").toUpperCase() : date.format("ddd")}</Text>
          )}
          {showDayNumber && (
            <Text style={[{ fontSize: dateNumberFontSize }, dateNumberStyle]}>{date.date()}</Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default CalendarDay;
