"use client";
import { Printer } from "lucide-react";
export default function PrintButton() {
  return (
    <button onClick={() => window.print()} className="btn-gold flex items-center gap-2 rounded-full px-6 py-3 font-bold">
      <Printer size={18} /> Print / Save as PDF
    </button>
  );
}
