import React, { useState } from "react";
import "./Payment.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Payment() {
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [ticketCount, setTicketCount] = useState(1);
  const [message, setMessage] = useState("");

  const ticketPrice = 1500;
  const vat = 0.2;
  const navigate = useNavigate();

  const formatCardNumber = (number) => {
    return number.replace(/\D/g, "").replace(/(\d{4})/g, "$1 ").trim();
  };

  const total = ticketCount * ticketPrice;
  const totalWithVat = (total + total * vat).toFixed(2);

  // Static event details
  const eventName = "Football Match";
  const eventDate = "14.06.2025";
  const eventTime = "12:10";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const last4 = cardNumber.replace(/\s/g, "").slice(-4);

    const paymentData = {
      name: cardHolder.trim(),
      card_number: last4,
      tickets: ticketCount,
      total_amount: parseFloat(totalWithVat),
      event: eventName,
      date: eventDate,
      time: eventTime
    };

    try {
      const response = await axios.post("http://localhost:5000/api/payment", paymentData);

      if (response.data.message === "Payment successful") {
        setMessage("Payment successful");
        setTimeout(() => {
          navigate(
            `/receipt?cardLast4=${last4}&event=${encodeURIComponent(eventName)}&date=${eventDate}&time=${eventTime}`
          );
        }, 1500);
      } else {
        setMessage("Payment failed");
      }
    } catch (error) {
      console.error("Payment error:", error);
      setMessage("Server error. Please try again.");
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-box">
        <div className="left-section">
          <div className="header">
            <h2 className="logo">EventPlace!</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Card Holder Name</label>
              <input
                type="text"
                placeholder="Enter card holder name"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Card Number</label>
              <input
                type="text"
                maxLength="19"
                placeholder="Enter the 16-digit card number"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                required
              />
            </div>

            <div className="form-group">
              <label>CVV Number</label>
              <input
                type="text"
                maxLength="4"
                placeholder="Enter the CVV"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                required
              />
            </div>

            <div className="form-group">
              <label>Expiry Date</label>
              <div className="expiry-inputs">
                <input
                  type="text"
                  placeholder="MM"
                  maxLength="2"
                  value={expiryMonth}
                  onChange={(e) => setExpiryMonth(e.target.value.replace(/\D/g, ""))}
                  required
                />
                <span>/</span>
                <input
                  type="text"
                  placeholder="YY"
                  maxLength="4"
                  value={expiryYear}
                  onChange={(e) => setExpiryYear(e.target.value.replace(/\D/g, ""))}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Number of Tickets</label>
              <input
                type="number"
                min="1"
                value={ticketCount}
                onChange={(e) => setTicketCount(Number(e.target.value))}
              />
            </div>

            <button type="submit" className="pay-btn">Pay Now</button>
          </form>

          {message && <p className="payment-message">{message}</p>}
        </div>

        <div className="right-section">
          <div className="card-preview">
            <div className="chip"></div>
            <div className="card-details">
              <p>{cardHolder || "Card Holder"}</p>
              <p>{cardNumber ? `**** ${cardNumber.slice(-4)}` : "**** ****"}</p>
              <p>{expiryMonth || "MM"}/{expiryYear || "YY"}</p>
            </div>
          </div>

          <div className="summary">
            <p><strong>Company:</strong> EventPlace Inc.</p>
            <p><strong>Order Number:</strong> #XXXXXX</p>
            <p><strong>Product:</strong> Event Ticket</p>
            <p><strong>Event:</strong> {eventName}</p>
            <p><strong>Date:</strong> {eventDate}</p>
            <p><strong>Time:</strong> {eventTime}</p>
            <p><strong>Tickets:</strong> {ticketCount}</p>
            <p><strong>VAT (20%):</strong> {(total * vat).toFixed(2)} USD</p>
            <div className="total-pay">
              <h4>You have to Pay</h4>
              <h2>{totalWithVat} <span>USD</span></h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
