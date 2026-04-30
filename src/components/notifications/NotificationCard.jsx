import Card from '../common/Card'
import Badge from '../common/Badge'
import Alert from '../common/Alert'
import Avatar from '../common/Avatar'
import Button from '../common/Button'
import { formatTypeLabel } from '../../utils/helpers'

export default function NotificationCard({ notification }) {
  const { type, message, user, isImportant } = notification

  return (
    <Card className="notification-card">
      <div className="notification-card__header">
        <Avatar name={user.name} avatarUrl={user.avatarUrl} />
        <div className="notification-card__meta">
          <span className="notification-card__name">{user.name}</span>
          <span className="notification-card__type">
            {formatTypeLabel(type)} update
          </span>
        </div>
        {isImportant && <Badge tone="warning">Important</Badge>}
      </div>
      <Alert type={type}>{message}</Alert>
      <div className="notification-card__actions">
        <Button variant="ghost">View details</Button>
      </div>
    </Card>
  )
}
