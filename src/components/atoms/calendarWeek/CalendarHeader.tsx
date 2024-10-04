import React, { useMemo } from "react";
import { Text, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from "react-native";
import moment, { Moment } from "moment";
import styles from "./CalendarStyle";

interface CalendarHeaderProps {
  calendarHeaderFormat: string;
  calendarHeaderContainerStyle?: StyleProp<ViewStyle>;
  calendarHeaderStyle?: StyleProp<TextStyle>;
  weekStartDate?: Moment;
  weekEndDate?: Moment;
  allowHeaderTextScaling?: boolean;
  fontSize?: number;
  headerText?: string;
  onHeaderSelected?: (dates: { weekStartDate: Moment; weekEndDate: Moment }) => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  calendarHeaderFormat,
  calendarHeaderContainerStyle,
  calendarHeaderStyle,
  weekStartDate,
  weekEndDate,
  allowHeaderTextScaling = true,
  fontSize,
  headerText,
  onHeaderSelected,
}) => {

  const formatCalendarHeader = (format: string): string => {
    if (!weekStartDate || !weekEndDate) return "";

    const firstDay = weekStartDate;
    const lastDay = weekEndDate;

    let monthFormatting = "";
    if ((format.match(/Mo/g) || []).length > 0) {
      monthFormatting = "Mo";
    } else if ((format.match(/M/g) || []).length > 0) {
      monthFormatting = "M".repeat((format.match(/M/g) || []).length);
    }

    if (firstDay.month() === lastDay.month()) {
      return firstDay.format(format);
    } else if (firstDay.year() !== lastDay.year()) {
      return `${firstDay.format(format)} / ${lastDay.format(format)}`;
    }

    return `${monthFormatting.length > 1 ? firstDay.format(monthFormatting) : ""} 
            ${monthFormatting.length > 1 ? "/" : ""} 
            ${lastDay.format(format)}`;
  };

  const _headerText = useMemo(() => {
    return headerText || formatCalendarHeader(calendarHeaderFormat);
  }, [headerText, weekStartDate, weekEndDate, calendarHeaderFormat]);

  const handleHeaderPress = () => {
    if (onHeaderSelected && weekStartDate && weekEndDate) {
      onHeaderSelected({
        weekStartDate: weekStartDate.clone(),
        weekEndDate: weekEndDate.clone(),
      });
    }
  };

  return (
    <TouchableOpacity
      onPress={handleHeaderPress}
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

export default CalendarHeader;
