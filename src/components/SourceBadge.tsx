/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ExternalLink, Database } from "lucide-react";

interface SourceBadgeProps {
  name: string;
  url: string;
  lastChecked?: string;
  className?: string;
}

export function SourceBadge({ name, url, lastChecked, className = "" }: SourceBadgeProps) {
  return (
    <div className={`inline-flex max-w-full min-w-0 flex-wrap items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-orange-400/85 backdrop-blur-xs bg-orange-950/20 px-2 py-1 rounded border border-orange-500/15 ${className}`}>
      <Database className="w-3 h-3 text-orange-500 flex-shrink-0" />
      <span>Source:</span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="min-w-0 break-words [overflow-wrap:anywhere] font-medium underline hover:text-orange-300 transition-colors focus:outline-hidden focus:ring-1 focus:ring-orange-500 inline-flex items-center gap-0.5"
      >
        {name}
        <ExternalLink className="w-2.5 h-2.5 inline flex-shrink-0" />
      </a>
      {lastChecked && (
        <span className="text-stone-500 font-mono text-[9px] lowercase pl-1 border-l border-stone-800">
          ver. {lastChecked}
        </span>
      )}
    </div>
  );
}
