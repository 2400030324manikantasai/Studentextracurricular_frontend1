export default function ActivityCard({
  activity,
  onRegister,
  isRegistered,
  participantCount
}) {
  return (
    <article className="event-card">
      <div className="event-card__header">
        <p className="event-card__type">{activity.type}</p>
        <p className="event-card__date">{activity.date || "TBD"}</p>
      </div>

      <h3>{activity.name}</h3>
      <p className="event-card__meta">{participantCount} participants</p>

      <button
        type="button"
        className={isRegistered ? "btn btn--ghost" : "btn btn--primary"}
        onClick={() => onRegister(activity.id)}
        disabled={isRegistered}
      >
        {isRegistered ? "Registered" : "Register Now"}
      </button>
    </article>
  )
}