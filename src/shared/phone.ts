// src/lib/phone.ts
export const digitsOnly = (v: string) => v.replace(/\D/g, "");

export const stripUzPrefix = (v: string) => {
  const d = digitsOnly(v);
  return d.startsWith("998") ? d.slice(3) : d;
};

export const formatUz = (raw: string) => {
  const d = stripUzPrefix(raw).slice(0, 9);
  if (!d) return "";
  const p1 = d.slice(0, 2);
  const p2 = d.slice(2, 5);
  const p3 = d.slice(5, 7);
  const p4 = d.slice(7, 9);
  return [p1, p2, p3, p4].filter(Boolean).join(" ");
};
