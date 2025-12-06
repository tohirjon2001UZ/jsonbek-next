"use client";

import React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const OPTIONS = ["comedy", "romance", "adventure", "drama"];

export default function ClientSelect({ currentStyle }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function onChange(value) {
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    params.set("style", value);
    const href = `${pathname}?${params.toString()}`;
   
    router.push(href);
  }

  return (
    <div className="flex items-center">
      <label className="sr-only">Style</label>
      <Select onValueChange={onChange} defaultValue={currentStyle}>
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Select style..." />
        </SelectTrigger>
        <SelectContent>
          {OPTIONS.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt[0].toUpperCase() + opt.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
