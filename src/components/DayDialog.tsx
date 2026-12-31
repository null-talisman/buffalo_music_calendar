import type { Show } from "../types";
import { useDialog } from "../lib/useDialog";
import { formatLongDay } from "../lib/weekend";
import { EventCard } from "./EventCard";

export function DayDialog({
  date,
  shows,
  onOpen,
  onClose,
}: {
  date: Date;
  shows: Show[];
  onOpen: (show: Show) => void;
  onClose: () => void;
}) {
  const closeRef = useDialog(onClose);

  return (
    <div className="backdrop" onClick={onClose}>
      <div
        className="popup popup-day"
        role="dialog"
        aria-modal="true"
        aria-labelledby="day-dialog-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="popup-close" onClick={onClose}>
          Close
        </button>
        <p className="popup-venue">{shows.length === 1 ? "1 show" : `${shows.length} shows`}</p>
        <h2 id="day-dialog-title">{formatLongDay(date)}</h2>
        <div className="events">
          {shows.map((show) => (
            <EventCard key={show.id} show={show} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </div>
  );
}
