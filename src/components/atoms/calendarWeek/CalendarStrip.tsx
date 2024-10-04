import React, { useState, useEffect, useRef, useCallback } from "react";
import moment, { Moment } from "moment";
import { View, LayoutChangeEvent, StyleProp, ViewStyle, Animated, ImageStyle } from "react-native";
import CalendarHeader from "./CalendarHeader";
import CalendarDay from "./CalendarDay";
import WeekSelector from "./WeekSelector";
import styles from "./CalendarStyle.js";

interface DateRange {
  start?: Moment;
  end?: Moment;
}

interface CalendarStripProps {
  style?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
  calendarColor?: string;
  numDaysInWeek?: number;
  scrollable?: boolean;
  scrollerPaging?: boolean;
  externalScrollView?: any;
  startingDate?: Moment;
  selectedDate?: Moment;
  onDateSelected?: (date: Moment) => void;
  onWeekChanged?: (weekStart: Moment, weekEnd: Moment) => void;
  onWeekScrollStart?: () => void;
  onWeekScrollEnd?: () => void;
  onHeaderSelected?: () => void;
  updateWeek?: boolean;
  useIsoWeekday?: boolean;
  minDate?: Moment;
  maxDate?: Moment;
  datesWhitelist?: DateRange[] | ((date: Moment) => boolean);
  datesBlacklist?: DateRange[] | ((date: Moment) => boolean);
  headerText?: string;
  markedDates?: any[] | ((date: Moment) => any);
  scrollToOnSetSelectedDate?: boolean;
  showMonth?: boolean;
  showDayName?: boolean;
  showDayNumber?: boolean;
  showDate?: boolean;
  dayComponent?: React.ComponentType<any>;
  leftSelector?: React.ComponentType<any>;
  rightSelector?: React.ComponentType<any>;
  iconLeft?: any; // This can remain as any, or change to ImageSourcePropType
  iconRight?: any; // This can remain as any, or change to ImageSourcePropType
  iconStyle?: StyleProp<ViewStyle>;
  iconLeftStyle?: StyleProp<ImageStyle>; // This should be ImageStyle
  iconRightStyle?: StyleProp<ImageStyle>; // This should be ImageStyle
  iconContainer?: StyleProp<ViewStyle>;
  maxDayComponentSize?: number;
  minDayComponentSize?: number;
  dayComponentHeight?: number;
  responsiveSizingOffset?: number;
  calendarHeaderContainerStyle?: StyleProp<ViewStyle>;
  calendarHeaderStyle?: StyleProp<ViewStyle>;
  calendarHeaderFormat?: string;
  calendarHeaderPosition?: "above" | "below";
  calendarAnimation?: any;
  daySelectionAnimation?: any;
  customDatesStyles?: any;
  dateNameStyle?: StyleProp<ViewStyle>;
  dateNumberStyle?: StyleProp<ViewStyle>;
  dayContainerStyle?: StyleProp<ViewStyle>;
  weekendDateNameStyle?: StyleProp<ViewStyle>;
  weekendDateNumberStyle?: StyleProp<ViewStyle>;
  highlightDateNameStyle?: StyleProp<ViewStyle>;
  highlightDateNumberStyle?: StyleProp<ViewStyle>;
  highlightDateNumberContainerStyle?: StyleProp<ViewStyle>;
  highlightDateContainerStyle?: StyleProp<ViewStyle>;
  disabledDateNameStyle?: StyleProp<ViewStyle>;
  disabledDateNumberStyle?: StyleProp<ViewStyle>;
  markedDatesStyle?: StyleProp<ViewStyle>;
  disabledDateOpacity?: number;
  styleWeekend?: boolean;
  locale?: any;
  shouldAllowFontScaling?: boolean;
  useNativeDriver?: boolean;
  upperCaseDays?: boolean;
  registerAnimation?: (animation: Animated.CompositeAnimation) => void; // Optional prop
}

