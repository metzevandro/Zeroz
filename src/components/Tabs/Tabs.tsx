import "./Tabs.scss";
import React, { useId } from "react";
import { TabsProps } from "./Tabs.types";
import { useTabs } from "./hooks/useTabs";
import { TabContent } from "./subcomponents/TabContent";

/**
 * `Tabs` renders a horizontal tab strip with animated sliding indicator
 * and a content panel for the active tab.
 *
 * The active tab indicator slides smoothly between tabs using CSS transitions
 * on an absolutely-positioned `<div>` whose `left` and `width` are derived
 * from the active button's bounding rect.
 *
 * When `widthFull` is `true`, each tab button stretches to fill an equal
 * share of the available width.
 *
 * @example
 * ```tsx
 * <Tabs
 *   tabs={[
 *     { label: "Overview", content: <Overview /> },
 *     { label: "Details",  content: <Details /> },
 *     { label: "History",  content: <History /> },
 *   ]}
 * />
 * ```
 */
const Tabs: React.FC<TabsProps> = ({ tabs, widthFull = false }) => {
  const { activeTab, indicatorStyle, tabItemGroupRef, setActiveTab } = useTabs({
    count: tabs.length,
  });

  const baseId = useId();
  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = `${baseId}-panel`;

  // WAI-ARIA tabs: arrows/Home/End move focus and selection (roving tabindex).
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key) || tabs.length === 0) return;
    event.preventDefault();
    let next = activeTab;
    if (event.key === "ArrowRight") next = (activeTab + 1) % tabs.length;
    if (event.key === "ArrowLeft")
      next = (activeTab - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    setActiveTab(next);
    tabItemGroupRef.current
      ?.querySelectorAll<HTMLElement>('[role="tab"]')
      [next]?.focus();
  };

  const tabButtonStyle = widthFull
    ? { width: `${100 / tabs.length}%` }
    : undefined;

  return (
    <div className="zz-tab-root">
      <div
        className="tab-item-group"
        ref={tabItemGroupRef}
        role="tablist"
        onKeyDown={handleKeyDown}
      >
        {tabs.map((tab, index) => (
          <button
            key={index}
            id={tabId(index)}
            type="button"
            tabIndex={index === activeTab ? 0 : -1}
            aria-controls={panelId}
            style={tabButtonStyle}
            className={`zz-tab-item ${index === activeTab ? "zz-tab-item-active" : ""}`}
            onClick={() => setActiveTab(index)}
            role="tab"
            aria-selected={index === activeTab}
          >
            {tab.label}
          </button>
        ))}

        <div
          className="tab-indicator"
          aria-hidden="true"
          style={{
            left: indicatorStyle.left,
            width: indicatorStyle.width,
          }}
        />
      </div>

      <div
        className="tab-content"
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(activeTab)}
      >
        {tabs[activeTab] && <TabContent content={tabs[activeTab].content} />}
      </div>
    </div>
  );
};

export default Tabs;
