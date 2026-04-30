import { getInitials } from '../../utils/helpers'

export default function Avatar({ name, avatarUrl }) {
  const initials = getInitials(name)

  return (
    <div className="avatar">
      {avatarUrl ? (
        <img src={avatarUrl} alt={name} className="avatar__image" />
      ) : (
        <span className="avatar__fallback">{initials}</span>
      )}
    </div>
  )
}

