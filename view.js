document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("bookingList");
  let bookings = JSON.parse(localStorage.getItem("yatraBookings")) || [];

  if (bookings.length === 0) {
    list.innerHTML = "<p>No bookings yet.</p>";
    return;
  }

  bookings.forEach((b, index) => {
    const entry = document.createElement("div");
    entry.classList.add("booking-card");
    entry.setAttribute("data-dham", b.dham); // for dham-based color in CSS

    entry.innerHTML = `
      <strong>${b.name}</strong> (${b.email})<br>
      <strong>${b.dham}</strong> on ${b.date}<br>
      Mode: ${b.travelMode} | People: ${b.people}<br>
      <strong>₹${b.totalCost}</strong><br><br>
      <button class="downloadTicketBtn" data-index="${index}">Download Ticket</button>
      <button class="cancelBookingBtn" data-index="${index}">Cancel Booking</button>
    `;
    list.appendChild(entry);
  });
});


document.addEventListener("click", (e) => {
  let bookings = JSON.parse(localStorage.getItem("yatraBookings")) || [];

  // Cancel booking
  if (e.target.classList.contains("cancelBookingBtn")) {
    const index = e.target.dataset.index;
    bookings.splice(index, 1); // remove specific booking
    localStorage.setItem("yatraBookings", JSON.stringify(bookings));
    location.reload(); // refresh to update list
  }

  // Download ticket
  if (e.target.classList.contains("downloadTicketBtn")) {
    const b = bookings[e.target.dataset.index];
    const ticketContent = `
    ================================
          Char Dham Yatra Ticket
    ================================
    Booking Name: ${b.name}
    Email: ${b.email}
    Selected Dham: ${b.dham}
    Date: ${b.date}
    Number of People: ${b.people}
    Travel Mode: ${b.travelMode}
    Total Cost: ₹${b.totalCost}
    ================================
      Thank you for booking with us!
    `;

    const blob = new Blob([ticketContent], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `CharDham_Ticket_${b.name}.txt`;
    link.click();
  }
});
