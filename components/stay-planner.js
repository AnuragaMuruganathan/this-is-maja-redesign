"use client";

import { useEffect, useRef, useState } from "react";

export default function StayPlanner() {
  const [error, setError] = useState("");
  const guestsRef = useRef(null);
  const startRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    if (startRef.current) startRef.current.min = today;
    if (endRef.current) endRef.current.min = today;
  }, []);

  function handleStartChange(event) {
    const start = event.target.value;
    if (!endRef.current) return;
    endRef.current.min = start;
    if (endRef.current.value && endRef.current.value < start) {
      endRef.current.value = start;
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const start = data.get("start");
    const end = data.get("end");
    const guests = Number(data.get("guests"));

    if (!start || !end) {
      setError("Choose both dates to prepare your request.");
      (start ? endRef.current : startRef.current)?.focus();
      return;
    }

    if (startRef.current?.min && start < startRef.current.min) {
      setError("Choose a start date from today onward.");
      startRef.current.focus();
      return;
    }

    if (end < start) {
      setError("Choose an end date on or after the start date.");
      endRef.current?.focus();
      return;
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
      setError("Enter between 1 and 8 guests.");
      guestsRef.current?.focus();
      return;
    }

    setError("");
    const formatDate = (value) =>
      new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(
        new Date(`${value}T12:00:00`),
      );
    const message = [
      `Hello Maja, I would like to request a ${data.get("experience")}.`,
      `Dates: ${formatDate(start)} to ${formatDate(end)}.`,
      `Guests: ${guests}.`,
      "Please let me know what is available.",
    ].join("\n");

    window.open(
      `https://wa.me/6281239448484?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="stay-planner" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="experience">Experience</label>
        <select id="experience" name="experience" autoComplete="off" defaultValue="hotel stay">
          <option value="hotel stay">Hotel stay</option>
          <option value="spa visit">Spa visit</option>
          <option value="studio visit">Studio visit</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="guests">Guests</label>
        <input
          ref={guestsRef}
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="8"
          defaultValue="2"
          inputMode="numeric"
          autoComplete="off"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="start-date">Start date</label>
        <input
          ref={startRef}
          id="start-date"
          name="start"
          type="date"
          autoComplete="off"
          onChange={handleStartChange}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="end-date">End date</label>
        <input
          ref={endRef}
          id="end-date"
          name="end"
          type="date"
          autoComplete="off"
          required
        />
      </div>
      <div className="planner-guidance" aria-label="Request guidance">
        <p><strong>Hotel stays</strong>Choose your arrival and departure dates.</p>
        <p><strong>Spa & studio</strong>Use the same date for a one-day visit.</p>
        <p><strong>Confirmation</strong>Maja replies with availability and next steps.</p>
      </div>
      <p className="form-error" aria-live="polite">
        {error}
      </p>
      <button className="button planner-submit" type="submit">
        Request availability on WhatsApp
      </button>
      <p className="planner-note">
        This is an enquiry, not a confirmed booking. WhatsApp opens in a new tab.
      </p>
    </form>
  );
}
