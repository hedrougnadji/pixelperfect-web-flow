import { Layout } from "@/components/Layout";
import { Icon } from "@/components/Icon";

interface Order { id: string; date: string; campaign: string; url: string; status: "Sent" | "Failed" | "Pending"; note: string; }
const orders: Order[] = [
  { id: "#ORD-7241", date: "14-05-24 10:30 am", campaign: "Regional Dispatch v1.2", url: "https://api.industrial-flow.io/v1/dispatch", status: "Sent", note: "Processed successfully" },
  { id: "#ORD-7238", date: "14-05-24 09:45 am", campaign: "Global Sync Alpha", url: "https://cdn.osender-static.com/sync/pr...", status: "Failed", note: "404 Not Found" },
  { id: "#ORD-7235", date: "13-05-24 04:12 pm", campaign: "Wordlist Optimization", url: "https://internal.osender.app/queue/wor...", status: "Pending", note: "Awaiting peer confirmation" },
  { id: "#ORD-7232", date: "13-05-24 02:05 pm", campaign: "Regional Dispatch v1.2", url: "https://api.industrial-flow.io/v2/dispatch", status: "Sent", note: "Processed successfully" },
];

const statusStyles: Record<Order["status"], string> = {
  Sent: "bg-success-container text-success",
  Failed: "bg-error-container text-on-error-container",
  Pending: "bg-warning-container text-warning",
};

export default function Orders() {
  return (
    <Layout>
      <section>
        <h1 className="text-display-lg text-on-surface">Sent Orders</h1>
        <p className="text-body-md text-on-surface-variant mt-xs">Monitor and manage the status of all dispatched campaign communications across your industrial wordlist infrastructure.</p>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm p-md flex flex-wrap items-center gap-md">
        <div className="flex-1 min-w-[260px] flex items-center gap-sm bg-surface px-md py-sm rounded-lg border border-outline-variant">
          <Icon name="search" className="text-on-surface-variant" />
          <input className="bg-transparent flex-1 outline-none text-body-md placeholder:text-on-surface-variant" placeholder="Search orders, campaigns or URLs..." />
        </div>
        <select className="input w-auto"><option>All Statuses</option><option>Sent</option><option>Failed</option><option>Pending</option></select>
        <button className="flex items-center gap-xs px-md py-sm rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container text-label-md font-medium">
          <Icon name="filter_list" size={16} /> Filters
        </button>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-body-md">
            <thead>
              <tr className="text-left text-label-bold text-on-surface-variant uppercase border-b border-outline-variant bg-surface-container-low">
                {["ID", "Date", "Campaign", "URL", "Status", "Note", "Action"].map(h => (
                  <th key={h} className="px-lg py-md font-semibold tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-outline-variant last:border-0 hover:bg-surface-container-low/50">
                  <td className="px-lg py-md font-medium text-on-surface">{o.id}</td>
                  <td className="px-lg py-md text-on-surface-variant">{o.date}</td>
                  <td className="px-lg py-md text-on-surface">{o.campaign}</td>
                  <td className="px-lg py-md"><a href="#" className="text-secondary hover:underline truncate max-w-[260px] inline-block">{o.url}</a></td>
                  <td className="px-lg py-md">
                    <span className={`inline-flex items-center gap-xs px-sm py-1 rounded-full text-caption font-medium ${statusStyles[o.status]}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {o.status}
                    </span>
                  </td>
                  <td className="px-lg py-md">
                    <span className={o.status === "Failed" ? "text-destructive" : "text-on-surface-variant"}>{o.note}</span>
                  </td>
                  <td className="px-lg py-md">
                    <button className="text-secondary hover:underline text-label-md font-medium inline-flex items-center gap-xs">Show <Icon name="visibility" size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-md bg-surface-container-low border-t border-outline-variant">
          <span className="text-caption text-on-surface-variant">Showing 4 of 1,240 orders</span>
          <div className="flex items-center gap-xs">
            <button className="p-2 rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container"><Icon name="chevron_left" size={16} /></button>
            <button className="h-8 w-8 rounded bg-secondary text-secondary-foreground text-label-md font-medium">1</button>
            <button className="h-8 w-8 rounded text-on-surface hover:bg-surface-container text-label-md">2</button>
            <button className="h-8 w-8 rounded text-on-surface hover:bg-surface-container text-label-md">3</button>
            <button className="p-2 rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container"><Icon name="chevron_right" size={16} /></button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