const CalendarStrip: React.FC<CalendarStripProps> = ({
  numDaysInWeek = 7,
  scrollable = false,
  startingDate,
  selectedDate,
  onDateSelected,
  onWeekChanged,
  useIsoWeekday = true,
  maxDate,
  minDate,
  showDate = true,
  calendarColor,
  showMonth = true,
  dayComponentHeight,
  responsiveSizingOffset = 0,
  maxDayComponentSize = 80,
  minDayComponentSize = 10,
  customDatesStyles,
  markedDates,
  shouldAllowFontScaling = true,
  scrollToOnSetSelectedDate = true,
  upperCaseDays = true,
  innerStyle = { flex: 1 },
  iconLeft,
  iconRight,
  iconLeftStyle,
  iconRightStyle,
  iconStyle,
  calendarHeaderFormat = "MMMM YYYY",
  calendarHeaderPosition = "above",
  registerAnimation = () => {}, // Default to a no-op function
}) => {
  const [currentStartingDate, setCurrentStartingDate] = useState(getInitialStartingDate());
  const [currentSelectedDate, setCurrentSelectedDate] = useState(moment(selectedDate));
  const [days, setDays] = useState<React.JSX.Element[]>([]);
  const [layout, setLayout] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDays(createDays(currentStartingDate, currentSelectedDate));
  }, [currentStartingDate, currentSelectedDate, numDaysInWeek]);

  function getInitialStartingDate() {
    const date = startingDate || selectedDate || moment();
    return useIsoWeekday ? moment(date).startOf("isoWeek") : moment(date);
  }

  const onDateSelectedHandler = useCallback(
    (date: Moment) => {
      setCurrentSelectedDate(date);
      if (onDateSelected) {
        onDateSelected(date.clone());
      }
    },
    [onDateSelected]
  );

  const getNextWeek = () => {
    const nextWeekStartDate = currentStartingDate.clone().add(1, "week");
    setCurrentStartingDate(nextWeekStartDate);
  };

  const getPreviousWeek = () => {
    const previousWeekStartDate = currentStartingDate.clone().subtract(1, "week");
    setCurrentStartingDate(previousWeekStartDate);
  };

  const createDays = (start: Moment, selected: Moment) => {
    const days: React.JSX.Element[] = []; // Explicitly type the days array
    const dayWidth = layout.width / numDaysInWeek; // Calculate the width for each day
    const dayHeight = dayComponentHeight || 60; // Set a default height if not provided

    for (let i = 0; i < numDaysInWeek; i++) {
      const day = moment(start).add(i, "days");
      days.push(
        <CalendarDay
          key={day.format("YYYY-MM-DD")}
          date={day}
          selectedDate={selected}
          onDateSelected={onDateSelectedHandler}
          showDayName
          showDayNumber
          width={dayWidth}  // Pass width
          height={dayHeight} // Pass height
          customDatesStyles={customDatesStyles}
          markedDates={markedDates}
          registerAnimation={registerAnimation} // Pass the registerAnimation prop
        />
      );
    }
    return days;
  };

  const onLayoutHandler = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (layout.width !== width || layout.height !== height) {
      setLayout({ width, height });
    }
  };

  const renderHeader = () => {
    if (!showMonth) return null;
    return (
      <CalendarHeader
        calendarHeaderFormat={calendarHeaderFormat}
        weekStartDate={currentStartingDate}
        allowHeaderTextScaling={shouldAllowFontScaling}
      />
    );
  };

  const renderWeekView = () => {
    return (
      <View style={styles.datesStrip}>
        <WeekSelector onPress={getPreviousWeek} imageSource={iconLeft} iconStyle={iconLeftStyle} />
        <View style={styles.calendarDates} onLayout={onLayoutHandler}>
          {days}
        </View>
        <WeekSelector onPress={getNextWeek} imageSource={iconRight} iconStyle={iconRightStyle} />
      </View>
    );
  };

  return (
    <View style={[styles.calendarContainer, { backgroundColor: calendarColor }, innerStyle]}>
      {calendarHeaderPosition === "above" && renderHeader()}
      {renderWeekView()}
      {calendarHeaderPosition === "below" && renderHeader()}
    </View>
  );
};

export default CalendarStrip;
