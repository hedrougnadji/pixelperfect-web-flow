import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Icon } from "@/components/Icon";
import { Toggle } from "@/components/Toggle";
import { loadCampaigns } from "@/data/campaigns";

interface Field {
  key: string;
  value: string;
  type: string;
  list: boolean;
  wordlist?: string;
}

export default function Configurations() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const campaignName = searchParams.get("name");

  const campaigns = loadCampaigns();
  const [selectedCampaign, setSelectedCampaign] = useState<string>(id ?? "");

  const [proxy, setProxy] = useState(false);
  const [fields, setFields] = useState<Field[]>([
    { key: "product_name", value: "T-Shirt", type: "text", list: false },
    { key: "separator_line", value: "", type: "empty", list: false },
    { key: "color_options", value: "Red", type: "select", list: true, wordlist: "Colors_Main_List" },
  ]);

  const removeField = (i: number) => setFields(f => f.filter((_, idx) => idx !== i));

  const update = (i: number, patch: Partial<Field>) =>
    setFields(f => f.map((row, idx) => idx === i ? { ...row, ...patch } : row));

  const addField = () =>
    setFields(f => [...f, { key: "", value: "", type: "text", list: false }]);

  return (
    <Layout>
      <section className="text-center">
        <h1 className="text-display-lg text-on-surface">
          {campaignName ? `Configure: ${campaignName}` : "Order Configuration"}
        </h1>
        <p className="text-body-md text-on-surface-variant mt-xs">
          {id
            ? `Editing campaign ID: ${id}`
            : "Streamline your industrial fulfillment process with precision logic and systematic controls."}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        <section className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
          <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant">
            <h2 className="text-headline-sm text-on-surface">Target Section</h2>
          </div>
          <div className="p-lg flex flex-col gap-md">
            <Field label="Campaign">
              <select
                className="input"
                value={selectedCampaign}
                onChange={(e) => setSelectedCampaign(e.target.value)}
              >
                <option value="">— Select a campaign —</option>
                {campaigns.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} (ID: {c.id})</option>
                ))}
              </select>
            </Field>
            <Field label="URL"><input className="input" placeholder="https://store-domain.com" /></Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <Field label="Platform">
                <select className="input"><option>YouCan</option><option>Shopify</option><option>WooCommerce</option></select>
              </Field>
              <Field label="Country">
                <select className="input"><option>United States</option><option>Morocco</option><option>France</option></select>
              </Field>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
          <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant">
            <h2 className="text-headline-sm text-on-surface">Settings Section</h2>
          </div>
          <div className="p-lg flex flex-col gap-md">
            <Field label="Threads"><input type="number" defaultValue={10} className="input" /></Field>
            <Field label="Orders / Hour"><input type="number" defaultValue={50} className="input" /></Field>
            <div className="flex items-center justify-between border border-outline-variant rounded-lg px-md py-sm">
              <span className="text-body-md text-on-surface">Proxy</span>
              <Toggle checked={proxy} onChange={setProxy} />
            </div>
          </div>
        </section>
      </div>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm overflow-hidden">
        <div className="px-lg py-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between">
          <h2 className="text-headline-sm text-on-surface">Form Fields Section</h2>
          <button onClick={addField} className="flex items-center gap-xs px-md py-sm rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container text-label-md font-medium">
            <Icon name="add" size={16} /> Add Field
          </button>
        </div>
        <div className="p-lg overflow-x-auto">
          <div className="grid grid-cols-12 gap-md text-label-md font-medium text-on-surface-variant pb-sm border-b border-outline-variant min-w-[760px]">
            <div className="col-span-3">Key</div>
            <div className="col-span-3">Value</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-2">List</div>
            <div className="col-span-2 text-right">Action</div>
          </div>
          <div className="divide-y divide-outline-variant min-w-[760px]">
            {fields.map((f, i) => (
              <div key={i} className="grid grid-cols-12 gap-md py-md items-start">
                <div className="col-span-3">
                  <input className="input" value={f.key} onChange={(e) => update(i, { key: e.target.value })} />
                </div>
                <div className="col-span-3 flex flex-col gap-xs">
                  {f.list && <label className="text-caption text-on-surface-variant">Selected Value</label>}
                  <input
                    className="input disabled:bg-surface-container disabled:text-on-surface-variant"
                    placeholder={f.type === "empty" ? "empty" : ""}
                    disabled={f.type === "empty"}
                    value={f.value}
                    onChange={(e) => update(i, { value: e.target.value })}
                  />
                  {f.list && (
                    <div className="bg-secondary/5 border border-secondary/20 rounded-lg px-sm py-xs">
                      <label className="text-caption text-on-surface-variant">Select Wordlist</label>
                      <select className="input mt-xs" value={f.wordlist} onChange={(e) => update(i, { wordlist: e.target.value })}>
                        <option>Colors_Main_List</option>
                        <option>Sizes_Main_List</option>
                        <option>Materials_List</option>
                      </select>
                    </div>
                  )}
                </div>
                <div className="col-span-2">
                  <select className="input" value={f.type} onChange={(e) => update(i, { type: e.target.value })}>
                    <option value="text">text</option>
                    <option value="empty">empty</option>
                    <option value="select">select</option>
                    <option value="number">number</option>
                  </select>
                </div>
                <div className="col-span-2 pt-2">
                  <Toggle checked={f.list} onChange={(v) => update(i, { list: v })} />
                </div>
                <div className="col-span-2 flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => removeField(i)}
                    aria-label="Delete field"
                    className="p-2 rounded-lg text-on-surface-variant hover:bg-error-container hover:text-on-error-container transition-colors"
                  >
                    <Icon name="delete" size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <button className="w-full flex items-center justify-center gap-sm py-md rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary-container transition-colors font-semibold text-body-lg">
        <Icon name="settings" size={20} />
        SAVE
      </button>
    </Layout>
  );
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-xs">
    <label className="text-label-md font-medium text-on-surface-variant uppercase tracking-wide">{label}</label>
    {children}
  </div>
);

// shared input style as Tailwind utility (defined inline via className above)
// Using @apply via index.css would be nicer, but inline works.
