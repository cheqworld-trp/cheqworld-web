const alerts = [
  { id: 1, title: "Flash Flood Warning", region: "Uttarakhand", severity: "High" },
  { id: 2, title: "Protest Expected", region: "Delhi", severity: "Medium" },
  { id: 3, title: "Crime Advisory", region: "Goa", severity: "Low" },
];
export default function Alerts() {
  return (
    <main>
      <h2>Alerts</h2>
      <ul>
        {alerts.map(a => (
          <li key={a.id}>
            <strong>{a.title}</strong> — {a.region} — {a.severity}
          </li>
        ))}
      </ul>
    </main>
  );
}
