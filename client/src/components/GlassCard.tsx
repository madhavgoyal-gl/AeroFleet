import { Card, type CardProps } from '@mui/material';
import { motion } from 'framer-motion';
import type { ComponentType } from 'react';

// framer-motion's event handler types clash with React's native DOM event
// handlers on the underlying MUI Card (onAnimationStart etc.), so the
// wrapped component is typed loosely here and CardProps is still enforced
// on GlassCard's own public props below.
const MotionCard = motion(Card) as ComponentType<Record<string, unknown>>;

// Signature card surface used across dashboards: glass panel, hairline
// border, subtle rise-in on mount and lift on hover.
export default function GlassCard({ children, sx, ...rest }: CardProps) {
  return (
    <MotionCard
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      elevation={0}
      sx={{ p: 3, ...sx }}
      {...rest}
    >
      {children}
    </MotionCard>
  );
}
