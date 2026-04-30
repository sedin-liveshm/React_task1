import NotificationCard from '../notifications/NotificationCard'

export default function ResultsList({ results, loading, hasSearched }) {
  if (!hasSearched) {
    return <p className="empty-state">Type something to search.</p>
  }

  if (loading) {
    return <p className="loading">Searching notifications...</p>
  }

  return results.length ? (
    <div className="results-list">
      {results.map((notification) => (
        <NotificationCard key={notification.id} notification={notification} />
      ))}
    </div>
  ) : (
    <p className="empty-state">No results found.</p>
  )
}
