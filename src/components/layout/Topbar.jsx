import { useNavigate } from "react-router-dom"

export default function Topbar({ title, actions = [] }) {
  const navigate = useNavigate()

  return (
    <header className="topbar">
      <div>
        <p className="topbar__eyebrow">Student Extracurricular Portal</p>
        <h1 className="topbar__title">{title}</h1>
      </div>
      <div className="topbar__actions">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            className={action.variant === "primary" ? "btn btn--primary" : "btn"}
            onClick={() => {
              if (action.onClick) {
                action.onClick()
                return
              }

              if (action.to) {
                navigate(action.to)
              }
            }}
          >
            {action.label}
          </button>
        ))}
      </div>
    </header>
  )
}
