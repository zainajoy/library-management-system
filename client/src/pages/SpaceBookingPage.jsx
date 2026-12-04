
import { useState } from 'react';

function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.endTime <= form.startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    setMessage(
      'Your booking details are ready. A booking API is required to confirm and save this reservation.'
    );
  }

  return (
    <section className="booking-page">
      <form className="booking-form" onSubmit={handleSubmit}>
        <h1>Book a Library Space</h1>
        <p>Choose a space and select your preferred date and time.</p>

        <label htmlFor="space">Choose a Space</label>
        <select
          id="space"
          name="space"
          value={form.space}
          onChange={handleChange}
          required
        >
          <option value="">Select a space</option>
          <option value="Study Room">Study Room</option>
          <option value="Discussion Room">Discussion Room</option>
          <option value="Computer Station">Computer Station</option>
          <option value="Reading Area">Reading Area</option>
        </select>

        <label htmlFor="date">Booking Date</label>
        <input
          id="date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          required
        />

        <label htmlFor="startTime">Start Time</label>
        <input
          id="startTime"
          name="startTime"
          type="time"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End Time</label>
        <input
          id="endTime"
          name="endTime"
          type="time"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">Review Booking</button>

        {message && <p className="booking-message">{message}</p>}
      </form>
    </section>
  );
}

export default SpaceBookingPage;
