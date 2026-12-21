// ScrollStackItem: één kaart in de stapel. De class 'scroll-stack-card' is de haak
// waarmee ScrollStack de kaarten terugvindt.
import type { ReactNode } from 'react';

type ScrollStackItemProps = {
  children: ReactNode;
  itemClassName?: string;
};

function ScrollStackItem({ children, itemClassName = '' }: ScrollStackItemProps) {
  return <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>;
}

export default ScrollStackItem;
