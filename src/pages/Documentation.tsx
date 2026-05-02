import { Layout } from "@/components/Layout";
import { Icon } from "@/components/Icon";

export default function Documentation() {
  return (
    <Layout>
      <section>
        <h1 className="text-display-lg text-on-surface">Documentation</h1>
        <p className="text-body-md text-on-surface-variant mt-xs">Guides, references, and best practices for the Osender platform.</p>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        {[
          { icon: "rocket_launch", title: "Quickstart", desc: "Spin up your first campaign in under 5 minutes." },
          { icon: "api", title: "API Reference", desc: "REST endpoints, payload schemas, and webhooks." },
          { icon: "shield", title: "Security", desc: "Authentication, RLS, and proxy hygiene." },
        ].map((c) => (
          <a key={c.title} href="#" className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm p-lg hover:border-secondary transition-colors">
            <Icon name={c.icon} className="text-secondary" size={28} />
            <h3 className="text-headline-sm text-on-surface mt-md">{c.title}</h3>
            <p className="text-body-md text-on-surface-variant mt-xs">{c.desc}</p>
          </a>
        ))}
      </section>
    </Layout>
  );
}
