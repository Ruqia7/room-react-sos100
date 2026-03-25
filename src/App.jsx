import { useState, useEffect } from 'react'
import Header from './components/Header'
import RoomList from './components/RoomList'
import BookingList from './components/BookingList'
import './App.css'

const API = 'https://app-sos100-roomservice.azurewebsites.net'
const KEY = { 'X-API-KEY': 'ruqia-rooms-secret-key-2024' }

function App() {
  const [rooms, setRooms] = useState([])
  const [bookings, setBookings] = useState([])
  const [loadingRooms, setLoadingRooms] = useState(true)
  const [loadingBookings, setLoadingBookings] = useState(true)
  const [errorRooms, setErrorRooms] = useState(null)
  const [errorBookings, setErrorBookings] = useState(null)

  useEffect(() => {
    fetch(`${API}/api/rooms`, { headers: KEY })
      .then(res => {
        if (!res.ok) throw new Error('Kunde inte hämta rum')
        return res.json()
      })
      .then(data => {
        setRooms(data)
        setLoadingRooms(false)
      })
      .catch(err => {
        setErrorRooms(err.message)
        setLoadingRooms(false)
      })

    fetch(`${API}/api/roombookings`, { headers: KEY })
      .then(res => {
        if (!res.ok) throw new Error('Kunde inte hämta bokningar')
        return res.json()
      })
      .then(data => {
        setBookings(data)
        setLoadingBookings(false)
      })
      .catch(err => {
        setErrorBookings(err.message)
        setLoadingBookings(false)
      })
  }, [])

  return (
    <div className="app">
      <Header roomCount={rooms.length} />
      <main className="main">
        <RoomList rooms={rooms} loading={loadingRooms} error={errorRooms} />
        <BookingList bookings={bookings} loading={loadingBookings} error={errorBookings} rooms={rooms} />
```
      </main>
      <footer className="footer">
        <p>Kommunalt Bibliotek &copy; 2026 — Alla rättigheter förbehållna</p>
      </footer>
    </div>
  )
}

export default App