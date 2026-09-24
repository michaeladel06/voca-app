import React, { useState, useLayoutEffect, useEffect, useRef, useCallback } from 'react';
import './../references/styles.css'; // Or your local path to styles.css

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | string;
  hasPulse?: boolean;
  href?: string;
}

interface LiquidNavProps {
  items: NavItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  ariaLabel?: string;
}

export const LiquidNav: React.FC<LiquidNavProps> = ({
  items,
  activeId,
  onChange,
  className = '',
  ariaLabel = 'Main Navigation',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number } | null>(null);

  const updateIndicator = useCallback(() => {
    const activeEl = itemRefs.current.get(activeId);
    if (!activeEl) return;

    setIndicatorStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
    });
  }, [activeId]);

  // Synchronous DOM measurement prevents initial flicker
  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator, items]);

  // ResizeObserver guarantees perfectly accurate pill coordinates across zoom, window resize, and font loading
  useEffect(() => {
    updateIndicator();
    const track = containerRef.current;
    if (!track) return;

    const observer = new ResizeObserver(() => {
      updateIndicator();
    });

    observer.observe(track);
    items.forEach((item) => {
      const el = itemRefs.current.get(item.id);
      if (el) observer.observe(el);
    });

    window.addEventListener('resize', updateIndicator);

    // Fallback timer for custom web fonts (Plus Jakarta Sans / Inter) finishing load
    const fontTimer = setTimeout(updateIndicator, 120);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateIndicator);
      clearTimeout(fontTimer);
    };
  }, [updateIndicator, items]);

  return (
    <nav className={`liquid-glass-nav ${className}`} aria-label={ariaLabel}>
      <div className="liquid-nav-track" ref={containerRef}>
        {/* Physical sliding liquid indicator */}
        {indicatorStyle && (
          <div
            className="liquid-sliding-indicator"
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
            aria-hidden="true"
          />
        )}

        {/* Tab Items */}
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                if (el) itemRefs.current.set(item.id, el);
                else itemRefs.current.delete(item.id);
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`liquid-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onChange(item.id)}
            >
              <span className="liquid-icon-wrap">
                {item.icon}
                {item.hasPulse && <span className="liquid-pulse-dot" />}
              </span>

              <span className="liquid-nav-text">{item.label}</span>

              {item.badge !== undefined && item.badge !== null && (
                <span className={`liquid-count-badge ${isActive ? 'badge-active' : ''}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default LiquidNav;
