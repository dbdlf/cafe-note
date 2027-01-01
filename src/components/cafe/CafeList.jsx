import { CafeCard } from './CafeCard'

export function CafeList({ cafes }) {
  return (
    <ul className="card-grid">
      {cafes.map((cafe) => (
        <li key={cafe.id}>
          <CafeCard cafe={cafe} />
        </li>
      ))}
    </ul>
  )
}
