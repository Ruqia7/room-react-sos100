const capacityLabel = (cap) => {
  if (cap <= 4) return 'Litet rum'
  if (cap <= 6) return 'Mellanstort rum'
  return 'Konferensrum'
}

const capacityColor = (cap) => {
  if (cap <= 4) return 'card-small'
  if (cap <= 6) return 'card-medium'
  return 'card-large'
}

function RoomCard({ room, index }) {
  return (
    <div
      className={`room-card ${capacityColor(room.capacity)}`}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div className="card-top">
        <span className="card-label">{capacityLabel(room.capacity)}</span>
        <span className="card-capacity">{room.capacity} personer</span>
      </div>

      <h2 className="card-name">{room.name}</h2>

      <div className="card-divider"></div>

      <div className="card-footer">
        <span className="card-status">
          <span className="status-dot"></span>
          Tillgängligt
        </span>
        <button className="card-btn">Boka →</button>
      </div>
    </div>
  )
}

export default RoomCard