import NotificationCard from './NotificationCard'

export default function NotificationList({ notifications }) {

    // guard clause for empty or null notifications
  if (!notifications || notifications.length === 0) {
    return <p className="empty-state">No notifications available.</p>
  }

  return (
    <div className="notification-list">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
        />
      ))}
    </div>
  )
}
