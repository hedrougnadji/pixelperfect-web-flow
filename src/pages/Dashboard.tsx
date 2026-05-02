import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Icon } from "@/components/Icon";
import { Toggle } from "@/components/Toggle";

const kpis = [
  { label: "RPM", value: "1,248", icon: "speed", trend: { icon: "trending_up", text: "+12% vs last hour", color: "text-secondary" } },
  { label: "Success", value: "45,902", icon: "check_circle", trend: { icon: "verified", text: "99.2% rate", color: "text-success" } },
  { label: "Failed", value: "124", icon: "error", trend: { icon: "warning", text: "Critical alerts", color: "text-destructive" } },
  { label: "Retries", value: "832", icon: "history", trend: { icon: "schedule", text: "Queue active", color: "text-on-surface-variant" } },
  { label: "Timeout", value: "24", icon: "timer_off", trend: { icon: "bolt", text: "Timed out (>10s)", color: "text-on-surface-variant" } },
  { label: "Captcha", value: "312", icon: "shield", trend: { icon: "sync", text: "Solving: 14s", color: "text-on-surface-variant" } },
];

interface Campaign { name: string; id: string; createdAt: string; success: number; failed: number; retries: number; timeout: number; captcha: number; running: boolean; }

const initialCampaigns: Campaign[] = [
  { name: "Regional Dispatch v1.2", id: "00293-A", createdAt: "May 14, 2024", success: 12401, failed: 42, retries: 112, timeout: 8, captcha: 84, running: true },
  { name: "Global Webhook Relay", id: "00481-B", createdAt: "May 12, 2024", success: 28902, failed: 12, retries: 451, timeout: 4, captcha: 192, running: true },
  { name: "Inventory Sync Alpha", id: "00122-C", createdAt: "May 08, 2024", success: 0, failed: 0, retries: 0, timeout: 0, captcha: 0, running: false },
  { name: "Mass Payload Validator", id: "00551-X", createdAt: "May 02, 2024", success: 4599, failed: 70, retries: 269, timeout: 14, captcha: 36, running: true },
];

const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });

const randomId = () => {
  const num = Math.floor(Math.random() * 90000 + 10000);
  const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return `${num}-${letter}`;
};

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState("");

  const toggle = (i: number) =>
    setCampaigns(c => c.map((row, idx) => idx === i ? { ...row, running: !row.running } : row));

  const closeModal = () => { setModalOpen(false); setNewName(""); };

  const createCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    setCampaigns(c => [
      ...c,
      { name, id: randomId(), createdAt: formatDate(new Date()), success: 0, failed: 0, retries: 0, timeout: 0, captcha: 0, running: true },
    ]);
    closeModal();
  };

  return (
    <Layout>
      <section className="flex flex-wrap gap-md items-center justify-between">
        <h1 className="text-display-lg text-on-surface">System Dashboard</h1>
        <button className="flex items-center gap-xs px-md py-sm rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all active:scale-95 border border-transparent hover:border-outline-variant">
          <Icon name="sync" size={20} />
          <span className="text-label-md font-medium">Refresh</span>
        </button>
        <p className="text-body-md text-on-surface-variant w-full sm:w-auto">Real-time performance analytics and campaign orchestration.</p>
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-md">
        {kpis.map((k) => (
          <div key={k.label} className="bg-surface-container-lowest border border-outline-variant p-lg rounded-lg shadow-sm">
            <div className="flex justify-between items-start mb-sm">
              <span className="text-label-md font-medium text-on-surface-variant">{k.label}</span>
              <Icon name={k.icon} className="text-secondary" />
            </div>
            <div className="text-display-md text-on-surface">{k.value}</div>
            <div className={`mt-xs flex items-center gap-xs text-caption ${k.trend.color}`}>
              <Icon name={k.trend.icon} size={14} />
              <span>{k.trend.text}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-lg bg-surface-container-low border-b border-outline-variant">
          <div className="flex items-center gap-sm">
            <h2 className="text-headline-sm text-on-surface">Active Campaigns</h2>
            <span className="px-sm py-1 rounded-full bg-secondary/10 text-secondary text-caption font-medium uppercase tracking-wide">
              {campaigns.length} Total
            </span>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-xs px-md py-sm rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary-container transition-colors text-label-md font-medium"
          >
            <Icon name="add" size={18} />
            Create Campaign
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-body-md">
            <thead>
              <tr className="text-left text-label-bold text-on-surface-variant uppercase border-b border-outline-variant bg-surface-container-low">
                {["Campaign Name", "Created", "Success", "Failed", "Retries", "Timeout", "Captcha", "Status", "Action"].map(h => (
                  <th key={h} className="px-lg py-md font-semibold tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c, i) => (
                <tr key={c.id} className="border-b border-outline-variant last:border-0 hover:bg-surface-container-low/50">
                  <td className="px-lg py-md">
                    <div className="font-medium text-on-surface">{c.name}</div>
                    <div className="text-caption text-on-surface-variant">ID: {c.id}</div>
                  </td>
                  <td className="px-lg py-md text-on-surface-variant whitespace-nowrap">{c.createdAt}</td>
                  <td className="px-lg py-md text-success font-medium">{c.success.toLocaleString()}</td>
                  <td className="px-lg py-md text-destructive font-medium">{c.failed}</td>
                  <td className="px-lg py-md">{c.retries}</td>
                  <td className="px-lg py-md">{c.timeout}</td>
                  <td className="px-lg py-md">{c.captcha}</td>
                  <td className="px-lg py-md">
                    <span className={`inline-flex items-center gap-xs px-sm py-1 rounded-full text-caption font-medium ${
                      c.running ? "bg-success-container text-success" : "bg-surface-container-high text-on-surface-variant"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${c.running ? "bg-success" : "bg-on-surface-variant"}`} />
                      {c.running ? "Running" : "Stopped"}
                    </span>
                  </td>
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-sm">
                      <Toggle checked={c.running} onChange={() => toggle(i)} />
                      <Link
                        to={`/configurations/${encodeURIComponent(c.id)}?name=${encodeURIComponent(c.name)}`}
                        className="flex items-center gap-xs px-md py-sm rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-on-surface text-label-md font-medium"
                      >
                        <Icon name="tune" size={16} /> Configure
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-md"
          onClick={closeModal}
        >
          <form
            onSubmit={createCampaign}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface-container-lowest rounded-lg shadow-xl border border-outline-variant overflow-hidden animate-in fade-in zoom-in-95"
          >
            <div className="flex items-center justify-between px-lg py-md border-b border-outline-variant">
              <h3 className="text-headline-sm text-on-surface">Create Campaign</h3>
              <button type="button" onClick={closeModal} className="p-1 rounded hover:bg-surface-container text-on-surface-variant">
                <Icon name="close" size={20} />
              </button>
            </div>
            <div className="p-lg flex flex-col gap-sm">
              <label className="text-label-md font-medium text-on-surface-variant uppercase tracking-wide">Campaign Name</label>
              <input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Holiday Dispatch v3"
                className="input"
              />
            </div>
            <div className="flex items-center justify-end gap-sm px-lg py-md bg-surface-container-low border-t border-outline-variant">
              <button type="button" onClick={closeModal} className="px-md py-sm rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container text-label-md font-medium">
                Cancel
              </button>
              <button type="submit" disabled={!newName.trim()} className="flex items-center gap-xs px-md py-sm rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary-container transition-colors text-label-md font-medium disabled:opacity-50">
                <Icon name="check" size={16} /> Create
              </button>
            </div>
          </form>
        </div>
      )}
    </Layout>
  );
}
