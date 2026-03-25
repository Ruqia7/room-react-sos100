import RoomCard from './RoomCard'

function RoomList({ rooms, loading, error }) {
  if (loading) return (
    <div className="state-box">
      <div className="spinner"></div>
      <p>Hämtar rum...</p>
    </div>
  )

  if (error) return (
    <div className="state-box error">
      <p>⚠️ {error}</p>
    </div>
  )

  if (rooms.length === 0) return (
    <div className="state-box">
      <p>Inga rum hittades.</p>
    </div>
  )

  return (
    <section className="room-section">
      <h2 className="section-title">Tillgängliga rum</h2>
      <p className="section-sub">Välj ett rum för att se lediga tider</p>
      <p className="room-count">{rooms.length} rum hittades</p>
      <div className="room-grid">
        {rooms.map((room, index) => (
          <RoomCard key={room.id} room={room} index={index} />
        ))}
      </div>
    </section>
  )
}

export default RoomList