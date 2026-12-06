
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate
} from "react-router-dom";

import {
  Search,
  MapPin,
  CalendarDays,
  Ticket,
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Clock,
  ShieldCheck,
  Menu,
  X
} from "lucide-react";

import "./App.css";
import SeatSelector from "./SeatSelector";



const WHATSAPP_NUMBER = "234XXXXXXXXXX";

const redirectToWhatsApp = (booking) => {
  const message = `
Hello Ticketmaster, I want to complete my booking.

Booking Reference: ${booking.reference}
Customer: ${booking.customer}
Email: ${booking.email}

Event: ${booking.event}
Venue: ${booking.venue}
Seats: ${booking.seats.join(", ")}

Total: $${booking.total.toFixed(2)}

Please guide me through payment.
`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.location.href = whatsappURL;
};



const events = [
  {
    id: 1,
    slug: "luke-bryan-jason-aldean",
    name: "Luke Bryan & Jason Aldean",
    artists: "Luke Bryan, Jason Aldean and special guests",
    category: "Country Music",
    date: "Friday, December 11, 2026",
    time: "6:00 PM",
    venue: "Allegiant Stadium",
    location: "Las Vegas, Nevada",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1600",
    description:
      "Get ready for an unforgettable night of country music. Experience incredible live performances, amazing production and a spectacular evening of entertainment.",
    tickets: [
      {
        id: "standard",
        name: "Standard Admission",
        description: "General event admission",
        price: 120
      },
      {
        id: "premium",
        name: "Premium Seating",
        description: "Enhanced seating experience",
        price: 195
      },
      {
        id: "vip",
        name: "VIP Experience",
        description: "Exclusive VIP admission",
        price: 300
      }
    ]
  },
  {
    id: 2,
    slug: "summer-music-festival",
    name: "Summer Music Festival",
    artists: "Multiple artists",
    category: "Festival",
    date: "Friday, December 18, 2026",
    time: "5:00 PM",
    venue: "Los Angeles Arena",
    location: "Los Angeles, California",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600",
    description:
      "Enjoy an unforgettable festival experience with live performances, music and entertainment.",
    tickets: [
      {
        id: "standard",
        name: "General Admission",
        description: "Standard festival access",
        price: 85
      },
      {
        id: "premium",
        name: "Premium",
        description: "Premium festival access",
        price: 150
      },
      {
        id: "vip",
        name: "VIP",
        description: "Exclusive festival access",
        price: 250
      }
    ]
  },
  {
    id: 3,
    slug: "the-night-experience",
    name: "The Night Experience",
    artists: "Special guest performers",
    category: "Live Entertainment",
    date: "Tuesday, December 22, 2026",
    time: "8:00 PM",
    venue: "Madison Square Garden",
    location: "New York, USA",
    price: 60,
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1600",
    description:
      "Experience an exciting night of entertainment, music and unforgettable performances.",
    tickets: [
      {
        id: "standard",
        name: "Standard",
        description: "Regular admission",
        price: 60
      },
      {
        id: "premium",
        name: "Premium",
        description: "Premium viewing",
        price: 110
      },
      {
        id: "vip",
        name: "VIP",
        description: "VIP access",
        price: 180
      }
    ]
  },
  {
    id: 4,
    slug: "live-arena-experience",
    name: "Live Arena Experience",
    artists: "Live performers",
    category: "Concert",
    date: "Tuesday, January 5, 2027",
    time: "7:00 PM",
    venue: "Kaseya Center",
    location: "Miami, Florida",
    price: 100,
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1600",
    description:
      "An exciting live music experience featuring incredible performers.",
    tickets: [
      {
        id: "standard",
        name: "Standard",
        description: "General admission",
        price: 100
      },
      {
        id: "premium",
        name: "Premium",
        description: "Premium seating",
        price: 170
      },
      {
        id: "vip",
        name: "VIP",
        description: "VIP experience",
        price: 280
      }
    ]
  }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        ticketmaster<span>.</span>
      </Link>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Discover
        </Link>
        <a href="/#events" onClick={() => setMenuOpen(false)}>
          Events
        </a>
        <a href="/#about" onClick={() => setMenuOpen(false)}>
          About
        </a>
      </nav>

      <div className="nav-actions">
        <button className="login-button">Sign in</button>
        <button className="account-button">Create account</button>
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function HomePage() {
  const [search, setSearch] = useState("");

  const filteredEvents = events.filter(event =>
    `${event.name} ${event.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-label">
            LIVE EVENTS. UNFORGETTABLE MOMENTS.
          </span>

          <h1>
            Find your next
            <br />
            <span>live experience.</span>
          </h1>

          <p>
            Discover concerts, sports, festivals and
            entertainment happening around the world.
          </p>

          <div className="hero-search">
            <Search size={20} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search artists, events or venues"
            />
            <button
              onClick={() =>
                document.getElementById("events")?.scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
              Search
            </button>
          </div>
        </div>
      </section>

      <main className="home-main" id="events">
        <div className="section-title">
          <div>
            <span className="section-label">DISCOVER LIVE</span>
            <h2>Popular events</h2>
          </div>
          <span className="result-count">
            {filteredEvents.length} events
          </span>
        </div>

        <div className="event-grid">
          {filteredEvents.map(event => (
            <Link
              to={`/event/${event.slug}`}
              className="event-card"
              key={event.id}
            >
              <div className="event-card-image">
                <img src={event.image} alt={event.name} />
                <span>{event.category}</span>
              </div>

              <div className="event-card-content">
                <h3>{event.name}</h3>

                <p>
                  <CalendarDays size={16} />
                  {event.date}
                </p>

                <p>
                  <MapPin size={16} />
                  {event.venue}, {event.location}
                </p>

                <div className="card-bottom">
                  <div>
                    <small>Tickets from</small>
                    <strong>${event.price.toFixed(2)}</strong>
                  </div>

                  <span className="card-arrow">
                    <ArrowRight size={19} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="no-results">
            No events found. Try another search.
          </div>
        )}
      </main>

      <section className="trust-section" id="about">
        <div>
          <ShieldCheck size={30} />
          <h3>Secure booking</h3>
          <p>A straightforward ticket-booking experience.</p>
        </div>

        <div>
          <Ticket size={30} />
          <h3>Digital tickets</h3>
          <p>Keep your event tickets accessible online.</p>
        </div>

        <div>
          <CalendarDays size={30} />
          <h3>Live experiences</h3>
          <p>Discover events worth looking forward to.</p>
        </div>
      </section>
    </>
  );
}

function EventDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const event = events.find(item => item.slug === slug);

  const [selectedTicket, setSelectedTicket] = useState("standard");
  const [quantity, setQuantity] = useState(1);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [checkoutData, setCheckoutData] = useState({
  seats: [],
  total: 0,
});

const [showCheckout, setShowCheckout] = useState(false);

  if (!event) {
    return (
      <div className="not-found">
        <h2>Event not found</h2>
        <p>We couldn't find the event you're looking for.</p>
        <Link to="/" className="primary-button">
          Return home
        </Link>
      </div>
    );
  }

  const ticket = event.tickets.find(
    item => item.id === selectedTicket
  );

  const subtotal = ticket.price * quantity;
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;


function handleCheckout(eventObject) {
  eventObject.preventDefault();

  if (!customerName.trim() || !customerEmail.trim()) {
    alert("Please enter your name and email.");
    return;
  }

  if (checkoutData.seats.length === 0) {
    alert("Please select your seats first.");
    return;
  }

  const reference =
    `TKT-${Date.now().toString().slice(-8)}`;

  const booking = {
    reference,
    customer: customerName,
    email: customerEmail,
    event: event.name,
    venue: event.venue,
    seats: checkoutData.seats,
    total: checkoutData.total,
  };

  redirectToWhatsApp(booking);
}


  return (
    <main className="details-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{event.category}</span>
        <span>/</span>
        <strong>{event.name}</strong>
      </div>

      <div className="event-banner">
        <img src={event.image} alt={event.name} />
        <div className="banner-overlay" />

        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={17} />
          Back to events
        </button>

        <div className="banner-content">
          <span className="banner-category">{event.category}</span>
          <h1>{event.name}</h1>
          <p>{event.artists}</p>
        </div>
      </div>

      <div className="details-layout">
        <section className="event-information">
          <div className="event-heading">
            <span className="section-label">EVENT INFORMATION</span>
            <h2>About this event</h2>
            <p>{event.description}</p>
          </div>

          <div className="event-facts">
            <div className="fact-card">
              <div className="fact-icon">
                <CalendarDays />
              </div>
              <div>
                <small>DATE</small>
                <strong>{event.date}</strong>
              </div>
            </div>

            <div className="fact-card">
              <div className="fact-icon">
                <Clock />
              </div>
              <div>
                <small>TIME</small>
                <strong>{event.time}</strong>
              </div>
            </div>

            <div className="fact-card">
              <div className="fact-icon">
                <MapPin />
              </div>
              <div>
                <small>VENUE</small>
                <strong>{event.venue}</strong>
                <span>{event.location}</span>
              </div>
            </div>
          </div>

          <div className="venue-section">
            <h2>Event location</h2>
            <div className="venue-placeholder">
              <MapPin size={30} />
              <div>
                <strong>{event.venue}</strong>
                <p>{event.location}</p>
              </div>
            </div>
          </div>

          <div className="event-notice">
            <ShieldCheck size={21} />
            <div>
              <strong>Important information</strong>
              <p>
                Check the event organizer's entry requirements
                before attending. Ticket availability and venue
                arrangements must be confirmed before purchase.
              </p>
            </div>
          </div>
        </section>

 <aside className="ticket-panel">
          
          <div className="ticket-panel-heading">
            <span className="section-label">GET YOUR TICKETS</span>
            <h2>Select seats</h2>
            <p>Choose your preferred experience.</p>
          </div>
          <SeatSelector

    onContinue={({ seats, total }) => {

      setCheckoutData({

        seats,

        total,

      });

      setCheckoutOpen(true);

    }}

  />



          <div className="ticket-list">
            {event.tickets.map(item => (
              <button
                key={item.id}
                className={`ticket-choice ${
                  selectedTicket === item.id ? "active" : ""
                }`}
                onClick={() => setSelectedTicket(item.id)}
              >
                <div className="ticket-choice-radio">
                  <span />
                </div>

                <div className="ticket-choice-info">
                  <strong>{item.name}</strong>
                  <small>{item.description}</small>
                </div>

                <strong className="ticket-price">
                  ${item.price.toFixed(2)}
                </strong>
              </button>
            ))}
          </div>

          <div className="quantity-row">
            <div>
              <strong>Quantity</strong>
              <small>Maximum 10 tickets</small>
            </div>

            <div className="quantity-controls">
              <button
                disabled={quantity <= 1}
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>

              <strong>{quantity}</strong>

              <button
                disabled={quantity >= 10}
                onClick={() => setQuantity(q => Math.min(10, q + 1))}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <div className="price-summary">
            <div>
              <span>Ticket subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>

            <div>
              <span>Estimated service fee</span>
              <strong>${serviceFee.toFixed(2)}</strong>
            </div>

            <div className="grand-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </div>

          <button
            className="book-button"
            onClick={() => setCheckoutOpen(true)}
          >
            Continue to checkout
            <ArrowRight size={18} />
          </button>

          <div className="secure-note">
            <ShieldCheck size={16} />
            Secure booking preview
          </div>
        </aside>
      </div>

      {checkoutOpen && (
        <div
          className="checkout-overlay"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="checkout-modal"
            onClick={e => e.stopPropagation()}
          >
            <p>
  Selected seats: {checkoutData.seats.join(", ")}
</p>

<h3>
  Total: ${checkoutData.total.toFixed(2)}
</h3>
            <button
              className="checkout-close"
              onClick={() => setCheckoutOpen(false)}
            >
              <X />
            </button>

            <span className="section-label">CHECKOUT</span>
            <h2>Your booking details</h2>

            <div className="checkout-event">
              <img src={event.image} alt={event.name} />
              <div>
                <strong>{event.name}</strong>
                <small>{event.date}</small>
               <small>
  Selected seats: {checkoutData.seats.join(", ")}
</small>
              </div>
            </div>

            <form onSubmit={handleCheckout}>
              <label>Full name</label>
              <input
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
                required
              />

              <label>Email address</label>
              <input
                type="email"
                value={customerEmail}
                onChange={e => setCustomerEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />

              <div className="checkout-total">
                <span>Total payable</span>
               <strong>${checkoutData.total.toFixed(2)}</strong>
              </div>

              <button type="submit" className="book-button">
  Continue to WhatsApp Payment
  <ArrowRight size={18} />
</button>
            </form>

            <p className="checkout-disclaimer">
              This is a frontend demonstration. No payment
              will be collected and no tickets are reserved.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <h2>Page not found</h2>
      <Link to="/" className="primary-button">
        Return home
      </Link>
    </div>
  );
}

function AppContent() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/event/:slug" element={<EventDetailsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="footer">
        <Link to="/" className="brand">
          ticketmaster<span>.</span>
        </Link>
        <p>© 2026 Ticketmaster demo. All rights reserved.</p>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
