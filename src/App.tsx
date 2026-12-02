import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import EventList from "./components/EventList";
import Login from "./components/Login";
import Register from "./components/Register";
import SeatSelection from "./components/SeatSelection";
import BookingConfirmation from "./components/BookingConfirmation";
import MyBookings from "./components/MyBookings";
import Stream from "./components/Stream";
import Plays from "./components/Plays";
import Sports from "./components/Sports";
import Activities from "./components/Activities";
function Protected({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
export default function App() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route
            path="/movies/:id/book"
            element={
              <Protected>
                <SeatSelection />
              </Protected>
            }
          />
          <Route path="/events" element={<EventList />} />
          <Route path="/stream" element={<Stream />} />
          <Route path="/plays" element={<Plays />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/bookings"
            element={
              <Protected>
                <MyBookings />
              </Protected>
            }
          />
          <Route
            path="/booking-confirmation/:id"
            element={
              <Protected>
                <BookingConfirmation />
              </Protected>
            }
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
