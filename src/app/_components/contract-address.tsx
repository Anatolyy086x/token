"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface ContractAddressProps {
  address: string;
  label?: string;
  className?: string;
  showFullAddress?: boolean;
}

export function ContractAddress({
  address,
  label = "Contract Address",
  className,
  showFullAddress = false,
}: ContractAddressProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy address:", err);
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <span className="text-sm font-medium text-muted-foreground text-center">
          {label}
        </span>
      )}
      <div className="flex items-center gap-2 rounded-lg border bg-card p-3">
        <code className="flex-1 font-mono text-sm text-card-foreground">
          {address}
        </code>
        <Button
          variant="ghost"
          size="icon"
          onClick={copyToClipboard}
          className={cn(
            "h-8 w-8 shrink-0 transition-all duration-300 ease-in-out",
            copied
              ? "bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-900/50"
              : "hover:bg-accent"
          )}
          title={copied ? "Copied!" : "Copy address"}
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-600 dark:text-green-400 transition-colors duration-300" />
          ) : (
            <Copy className="h-4 w-4 transition-colors duration-300" />
          )}
        </Button>
      </div>
    </div>
  );
}
