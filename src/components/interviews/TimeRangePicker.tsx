import React, { useState } from "react";
import "antd/dist/antd.css";

import { TimePicker } from "antd";
import moment, { Moment } from "moment";

interface TimeRangePickerProps {
  selectedTimes: [string, string];
  setSelectedTimes: (selectedEvent: [string, string]) => void;
}

const TimeRangePicker: React.FC<TimeRangePickerProps> = ({selectedTimes, setSelectedTimes}) => {

  const handleChange = (times: [Moment, Moment]) => {
    if (times == null) {
      setSelectedTimes(null);
      return
    }
    const timeString1 = moment(times[0]).format("HH");
    const timeString2 = moment(times[1]).format("HH");
    setSelectedTimes([timeString1, timeString2]);
    console.log(timeString1 + " - " + timeString2);
  }

  return (
    <div>
    <TimePicker.RangePicker
      format={"HH"}
      minuteStep={5}
      onCalendarChange={handleChange}
      defaultPickerValue={[moment(new Date(0, 0, 0, 10, 0, 0)), moment(new Date(0, 0, 0, 17, 0, 0))]}
      defaultValue={[moment(new Date(0, 0, 0, 10, 0, 0)), moment(new Date(0, 0, 0, 17, 0, 0))]}
    />
    </div>
  );
};

export default TimeRangePicker;