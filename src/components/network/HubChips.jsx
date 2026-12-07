import { hubs } from '../../data/hubs.js'

function HubChips({ selectedHubId, onSelectHub }) {
  return (
    <div className="network-hub-chips" role="group" aria-label="Choose a network hub">
      {hubs.map((hub) => (
        <button
          key={hub.id}
          type="button"
          className={`network-hub-chip${selectedHubId === hub.id ? ' is-selected' : ''}`}
          aria-pressed={selectedHubId === hub.id}
          onClick={() => onSelectHub(hub.id)}
        >
          <span>{hub.name}</span>
          {hub.central && <span className="network-chip-note">Central</span>}
        </button>
      ))}
    </div>
  )
}

export default HubChips
