"use client";

import { Treadmill } from "ldrs/react";
import 'ldrs/react/Treadmill.css'

export default function MarketingLoading() {
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center">
      <Treadmill size="45" speed="1.75" color="var(--primary)" />
    </div>
  );
}

