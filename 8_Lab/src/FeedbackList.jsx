export default function FeedbackList({ feedbacks }) {
  if (feedbacks.length === 0) return null;

  return (
    <div className="list">
      <h2>Submitted Feedback</h2>
      <ul>
        {feedbacks.map((fb) => (
          <li key={fb.id} className="card">
            <div className="card-header">
              <strong>{fb.name}</strong>
              <span className="course">{fb.course}</span>
              <span className="rating">{"⭐".repeat(Number(fb.rating))}</span>
            </div>
            <p className="comment">{fb.comment}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
