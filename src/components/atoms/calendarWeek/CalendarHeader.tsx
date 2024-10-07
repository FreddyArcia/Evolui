/**
 * Created by bogdanbegovic on 8/20/16.
 */

import React, { useMemo } from "react";
import { Moment } from "moment";
import { Text, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from "react-native";

import styles from "./CalendarStyle.js";

interface CalendarHeaderProps {
  calendarHeaderFormat: string;
  calendarHeaderContainerStyle?: StyleProp<ViewStyle>;
  calendarHeaderStyle?: StyleProp<TextStyle>;
  weekStartDate?: Moment;
  weekEndDate?: Moment;
  allowHeaderTextScaling?: boolean;
  fontSize?: number;
  headerText?: string | null;
  onHeaderSelected?: (dates: { weekStartDate: Moment | null; weekEndDate: Moment | null }) => void;
}

// Helper function to format the calendar header
const formatCalendarHeader = (
  calendarHeaderFormat: string,
  weekStartDate?: Moment,
  weekEndDate?: Moment
): string => {
  if (!weekStartDate || !weekEndDate) {
    return "";
  }

  const firstDay = weekStartDate.clone();
  const lastDay = weekEndDate.clone();
  let monthFormatting = "";

  // Parsing the month part of the user-defined formatting
  const moMatches = (calendarHeaderFormat.match(/Mo/g) || []).length;
  const mMatches = (calendarHeaderFormat.match(/M/g) || []).length;

  if (moMatches > 0) {
    monthFormatting = "Mo";
  } else if (mMatches > 0) {
    monthFormatting = "M".repeat(mMatches);
  }

  if (firstDay.month() === lastDay.month()) {
    return firstDay.format(calendarHeaderFormat);
  } else if (firstDay.year() !== lastDay.year()) {
    return `${firstDay.format(calendarHeaderFormat)} / ${lastDay.format(calendarHeaderFormat)}`;
  }

  return `${monthFormatting.length > 1 ? firstDay.format(monthFormatting) : ""} ${
    monthFormatting.length > 1 ? "/" : ""
  } ${lastDay.format(calendarHeaderFormat)}`;
};

// Custom comparison function for React.memo
const areEqual = (prevProps: CalendarHeaderProps, nextProps: CalendarHeaderProps) => {
  return JSON.stringify(prevProps) === JSON.stringify(nextProps);
};

const CalendarHeader: React.FC<CalendarHeaderProps> = React.memo(
  ({
    calendarHeaderFormat,
    calendarHeaderContainerStyle = {},
    calendarHeaderStyle = {},
    weekStartDate = undefined,
    weekEndDate = undefined,
    allowHeaderTextScaling = true,
    fontSize = 14,
    headerText = null,
    onHeaderSelected = undefined,
  }: CalendarHeaderProps) => {
    // Memoize the formatted header text to avoid unnecessary recalculations
    const formattedHeaderText = useMemo(() => {
      return headerText || formatCalendarHeader(calendarHeaderFormat, weekStartDate, weekEndDate);
    }, [headerText, calendarHeaderFormat, weekStartDate, weekEndDate]);

    // Clone the dates to prevent mutations
    const clonedWeekStartDate = weekStartDate ? weekStartDate.clone() : null;
    const clonedWeekEndDate = weekEndDate ? weekEndDate.clone() : null;

    // Handle header press
    const handleHeaderPress = () => {
      if (onHeaderSelected) {
        onHeaderSelected({ weekStartDate: clonedWeekStartDate, weekEndDate: clonedWeekEndDate });
      }
    };

    return (
      <TouchableOpacity
        onPress={onHeaderSelected ? handleHeaderPress : undefined}
        disabled={!onHeaderSelected}
        style={calendarHeaderContainerStyle}
        accessibilityRole="button"
        accessibilityLabel="Calendar Header"
      >
        <Text
          style={[
            styles.calendarHeader,
            { fontSize: fontSize },
            calendarHeaderStyle
          ]}
          allowFontScaling={allowHeaderTextScaling}
        >
          {formattedHeaderText}
        </Text>
      </TouchableOpacity>
    );
  },
  areEqual
);

export default CalendarHeader;
