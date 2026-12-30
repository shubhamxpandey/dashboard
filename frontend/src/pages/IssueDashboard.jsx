import { CircleCheck, Clock3, Flag, Inbox, Store } from "lucide-react";
import DashboardLayout from "../layouts/dashboard/DashboardLayout";
import IssueTable from "../features/issues/components/IssueTable";
import { useEffect, useState } from "react";
import IssueDetails from "../features/issues/components/IssueDetails";
import { requestIssues } from "../features/issues/services/issue.service";

const filters = {
  store: ["Store", "All stores"],
  category: ["Category", "All categories"],
  priority: ["Priority", "All priorities"],
  status: ["Status", "All statuses"],
};
export default function IssueDashboard() {
  const [issues, setIssues] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [criteria, setCriteria] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true);
    setError("");
    try {
      setIssues(await requestIssues());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function openIssue(id) {
    setError("");
    try {
      setSelected(await requestIssues("/" + id));
    } catch (err) {
      setError(err.message);
    }
  }
  const open = issues.filter((issue) => issue.status !== "Resolved");
  const metrics = [
    ["Open issues", open.length, Inbox, "blue"],
    [
      "High-priority issues",
      issues.filter((issue) => issue.priority === "High").length,
      Flag,
      "red",
    ],
    ["Resolved issues", issues.length - open.length, CircleCheck, "green"],
    [
      "Needs follow-up",
      open.filter((issue) => issue.followUp).length,
      Clock3,
      "amber",
    ],
  ];
  const storeCount = new Set(issues.map(issue => issue.store)).size;
  const query = search.trim().toLowerCase();
  const visible = issues.filter(issue => {
    const matchesFilters = Object.entries(criteria).every(([key, value]) => !value || issue[key] === value);
    const matchesSearch = [issue.title, issue.manager].some(value => value.toLowerCase().includes(query));
    return matchesFilters && matchesSearch;
  });
  return (
    <DashboardLayout search={search} onSearchChange={setSearch}>
      <main id="overview">
        <div className="overview-heading">
          <div><small>Workspace / Overview</small><h1>Operations dashboard</h1></div>
          <span className="store-count"><Store size={15} />{storeCount} stores</span>
        </div>
        <section className="metrics" aria-label="Issue summary">
          {metrics.map(([label, count, Icon, color]) => (
            <div className={"metric " + color} key={label}>
              <i aria-hidden="true"><Icon size={19} /></i>
              <span>{label}</span>
              <strong>
                {loading || (error && !issues.length) ? "–" : count}
              </strong>
            </div>
          ))}
        </section>
        <section className="register" id="register">
          <div className="register-title">
            <h2>Issue register</h2>
            <span>
              {visible.length} of {issues.length} issues
            </span>
          </div>
          <div className="filters">
            {Object.entries(filters).map(([key, [label, allLabel]]) => (
              <label key={key}>
                {label}
                <select
                  value={criteria[key] || ""}
                  onChange={(e) =>
                    setCriteria({ ...criteria, [key]: e.target.value })
                  }
                >
                  <option value="">{allLabel}</option>
                  {[...new Set(issues.map((issue) => issue[key]))]
                    .sort()
                    .map((value) => (
                      <option key={value}>{value}</option>
                    ))}
                </select>
              </label>
            ))}
            <button
              disabled={!Object.values(criteria).some(Boolean)}
              onClick={() => setCriteria({})}
            >
              Clear filters
            </button>
          </div>
          {error && (
            <p role="alert">
              {error} <button onClick={load}>Retry</button>
            </p>
          )}
          <IssueTable issues={visible} onOpen={openIssue} />
          {loading && <p role="status">Loading issues…</p>}
          {!loading && !error && !visible.length && (
            <p>No issues match your search or filters.</p>
          )}
        </section>
      </main>
      {selected && (
        <IssueDetails
          issue={selected}
          onClose={() => setSelected(null)}
          onUpdate={(updated) => {
            setSelected(updated);
            setIssues((previous) =>
              previous.map((issue) =>
                issue.id === updated.id ? updated : issue,
              ),
            );
          }}
        />
      )}
    </DashboardLayout>
  );
}
