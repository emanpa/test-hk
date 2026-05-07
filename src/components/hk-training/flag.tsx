type FlagCode = "fr" | "ca" | "be" | "ch" | "lu";

const flags: Record<FlagCode, { label: string; render: () => React.ReactNode }> = {
  fr: {
    label: "France",
    render: () => (
      <>
        <rect width="8" height="16" fill="#0055A4" />
        <rect x="8" width="8" height="16" fill="#FFFFFF" />
        <rect x="16" width="8" height="16" fill="#EF4135" />
      </>
    ),
  },
  ca: {
    label: "Canada",
    render: () => (
      <>
        <rect width="6" height="16" fill="#FF0000" />
        <rect x="6" width="12" height="16" fill="#FFFFFF" />
        <rect x="18" width="6" height="16" fill="#FF0000" />
        <path
          d="M12 4.5l0.55 1.4 1.5-0.2-0.7 1.3 1.2 0.9-1.4 0.5 0.4 1.5-1.4-0.6-0.15 1.5-0.15-1.5-1.4 0.6 0.4-1.5-1.4-0.5 1.2-0.9-0.7-1.3 1.5 0.2z"
          fill="#FF0000"
        />
      </>
    ),
  },
  be: {
    label: "Belgique",
    render: () => (
      <>
        <rect width="8" height="16" fill="#000000" />
        <rect x="8" width="8" height="16" fill="#FAE042" />
        <rect x="16" width="8" height="16" fill="#ED2939" />
      </>
    ),
  },
  ch: {
    label: "Suisse",
    render: () => (
      <>
        <rect width="24" height="16" fill="#FF0000" />
        <rect x="10.5" y="3.5" width="3" height="9" fill="#FFFFFF" />
        <rect x="7.5" y="6.5" width="9" height="3" fill="#FFFFFF" />
      </>
    ),
  },
  lu: {
    label: "Luxembourg",
    render: () => (
      <>
        <rect width="24" height="5.33" fill="#ED2939" />
        <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
        <rect y="10.67" width="24" height="5.33" fill="#00A1DE" />
      </>
    ),
  },
};

export function Flag({
  code,
  className,
}: {
  code: FlagCode;
  className?: string;
}) {
  const flag = flags[code];
  return (
    <svg
      role="img"
      aria-label={flag.label}
      viewBox="0 0 24 16"
      width={24}
      height={16}
      className={className}
      style={{ display: "inline-block", borderRadius: 2 }}
    >
      {flag.render()}
    </svg>
  );
}

export type { FlagCode };
