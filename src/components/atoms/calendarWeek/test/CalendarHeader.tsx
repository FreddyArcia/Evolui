import React, { memo } from "react";
import { StyleProp, Text, TextStyle, TouchableOpacity, ViewStyle } from "react-native";
import styles from "./CalendarStyle.js";
import { Moment } from "moment";


interface CalendarHeaderProps {
    calendarHeaderFormat: string
    calendarHeaderContainerStyle?: StyleProp<ViewStyle>
    calendarHeaderStyle?: StyleProp<TextStyle>
    weekStartDate?: Moment,
    weekEndDate?: Moment,
    allowHeaderTextScaling?: boolean,
    fontSize?: number,
    headerText?: string,
    onHeaderSelected?: ((params: { weekStartDate?: Moment; weekEndDate?: Moment }) => void) | undefined
  };

const CalendarHeader = ({
  calendarHeaderFormat,
  calendarHeaderContainerStyle,
  calendarHeaderStyle,
  weekStartDate,
  weekEndDate,
  allowHeaderTextScaling,
  fontSize,
  headerText,
  onHeaderSelected,
}: CalendarHeaderProps) => {
  // Function that formats the calendar header
  // It also formats the month section if the week is in between months
  const formatCalendarHeader = (calendarHeaderFormat: string) => {
    if (!weekStartDate || !weekEndDate) {
      return "";
    }

    const firstDay = weekStartDate;
    const lastDay = weekEndDate;
    let monthFormatting = "";

    // Parsing the month part of the user defined formatting
    if ((calendarHeaderFormat.match(/Mo/g) || []).length > 0) {
      monthFormatting = "Mo";
    } else {
      if ((calendarHeaderFormat.match(/M/g) || []).length > 0) {
        for (
          let i = (calendarHeaderFormat.match(/M/g) || []).length;
          i > 0;
          i--
        ) {
          monthFormatting += "M";
        }
      }
    }

    if (firstDay.month() === lastDay.month()) {
      return firstDay.format(calendarHeaderFormat);
    } else if (firstDay.year() !== lastDay.year()) {
      return `${firstDay.format(calendarHeaderFormat)} / ${lastDay.format(
        calendarHeaderFormat
      )}`;
    }

    return `${
      monthFormatting.length > 1 ? firstDay.format(monthFormatting) : ""
    } ${monthFormatting.length > 1 ? "/" : ""} ${lastDay.format(
      calendarHeaderFormat
    )}`;
  };

  const _headerText = headerText || formatCalendarHeader(calendarHeaderFormat);
  const _weekStartDate = weekStartDate && weekStartDate.clone();
  const _weekEndDate = weekEndDate && weekEndDate.clone();

  return (
    <TouchableOpacity
      onPress={() => onHeaderSelected?.({ weekStartDate: _weekStartDate, weekEndDate: _weekEndDate })}
      disabled={!onHeaderSelected}
      style={calendarHeaderContainerStyle}
    >
      <Text
        style={[
          styles.calendarHeader,
          { fontSize: fontSize },
          calendarHeaderStyle,
        ]}
        allowFontScaling={allowHeaderTextScaling}
      >
        {_headerText}
      </Text>
    </TouchableOpacity>
  );
};

// Use memo to prevent unnecessary re-renders
export default memo(CalendarHeader);
