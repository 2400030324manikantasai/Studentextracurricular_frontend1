import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminPanel from "../components/AdminPanel"
import Topbar from "../components/layout/Topbar"
import SectionCard from "../components/ui/SectionCard"
import StatCard from "../components/ui/StatCard"
import { useAuth } from "../context/AuthContext"
import { createActivity, getActivities, getUsers } from "../services/portalService"

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [expandedActivityId, setExpandedActivityId] = useState(null)
  const [users, setUsers] = useState([])
  const [activities, setActivities] = useState([])

  useEffect(() => {
    getActivities().then(setActivities).catch(console.error)
    getUsers().then(setUsers).catch(console.error)
  }, [])

  const participantsByActivity = useMemo(() => {
    const map = {}
    activities.forEach((activity) => {
      map[activity.id] = Array.isArray(activity.participants) ? activity.participants : []
    })
    return map
  }, [activities])

  const sortedByPopularity = useMemo(
    () =>
      [...activities].sort(
        (first, second) =>
          (participantsByActivity[second.id]?.length || 0) -
          (participantsByActivity[first.id]?.length || 0)
      ),
    [activities, participantsByActivity]
  )

  const userByName = useMemo(() => {
    const map = {}
    users.forEach((user) => {
      if (user?.name) {
        map[user.name] = user
      }
    })
    return map
  }, [users])

  const totalRegistrations = Object.values(participantsByActivity).reduce(
    (sum, names) => sum + names.length,
    0
  )

  const toggleParticipants = (activityId) => {
    setExpandedActivityId((prev) => (prev === activityId ? null : activityId))
  }

  const handleCreateActivity = async (payload) => {
    try {
      await createActivity(payload)
      const [updatedActivities, updatedUsers] = await Promise.all([getActivities(), getUsers()])
      setActivities(updatedActivities)
      setUsers(updatedUsers)
      alert("Activity created successfully")
    } catch (err) {
      alert(err.message || "Failed to create activity")
    }
  }

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <main className="page-shell">
      <Topbar
        title="Admin Control Center"
        actions={[{ label: "Logout", onClick: handleLogout }]}
      />

      <section className="stats-grid stats-grid--four">
        <StatCard label="Total Students" value={users.length} helper="Registered accounts" />
        <StatCard label="Total Events" value={activities.length} helper="Published opportunities" />
        <StatCard label="Total Registrations" value={totalRegistrations} helper="All participant enrollments" />
        <StatCard
          label="Most Popular"
          value={sortedByPopularity[0]?.name || "No data"}
          helper="Based on participation"
        />
      </section>

      <SectionCard
        title="Activities & Participant Insights"
        subtitle="Each event includes a drilldown with clickable participant details"
      >
        {activities.length === 0 ? (
          <p className="empty-text">No activities have been created yet.</p>
        ) : (
          <div className="admin-events-grid">
            {activities.map((activity) => (
              <article key={activity.id} className="admin-event-card">
                <div className="admin-event-card__header">
                  <h3>{activity.name}</h3>
                  <span className="chip">{activity.type}</span>
                </div>
                <p className="muted">Date: {activity.date || "TBD"}</p>
                <p className="admin-event-card__count">
                  Participants: {participantsByActivity[activity.id]?.length || 0}
                </p>

                <button
                  className="participant-link"
                  type="button"
                  onClick={() => toggleParticipants(activity.id)}
                >
                  {expandedActivityId === activity.id
                    ? "Hide participants"
                    : "View participants"}
                </button>

                {expandedActivityId === activity.id && (
                  <div className="participants-list">
                    {participantsByActivity[activity.id]?.length ? (
                      participantsByActivity[activity.id].map((participantName) => {
                        const participant = userByName[participantName]
                        return (
                          <div
                            key={`${activity.id}-${participantName}`}
                            className="participant-item"
                          >
                            <p><strong>Name:</strong> {participantName}</p>
                            <p><strong>Email:</strong> {participant?.email || "Not available"}</p>
                          </div>
                        )
                      })
                    ) : (
                      <p className="empty-text">No participants yet.</p>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard
        title="Student Directory"
        subtitle="Per student registration snapshot"
      >
        {users.length === 0 ? (
          <p className="empty-text">No students registered yet.</p>
        ) : (
          <div className="directory-grid">
            {users.map((user) => (
              <article key={user.id} className="directory-card">
                <h3>{user.name}</h3>
                <p className="muted">{user.email}</p>
                <p><strong>Registered Events</strong></p>
                {(user.registered || []).length ? (
                  <div className="chip-list">
                    {(user.registered || []).map((item) => (
                      <span key={`${user.id}-${item}`} className="chip">{item}</span>
                    ))}
                  </div>
                ) : (
                  <p className="empty-text">No event registrations yet.</p>
                )}
              </article>
            ))}
          </div>
        )}
      </SectionCard>

      <AdminPanel onCreateActivity={handleCreateActivity} />
    </main>
  )
}