import React, { useState } from 'react';
import './faq.css';

const faqs = [
  {
    question: "Can I book the travel itinerary shown on your site?",
    answer: "No, the itineraries are currently view-only. They are provided for planning purposes and travel inspiration.",
  },
  {
    question: "Are the itineraries customizable?",
    answer: "Currently, all itineraries are fixed. We plan to add itinerary customization features in future updates.",
  },
  {
    question: "Is flight booking available through this site?",
    answer: "Yes, flight booking is available. You can search and book flights directly using the Flights section.",
  },
  {
    question: "Can I book hotels or activities from the itinerary?",
    answer: "No, hotel and activity bookings are not available. The itinerary section is purely for viewing and travel planning.",
  },
  {
    question: "How do I receive my booked flight details?",
    answer: "Once you book a flight, your ticket and details will be emailed to you. You can also access them in your profile under 'Booked Flights'.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-bg">
      <div className="faq-container">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggle(index)}
            >
              <div className="faq-question">
                <span>{faq.question}</span>
                <span className={`arrow ${openIndex === index ? 'rotate' : ''}`}>&#9662;</span>
              </div>
              {openIndex === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
