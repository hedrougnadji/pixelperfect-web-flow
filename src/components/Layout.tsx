import { ReactNode } from "react";
import { TopNav } from "./TopNav";

export const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background text-on-background flex flex-col">
    <TopNav />
    <main className="flex-1 w-full max-w-container mx-auto px-gutter py-xl flex flex-col gap-xl">
      {children}
    </main>
    <footer className="border-t border-outline-variant bg-surface-container-lowest mt-xxl">
      <div className="max-w-container mx-auto px-gutter py-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md text-caption text-on-surface-variant">
        <div>
          <div className="font-semibold text-on-surface text-body-md">Osender Platform</div>
          <div>© 2024 Osender Platform. Industrial Precision.</div>
        </div>
        <div className="flex gap-lg">
          <a href="#" className="hover:text-on-surface">Privacy Policy</a>
          <a href="#" className="hover:text-on-surface">Terms of Service</a>
          <a href="#" className="hover:text-on-surface">Support</a>
          <a href="#" className="hover:text-on-surface">API Status</a>
        </div>
      </div>
    </footer>
  </div>
);
