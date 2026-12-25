const ICONS = {
  sales: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  leads: (
    <>
      <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M3.5 18.5c.6-2.4 2.4-3.7 4.5-3.7s3.9 1.3 4.5 3.7" />
      <path d="M16 8h5M18.5 5.5v5" />
    </>
  ),
  engagement: (
    <>
      <circle cx="7" cy="8" r="2" />
      <circle cx="17" cy="8" r="2" />
      <circle cx="12" cy="16" r="2" />
      <path d="M8.6 9.4 10.6 14M15.4 9.4 13.4 14" />
    </>
  ),
  traffic: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  awareness: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4" />
    </>
  ),
  launch: (
    <>
      <path d="M12 19V8" />
      <path d="m8 12 4-4 4 4" />
      <path d="M5 19h14" />
    </>
  ),
  programmatic: (
    <>
      <rect x="3.5" y="5" width="17" height="12" rx="1.5" />
      <path d="M8 20h8M12 17v3" />
    </>
  ),
};

export default function SolutionIcon({ name, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name] || ICONS.sales}
    </svg>
  );
}
