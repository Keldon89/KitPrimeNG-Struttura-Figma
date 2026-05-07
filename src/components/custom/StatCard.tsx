import { Card } from '../index';
import { Tag } from '../index';
import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  severity?: 'success' | 'info' | 'warning' | 'danger';
  icon?: string;
  footer?: ReactNode;
}

/**
 * StatCard - Custom component for displaying statistics
 * Built using kit components: Card and Tag
 */
export function StatCard({ title, value, change, severity = 'info', icon, footer }: StatCardProps) {
  return (
    <Card className="shadow-sm">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-gray-600 mb-2">{title}</p>
          <h2 className="text-2xl font-bold">{value}</h2>
        </div>
        {icon && (
          <div className="p-3 rounded-lg bg-blue-50">
            <i className={`${icon} text-blue-500 text-xl`}></i>
          </div>
        )}
      </div>
      {change && (
        <div className="flex items-center gap-2">
          <Tag value={change} severity={severity} />
          <span className="text-sm text-gray-500">vs periodo precedente</span>
        </div>
      )}
      {footer && <div className="mt-3">{footer}</div>}
    </Card>
  );
}
