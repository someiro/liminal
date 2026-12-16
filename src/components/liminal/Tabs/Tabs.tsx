"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import styles from "./tabs.module.css";

type TabItem = {
  value: string;
  label: ReactNode;
  component: ReactNode | (() => ReactNode);
};

type TabsProps = {
  default: string;
  tabs: TabItem[];
  lazyMount?: boolean;
};

const renderTabContent = (content: TabItem["component"]): ReactNode => {
  if (typeof content !== "function") return content;

  const TabContent = content;
  return <TabContent />;
};

const Tabs = ({
  default: initialValue,
  tabs,
  lazyMount = false,
}: TabsProps) => {
  const [selectedValue, setSelectedValue] = useState(initialValue);
  const [mountedTabs, setMountedTabs] = useState(() => new Set([initialValue]));
  const tabsId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = (value: string) => {
    setSelectedValue(value);
    if (!lazyMount) return;

    setMountedTabs((currentTabs) => {
      if (currentTabs.has(value)) return currentTabs;
      return new Set(currentTabs).add(value);
    });
  };

  const focusTab = (index: number) => {
    if (tabs.length === 0) return;

    const nextIndex = (index + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];
    if (!nextTab) return;

    selectTab(nextTab.value);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(tabs.length - 1);
        break;
    }
  };

  return (
    <>
      <div className={styles.tabsContainer} role="tablist">
        {tabs.map((tab, index) => {
          const isSelected = tab.value === selectedValue;
          const tabId = `${tabsId}-tab-${index}`;
          const panelId = `${tabsId}-panel-${index}`;

          return (
            <button
              key={tab.value}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={isSelected ? styles.select : undefined}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className={styles.tabsItemContainer}>
        {tabs.map((tab, index) => (
          <div
            key={tab.value}
            id={`${tabsId}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${tabsId}-tab-${index}`}
            hidden={tab.value !== selectedValue}
            tabIndex={0}
          >
            {(!lazyMount || mountedTabs.has(tab.value)) &&
              renderTabContent(tab.component)}
          </div>
        ))}
      </div>
    </>
  );
};

export default Tabs;
