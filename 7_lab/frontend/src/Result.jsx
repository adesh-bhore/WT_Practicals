import React from "react";

function Result({ marks, onMarkChange }) {
  const calculate = (mse, ese) => {
    return (mse * 0.3 + ese * 0.7).toFixed(2);
  };

  const getStatus = (marks) => {
    return marks >= 40 ? "Pass" : "Fail";
  };

  return (
    <div>
      <h2>Result</h2>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>MSE</th>
              <th>ESE</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {marks.map((mark, i) => {
              const total = calculate(mark.mse, mark.ese);
              const status = getStatus(total);

              return (
                <tr key={i}>
                  <td>{mark.subject}</td>
                  <td>
                    <input
                      aria-label={`${mark.subject} MSE marks`}
                      max="100"
                      min="0"
                      type="number"
                      value={mark.mse}
                      onChange={(event) => onMarkChange(i, "mse", event.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      aria-label={`${mark.subject} ESE marks`}
                      max="100"
                      min="0"
                      type="number"
                      value={mark.ese}
                      onChange={(event) => onMarkChange(i, "ese", event.target.value)}
                    />
                  </td>
                  <td>{total}</td>
                  <td className={status === "Pass" ? "status-pass" : "status-fail"}>
                    {status}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Result;
