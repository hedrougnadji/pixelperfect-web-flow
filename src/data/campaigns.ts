export interface Campaign {
  name: string;
  id: string;
  createdAt: string;
  success: number;
  failed: number;
  retries: number;
  timeout: number;
  captcha: number;
  running: boolean;
}

const STORAGE_KEY = "osender.campaigns";

export const defaultCampaigns: Campaign[] = [
  { name: "Regional Dispatch v1.2", id: "00293-A", createdAt: "May 14, 2024", success: 12401, failed: 42, retries: 112, timeout: 8, captcha: 84, running: true },
  { name: "Global Webhook Relay", id: "00481-B", createdAt: "May 12, 2024", success: 28902, failed: 12, retries: 451, timeout: 4, captcha: 192, running: true },
  { name: "Inventory Sync Alpha", id: "00122-C", createdAt: "May 08, 2024", success: 0, failed: 0, retries: 0, timeout: 0, captcha: 0, running: false },
  { name: "Mass Payload Validator", id: "00551-X", createdAt: "May 02, 2024", success: 4599, failed: 70, retries: 269, timeout: 14, captcha: 36, running: true },
];

export const loadCampaigns = (): Campaign[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return defaultCampaigns;
};

export const saveCampaigns = (c: Campaign[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
  } catch {}
};
