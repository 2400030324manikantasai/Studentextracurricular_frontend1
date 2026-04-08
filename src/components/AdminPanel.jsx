import { useState } from "react"
import SectionCard from "./ui/SectionCard"

export default function AdminPanel({ onCreateActivity }) {
  const [name, setName] = useState("")
  const [type, setType] = useState("")
  const [date, setDate] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!name || !type || !date) {
      alert("Please fill in all fields")
      return
    }

    onCreateActivity({ name, type, date })
    setName("")
    setType("")
    setDate("")
  }

  return (
    <SectionCard
      title="Create New Event"
      subtitle="Add curated activities to improve campus participation"
    >
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Activity name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          className="input"
          placeholder="Category (Technical, Club, Sports...)"
          value={type}
          onChange={(event) => setType(event.target.value)}
        />

        <input
          className="input"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />

        <button className="btn btn--primary" type="submit">
          Create Activity
        </button>
      </form>
    </SectionCard>
  )
}