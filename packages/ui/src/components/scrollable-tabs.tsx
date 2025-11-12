"use client";

import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TabData {
  id: number | string;
  label: string;
}

interface ScrollableTabsProps {
  tabs: TabData[];
  activeTab: number | string | null;
  onTabChange: (id: number | string) => void;
  className?: string;
  buttonClassName?: string;
}

export const ScrollableTabs: React.FC<ScrollableTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className = "",
  buttonClassName = "",
}) => {
  const tabContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(false);

  const checkScroll = () => {
    if (tabContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabContainerRef.current;
      setShowLeftScroll(scrollLeft > 0);
      setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [tabs]);

  const scroll = (direction: "left" | "right") => {
    if (tabContainerRef.current) {
      const scrollAmount = 200;
      const newScrollLeft =
        direction === "left"
          ? tabContainerRef.current.scrollLeft - scrollAmount
          : tabContainerRef.current.scrollLeft + scrollAmount;

      tabContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`relative ${className}  py-2`}>
      {showLeftScroll && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-0 z-20 w-12 bg-gradient-to-r from-white to-transparent flex items-center justify-start pl-1 hover:pl-0 transition-all group"
          aria-label="Scroll left"
        >
          <div className="bg-gray-800 text-white rounded-full p-1 opacity-60 group-hover:opacity-100 transition-opacity">
            <ChevronLeft className="w-4 h-4" />
          </div>
        </button>
      )}

      <div
        ref={tabContainerRef}
        onScroll={checkScroll}
        className="flex gap-8 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative pb-2.5 text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
              activeTab === tab.id
                ? "text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            } ${buttonClassName}`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {showRightScroll && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-0 z-20 w-12 bg-gradient-to-l from-white to-transparent flex items-center justify-end pr-1 hover:pr-0 transition-all group"
          aria-label="Scroll right"
        >
          <div className="bg-gray-800 text-white rounded-full p-1 opacity-60 group-hover:opacity-100 transition-opacity">
            <ChevronRight className="w-4 h-4" />
          </div>
        </button>
      )}
    </div>
  );
};