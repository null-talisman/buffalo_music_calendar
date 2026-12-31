import { useState } from "react";
import type { Show } from "../types";
import { formatLongDay, formatMonth, formatShortClock, sameDay } from "../lib/weekend";
import { DayDialog } from "./DayDialog";
import { EventDialog } from "./EventDialog";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Sunday-first calendar grid for the longer ranges. Wide screens list the
 * first few shows in each day. Narrow screens show only the date and a count,
 * and tapping a day lists its shows.
 */
export function MonthBoard({
  dates,
  shows,
  showsPerDay,
}: {
  dates: Date[];
  shows: Show[];
  showsPerDay: number;
}) {
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);
  const showsOn = (date: Date) => shows.filter((show) => sameDay(show.startsAt, date));

  return (
    <>
      <section className="month" aria-label="Shows">
        {WEEKDAYS.map((weekday) => (
          <p className="month-weekday" key={weekday} aria-hidden="true">
            {weekday}
          </p>
        ))}
        {dates.map((date, index) => {
          const dayShows = showsOn(date);
          const count = dayShows.length;
          const hidden = count - showsPerDay;
          const countLabel = count === 0 ? "no shows" : count === 1 ? "1 show" : `${count} shows`;

          return (
            <div
              className="cell"
              key={date.toDateString()}
              data-weekday={date.getDay()}
              data-today={index === 0 || undefined}
              // The first day sets the column; the rest follow it.
              style={index === 0 ? { gridColumnStart: date.getDay() + 1 } : undefined}
            >
              <button
                type="button"
                className="cell-open"
                aria-label={`${formatLongDay(date)}, ${countLabel}`}
                disabled={count === 0}
                onClick={() => setSelectedDay(date)}
              >
                {index === 0 || date.getDate() === 1 ? (
                  <span className="cell-month">{formatMonth(date)}</span>
                ) : null}
                <span className="cell-num">{date.getDate()}</span>
                {count > 0 ? <span className="cell-count">{count}</span> : null}
              </button>
              {count > 0 ? (
                <div className="cell-events">
                  {dayShows.slice(0, showsPerDay).map((show) => (
                    <button
                      type="button"
                      className="cell-event"
                      key={show.id}
                      title={`${show.band} at ${show.venue}`}
                      onClick={() => setSelectedShow(show)}
                    >
                      <time dateTime={show.startsAt}>
                        {show.timeTbd ? "TBD" : formatShortClock(show.startsAt)}
                      </time>{" "}
                      {show.band}
                    </button>
                  ))}
                  {hidden > 0 ? (
                    <button type="button" className="cell-more" onClick={() => setSelectedDay(date)}>
                      +{hidden} more
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </section>
      {selectedShow ? (
        // Closing a show opened from a day's list goes back to that list.
        <EventDialog
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          closeLabel={selectedDay ? "Back" : "Close"}
        />
      ) : selectedDay ? (
        <DayDialog
          date={selectedDay}
          shows={showsOn(selectedDay)}
          onOpen={setSelectedShow}
          onClose={() => setSelectedDay(null)}
        />
      ) : null}
    </>
  );
}
