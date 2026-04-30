import { useState } from 'react'
import NotificationList from './components/notifications/NotificationList'
import SearchBar from './components/search/SearchBar'
import ResultsList from './components/search/ResultsList'
import useDebounce from './hooks/useDebounce'
import useFetch from './hooks/useFetch'
import { notifications } from './data/notifications'

function App() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)
  const { results, loading, hasSearched } = useFetch(debouncedQuery)

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Search Notification</h1>
        
      </header>

      <main className="app-main">
        <section className="panel">
          <div className="panel-header">
            <h2>Notifications</h2>
          </div>
          <SearchBar value={query} onChange={setQuery} />
          {hasSearched ? (
            <ResultsList
              results={results}
              loading={loading}
              hasSearched={hasSearched}
            />
          ) : (
            <NotificationList notifications={notifications} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
