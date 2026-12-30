const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function IssueTable({ issues, onOpen }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {[
              "Issue / Category",
              "Store",
              "Reported",
              "Priority",
              "Status",
              "Manager",
            ].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue.id}>
              <td>
                <button
                  className="issue-link"
                  onClick={() => onOpen(issue.id)}
                >
                  {issue.title}
                </button>
                <small>#{String(issue.id).padStart(3, "0")} · {issue.category}</small>
              </td>
              <td>#{issue.store}</td>
              <td>{dateFormat.format(new Date(issue.reported))}</td>
              <td>
                <span className={"priority " + issue.priority}>
                  {issue.priority}
                </span>
              </td>
              <td>
                <span
                  className={"status " + issue.status.replace(" ", "-")}
                >
                  {issue.status}
                </span>
              </td>
              <td>{issue.manager}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
