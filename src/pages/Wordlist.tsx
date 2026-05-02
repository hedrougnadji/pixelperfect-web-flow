import { Layout } from "@/components/Layout";
import { Icon } from "@/components/Icon";

interface WL { name: string; type: string; items: number; modified: string; }
const lists: WL[] = [
  { name: "European_Ports_2024", type: "wordlist", items: 142, modified: "Oct 12, 2023" },
  { name: "Standard_SKU_Prefixes", type: "wordlist", items: 28, modified: "Sep 28, 2023" },
  { name: "Restricted_Logistics_Nodes", type: "wordlist", items: 12, modified: "Sep 15, 2023" },
  { name: "Fallback_Currency_Codes", type: "wordlist", items: 8, modified: "Aug 30, 2023" },
];

export default function Wordlist() {
  return (
    <Layout>
      <section className="flex flex-wrap items-start justify-between gap-md">
        <div>
          <h1 className="text-display-lg text-on-surface">Wordlist Management</h1>
          <p className="text-body-md text-on-surface-variant mt-xs">Create and manage your custom wordlists for systematic order processing.</p>
        </div>
        <button className="flex items-center gap-xs px-md py-sm rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary-container transition-colors text-label-md font-medium">
          <Icon name="add" size={18} /> Add Wordlist
        </button>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
        <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between">
          <h2 className="text-headline-sm text-on-surface">Active Wordlists</h2>
          <span className="px-sm py-1 rounded-full bg-secondary/10 text-secondary text-caption font-medium">{lists.length} Total Lists</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-body-md">
            <thead>
              <tr className="text-left text-label-bold text-on-surface-variant uppercase border-b border-outline-variant bg-surface-container-low">
                {["Name", "Type", "Items", "Last Modified", "Actions"].map(h => (
                  <th key={h} className="px-lg py-md font-semibold tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lists.map((l) => (
                <tr key={l.name} className="border-b border-outline-variant last:border-0 hover:bg-surface-container-low/50">
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-sm">
                      <Icon name="list_alt" className="text-on-surface-variant" />
                      <span className="font-medium text-on-surface">{l.name}</span>
                    </div>
                  </td>
                  <td className="px-lg py-md text-on-surface-variant">{l.type}</td>
                  <td className="px-lg py-md">
                    <span className="px-sm py-1 rounded-full bg-secondary/10 text-secondary text-caption font-medium">{l.items} items</span>
                  </td>
                  <td className="px-lg py-md text-on-surface-variant">{l.modified}</td>
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-sm text-on-surface-variant">
                      <button className="p-1.5 hover:bg-surface-container rounded"><Icon name="edit" size={18} /></button>
                      <button className="p-1.5 hover:bg-error-container hover:text-on-error-container rounded"><Icon name="delete" size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div className="bg-secondary text-secondary-foreground p-lg rounded-lg shadow-sm relative overflow-hidden">
          <Icon name="auto_awesome" size={28} />
          <h3 className="text-headline-sm mt-lg">Intelligent Processing</h3>
          <p className="text-body-md mt-xs text-secondary-foreground/80">Automatic categorization based on text patterns.</p>
          <Icon name="settings" className="absolute -bottom-4 -right-4 text-secondary-foreground/10" size={120} />
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-lg rounded-lg shadow-sm">
          <Icon name="swap_vert" size={28} className="text-on-surface-variant" />
          <h3 className="text-headline-sm text-on-surface mt-lg">Bulk Import</h3>
          <p className="text-body-md text-on-surface-variant mt-xs">Populate wordlists via CSV import in seconds.</p>
          <a href="#" className="text-secondary text-label-md font-medium mt-md inline-flex items-center gap-xs">Start Import <Icon name="arrow_forward" size={16} /></a>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-lg rounded-lg shadow-sm">
          <div className="text-label-bold text-on-surface-variant uppercase tracking-wide">Usage Statistics</div>
          <div className="flex items-center justify-between mt-md">
            <span className="text-body-md text-on-surface">Storage Limit</span>
            <span className="text-body-md font-semibold text-on-surface">12%</span>
          </div>
          <div className="h-2 bg-surface-container rounded-full mt-sm overflow-hidden">
            <div className="h-full bg-secondary rounded-full" style={{ width: "12%" }} />
          </div>
          <p className="text-caption italic text-on-surface-variant mt-md">"Clean data is the foundation of precise logistics."</p>
        </div>
      </section>
    </Layout>
  );
}
