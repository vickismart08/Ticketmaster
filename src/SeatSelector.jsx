
import { useState } from "react";
import "./SeatSelector.css";

const sections = [
  {
    name: "VIP",
    price: 250,
    rows: ["A", "B"],
    seatsPerRow: 8,
  },
  {
    name: "Premium",
    price: 150,
    rows: ["C", "D", "E"],
    seatsPerRow: 10,
  },
  {
    name: "Standard",
    price: 85,
    rows: ["F", "G", "H"],
    seatsPerRow: 12,
  },
];

// Demo unavailable seats
const unavailableSeats = ["A3", "A4", "C5", "D2", "F8", "G6"];

export default function SeatSelector({ onContinue }) {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    if (unavailableSeats.includes(seat)) return;

    setSelectedSeats((previous) => {
      if (previous.includes(seat)) {
        return previous.filter((item) => item !== seat);
      }

      if (previous.length >= 6) return previous;

      return [...previous, seat];
    });
  };

  const getSeatPrice = (seat) => {
    const row = seat.charAt(0);

    if (["A", "B"].includes(row)) return 250;
    if (["C", "D", "E"].includes(row)) return 150;
    return 85;
  };

  const total = selectedSeats.reduce(
    (sum, seat) => sum + getSeatPrice(seat),
    0
  );

  return (
    <div className="seat-selector">
      <div className="seat-header">
        <h2>Select your seats</h2>
        <p>Choose up to 6 available seats.</p>
      </div>

      <div className="seat-legend">
        <span><i className="available" /> Available</span>
        <span><i className="selected" /> Selected</span>
        <span><i className="unavailable" /> Unavailable</span>
      </div>

      <div className="stage">STAGE</div>

      {sections.map((section) => (
        <div className="seat-section" key={section.name}>
          <h3>{section.name} — ${section.price}</h3>

          {section.rows.map((row) => (
            <div className="seat-row" key={row}>
              <span className="row-label">{row}</span>

              {Array.from(
                { length: section.seatsPerRow },
                (_, index) => {
                  const seat = `${row}${index + 1}`;
                  const isUnavailable =
                    unavailableSeats.includes(seat);
                  const isSelected =
                    selectedSeats.includes(seat);

                  return (
                    <button
                      key={seat}
                      type="button"
                      className={`seat ${
                        isUnavailable
                          ? "unavailable"
                          : isSelected
                          ? "selected"
                          : "available"
                      }`}
                      disabled={isUnavailable}
                      onClick={() => toggleSeat(seat)}
                      title={`${seat} - $${section.price}`}
                    >
                      {index + 1}
                    </button>
                  );
                }
              )}

              <span className="row-label">{row}</span>
            </div>
          ))}
        </div>
      ))}

      <div className="seat-summary">
        <div>
          <strong>{selectedSeats.length} seats selected</strong>
          <p>
            {selectedSeats.length
              ? selectedSeats.join(", ")
              : "No seats selected"}
          </p>
        </div>

        <div className="seat-total">
          <span>Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>
      </div>

      <button
        className="continue-booking"
        disabled={!selectedSeats.length}
        onClick={() =>
          onContinue?.({
            seats: selectedSeats,
            total,
          })
        }
      >
        Continue to checkout
      </button>
    </div>
  );
}
