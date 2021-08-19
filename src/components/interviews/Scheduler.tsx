import { Event } from "@material-ui/icons";
import classNames from "classnames";
import React, {useState} from "react";
import { Calendar, Views, DateLocalizer, SlotInfo } from "react-big-calendar";
import { makeStyles } from "@material-ui/core/styles";

interface SchedulerProps {
  localizer: DateLocalizer;
  events: Event[];
  setEvents: (selectedEvent: Event[]) => any;
  startHour: number;
  endHour: number;
}

export type Event = {
  start: string | Date,
  end: string | Date,
}

const Scheduler: React.FC<SchedulerProps> = ({localizer, events, setEvents, startHour, endHour}) => {

  const classes = useStyles();

  return (
    <>
      <Calendar
        className={classes.scheduleCalendar}
        min={new Date(0, 0, 0, startHour, 0, 0)}
        max={new Date(0, 0, 0, endHour, 0, 0)}
        selectable
        localizer={localizer}
        events={events}
        views={['work_week','week']}
        defaultView={Views.WEEK}
        step={30}
        timeslots={2}
        defaultDate={new Date()}
        onSelectEvent={(selectedEvent: Event) => setEvents(events.filter(event => event.start != selectedEvent.start && event.end != selectedEvent.end ))}
        onSelectSlot={(slotInfo: SlotInfo)=> {
          const start = slotInfo.start;
          const end = slotInfo.end;
          setEvents([...events, {start, end}]);
          console.log( "start: " + slotInfo.start )
        }
        }
      />
    </>
  );
}

const useStyles = makeStyles(() => ({
  scheduleCalendar: {
    height:"50vh !important",
    fontSize: "16px",
    fontFamily: "roboto",
  },
}));

export default Scheduler;