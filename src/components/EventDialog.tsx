import type { Show } from "../types";
import { useDialog } from "../lib/useDialog";
import { formatShowWhen } from "../lib/weekend";
import { GenreTag } from "./GenreTag";

export function EventDialog({
  show,
  onClose,
  closeLabel = "Close",
}: {
  show: Show;
  onClose: () => void;
  closeLabel?: string;
}) {
  const closeRef = useDialog(onClose);

  return (
    <div className="backdrop" onClick={onClose}>
      <div
        className="popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-dialog-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="popup-close" onClick={onClose}>
          {closeLabel}
        </button>
        <p className="popup-venue">{show.venue}</p>
        {show.genre ? <GenreTag genre={show.genre} /> : null}
        <h2 id="event-dialog-title">{show.band}</h2>
        <p className="popup-when">{formatShowWhen(show.startsAt, show.timeTbd)}</p>
        {show.price ? <p className="price popup-price">{show.price}</p> : null}
        {show.summary ? <p className="popup-summary">{show.summary}</p> : null}
        <a className="event-link" href={show.eventUrl} target="_blank" rel="noreferrer">
          View event
        </a>
      </div>
    </div>
  );
}
