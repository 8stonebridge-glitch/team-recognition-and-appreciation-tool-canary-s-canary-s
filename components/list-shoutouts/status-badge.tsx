import React from 'react';
import { Badge } from '@aes/ui';

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status to display within the badge.
   */
  status: string;
}

/**
 * StatusBadge component displays a status within a styled badge.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns A Badge component displaying the given status.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return <Badge>{status}</Badge>;
};

export default StatusBadge;
