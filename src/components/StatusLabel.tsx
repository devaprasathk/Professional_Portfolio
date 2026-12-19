interface StatusLabelProps {
  label: string;
  tone?: 'olive' | 'terracotta' | 'neutral';
}

export function StatusLabel({ label, tone = 'neutral' }: StatusLabelProps) {
  return <span className={`status-label tone-${tone}`}>{label}</span>;
}
