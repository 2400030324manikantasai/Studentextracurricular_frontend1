import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import ActivityCard from "../components/ActivityCard"
import Topbar from "../components/layout/Topbar"
import SectionCard from "../components/ui/SectionCard"
import StatCard from "../components/ui/StatCard"
import { useAuth } from "../context/AuthContext"
import { getActivities, registerForActivity } from "../services/portalService"

export default function Dashboard() {
  const navigate = useNavigate()
  const { currentUser, logout: performLogout, setCurrentUser } = useAuth()
  const [activities, setActivities] = useState([])

  useEffect(() => {
    getActivities().then(setActivities).catch(console.error)
  }, [])

  const register = async (activityId) => {
    try {
      const updatedUser = await registerForActivity(currentUser.id, activityId)
      setCurrentUser(updatedUser)
      // Refresh activities list to get updated participant counts
      const updatedActivities = await getActivities()
      setActivities(updatedActivities)
      alert("Registration successful")
    } catch (err) {
      alert(err.message || "Registration failed")
    }
  }

  const handleLogout = () => {
    performLogout()
    navigate("/")
  }

  const totalRegistered = (currentUser?.registered || []).length
  const openEvents = activities.length

  const upcomingEvent = useMemo(() => {
    const sorted = [...activities]
      .filter((activity) => activity.date)
      .sort((first, second) =>
        new Date(first.date).getTime() - new Date(second.date).getTime()
      )
    return sorted[0]
  }, [activities])

  return (
    <main className="page-shell">
      <Topbar
        title="Student Dashboard"
        actions={[
          { label: "My Profile", to: "/profile" },
          { label: "Logout", onClick: handleLogout }
        ]}
      />

      <section className="stats-grid">
        <StatCard
          label="Registered Events"
          value={totalRegistered}
          helper="Your active participations"
        />
        <StatCard
          label="Open Opportunities"
          value={openEvents}
          helper="Total events available"
        />
        <StatCard
          label="Next Highlight"
          value={upcomingEvent?.name || "No date yet"}
          helper={upcomingEvent?.date || "Admin will announce soon"}
        />
      </section>

      <SectionCard
        title="Discover Events"
        subtitle="Choose your interests and build your profile with real campus activities"
      >
        <div className="events-grid">
          {activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              participantCount={(activity.participants || []).length}
              isRegistered={(currentUser?.registered || []).includes(activity.name)}
              onRegister={register}
            />
          ))}
        </div>
      </SectionCard>
    </main>
  )
}