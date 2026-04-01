import React from 'react';
import { Badge, Card, CardHeader, CardContent } from '@aes/ui';

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status to display on the badge.
   */
  status: 'pending' | 'approved' | 'rejected';

  /**
   * Optional title for the card.
   */
  title?: string;
}

/**
 * StatusBadge component for displaying the status of a shoutout.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns A JSX element representing the status badge.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, title }) => {
  return (
    <Card>
      {title && <CardHeader>{title}</CardHeader>}
      <CardContent>
        <Badge>{status}</Badge>
      </CardContent>
    </Card>
  );
};

export default StatusBadge;
