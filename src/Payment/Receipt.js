import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";

function Receipt() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const cardLast4 = queryParams.get("cardLast4");

  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReceipt = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/payment/${cardLast4}`);
        setPayment(response.data);
      } catch (err) {
        console.error("Error fetching receipt:", err);
        setError("Failed to load receipt");
      }
    };

    if (cardLast4) {
      fetchReceipt();
    }
  }, [cardLast4]);

  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Payment Receipt", 20, 20);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Name: ${payment.Name}`, 20, 40);
    doc.text(`Card: **** ${payment.Card_number}`, 20, 50);
    doc.text(`Tickets: ${payment.Tickets}`, 20, 60);
    doc.text(`Total Paid: $${payment.Total_amount}`, 20, 70);
    doc.text("Thank you for your purchase!", 20, 90);

    doc.save("receipt.pdf");
  };

  if (error) {
    return <div style={{ color: "#FF0000", textAlign: "center" }}>{error}</div>;
  }

  if (!payment) {
    return <div style={{ textAlign: "center", color: "#2C3E50" }}>Loading receipt...</div>;
  }

  return (
    <div
      style={{
        backgroundColor: "#F5F7FA",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        className="receipt-container"
        style={{
          border: "2px solid #4A90E2",
          borderRadius: "10px",
          padding: "30px 40px",
          backgroundColor: "#ffffff",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
          maxWidth: "500px",
          width: "100%",
          textAlign: "left",
        }}
      >
        <h2 style={{ color: "#4A90E2", marginBottom: "20px", textAlign: "center" }}>
          Payment Receipt
        </h2>
        <p><strong style={{ color: "#2C3E50" }}>Name:</strong> {payment.Name}</p>
        <p><strong style={{ color: "#2C3E50" }}>Card:</strong> **** {payment.Card_number}</p>
        <p><strong style={{ color: "#2C3E50" }}>Tickets:</strong> {payment.Tickets}</p>
        <p><strong style={{ color: "#2C3E50" }}>Total Paid:</strong> ${payment.Total_amount}</p>
        <p style={{ color: "#2C3E50", marginTop: "20px" }}><strong>Event : Football match</strong></p>
        <p style={{ color: "#2C3E50", marginTop: "20px" }}><strong>Date : 14.06.2025</strong></p>
        <p style={{ color: "#2C3E50", marginTop: "20px" }}><strong>Time : 12.00 pm</strong></p>
        <p style={{ color: "#50E3C2", marginTop: "20px" }}><strong>Thank you for your purchase!</strong></p>

        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <button
            onClick={generatePDF}
            style={{
              backgroundColor: "#4A90E2",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "14px",
              transition: "background-color 0.3s ease",
            }}
          >
            Get Receipt PDF
          </button>
        </div>
      </div>
    </div>
  );
}

export default Receipt;
