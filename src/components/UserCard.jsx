import './UserCard.css'

// Component UserCard - Minh họa Props
function UserCard({ name, role, avatar, skills }) {
  return (
    <div className="user-card">
      <div className="avatar">{avatar}</div>
      <h3>{name}</h3>
      <p className="role">{role}</p>
      <div className="skills">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default UserCard
