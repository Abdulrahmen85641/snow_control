import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  message: string;
  hint?: string;
}

export default function EmptyState({ icon, message, hint }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
      {icon && <div className="text-[#D0D0D0] mb-3">{icon}</div>}
      <p className="text-sm font-medium text-[#A0A0A0]">{message}</p>
      {hint && <p className="text-xs text-[#C0C0C0] mt-1">{hint}</p>}
    </div>
  );
}
