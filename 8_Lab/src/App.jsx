import { useState, useRef } from "react";
import FeedbackForm from "./FeedbackForm";
import FeedbackList from "./FeedbackList";
import "./App.css";

export default function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleSubmit = (feedback) => {
    setFeedbacks((prev) => [{ id: Date.now(), ...feedback }, ...prev]);
  };

  return (
    <div className="container">
      <h1>Student Feedback Form</h1>
      <FeedbackForm onSubmit={handleSubmit} />
      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}
