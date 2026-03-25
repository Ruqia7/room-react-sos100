function BookingList({ bookings, loading, error, rooms }) {
  if (loading) return (
    <div className="state-box">
      <div className="spinner"></div>
      <p>Hämtar bokningar...</p>
    </div>
  )

  if (error) return (
    <div className="state-box error">
      <p>⚠️ {error}</p>
    </div>
  )

  const aktiva = bookings.filter(b => b.status !== 'Avbokad' && new Date(b.endTime) > new Date())

  if (aktiva.length === 0) return (
    <div className="state-box">
      <p>Inga aktiva bokningar.</p>
    </div>
  )

  const getRoomName = (roomId) => {
    const room = rooms.find(r => r.id === roomId)
    return room ? room.name : `Rum ${roomId}`
  }

  return (
    <section className="room-section" style={{ marginTop: '2.5rem' }}>
      <h2 className="section-title">Aktiva bokningar</h2>
      <p className="section-sub">Bokningar som är aktiva just nu</p>
      <div className="booking-grid">
        {aktiva.map(booking => (
          <div key={booking.id} className="booking-card">
            <div className="booking-top">
              <span className="booking-room">{getRoomName(booking.roomId)}</span>
              <span className="booking-status">Aktiv</span>
            </div>
            <div className="booking-user">{booking.bookedBy}</div>
            <div className="booking-time">
              {new Date(booking.startTime).toLocaleDateString('sv-SE')} &nbsp;
              {new Date(booking.startTime).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })} –
              {new Date(booking.endTime).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}
            </div>
            {booking.purpose && <div className="booking-purpose">{booking.purpose}</div>}
          </div>
        ))}
      </div>
    </section>
  )
}

export default BookingList