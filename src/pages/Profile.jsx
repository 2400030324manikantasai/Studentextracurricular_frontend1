import Topbar from "../components/layout/Topbar"
import SectionCard from "../components/ui/SectionCard"
import StatCard from "../components/ui/StatCard"
import { useAuth } from "../context/AuthContext"

export default function Profile() {
  const { currentUser } = useAuth()

  const registered = currentUser?.registered || []

  return (
    <main className="page-shell">
      <Topbar
        title="Student Profile"
        actions={[{ label: "Back to Dashboard", to: "/dashboard" }]}
      />

      <section className="stats-grid stats-grid--two">
        <StatCard
          label="Total Registrations"
          value={registered.length}
          helper="Events joined by you"
        />
        <StatCard
          label="Account Type"
          value="Student"
          helper="Role-based secure access"
        />
      </section>

      <div className="profile-layout">
        <SectionCard title="Student Details" subtitle="Core profile information">
          <div className="profile-list">
            <p><strong>Name:</strong> {currentUser?.name}</p>
            <p><strong>Email:</strong> {currentUser?.email}</p>
          </div>
        </SectionCard>

        <SectionCard title="My Registered Events" subtitle="Your participation timeline">
          {registered.length === 0 ? (
            <p className="empty-text">No activities registered yet.</p>
          ) : (
            <div className="chip-list">
              {registered.map((activityName) => (
                <span key={activityName} className="chip">{activityName}</span>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </main>
  )
}