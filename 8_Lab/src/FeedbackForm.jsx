import { useState, useRef } from "react";

const initialState = { name: "", course: "", rating: "", comment: "" };

export default function FeedbackForm({ onSubmit }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.course.trim()) e.course = "Course name is required.";
    if (!form.rating) e.rating = "Please select a rating.";
    if (!form.comment.trim()) e.comment = "Comment cannot be empty.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      nameRef.current.focus(); // useRef to focus first field on error
      return;
    }
    onSubmit(form);
    setForm(initialState);
    setErrors({});
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label>Student Name</label>
        <input
          ref={nameRef}
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="field">
        <label>Course / Session</label>
        <input
          name="course"
          value={form.course}
          onChange={handleChange}
          placeholder="e.g. Web Technology"
        />
        {errors.course && <span className="error">{errors.course}</span>}
      </div>

      <div className="field">
        <label>Rating</label>
        <select name="rating" value={form.rating} onChange={handleChange}>
          <option value="">-- Select --</option>
          {[1, 2, 3, 4, 5].map((r) => (
            <option key={r} value={r}>
              {"⭐".repeat(r)} ({r})
            </option>
          ))}
        </select>
        {errors.rating && <span className="error">{errors.rating}</span>}
      </div>

      <div className="field">
        <label>Comment</label>
        <textarea
          name="comment"
          value={form.comment}
          onChange={handleChange}
          placeholder="Share your thoughts..."
          rows={3}
        />
        {errors.comment && <span className="error">{errors.comment}</span>}
      </div>

      <button type="submit">Submit Feedback</button>
    </form>
  );
}
