import { MoreHorizontal } from 'lucide-react';

interface DashboardCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  noPadding?: boolean;
  action?: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export default function DashboardCard({
  children,
  title,
  subtitle,
  className = '',
  noPadding = false,
  action,
  style,
  onClick,
}: DashboardCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white border border-[#F0F0F0] rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)]
        transition-all duration-300 ease-out
        hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] hover:-translate-y-1
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={style}
    >
      {(title || subtitle) && (
        <div className="flex items-center justify-between px-6 pt-5 pb-2">
          <div>
            {title && (
              <h3 className="text-base font-medium text-[#121212]">{title}</h3>
            )}
            {subtitle && (
              <p className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B] mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {action || (
            <button className="p-1 rounded-md hover:bg-[#F5F5F5] transition-colors text-[#6B6B6B]">
              <MoreHorizontal size={20} />
            </button>
          )}
        </div>
      )}
      <div className={noPadding ? '' : 'px-6 pb-6'}>
        {children}
      </div>
    </div>
  );
}
