"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-mg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-mg-teal-dark"
    >
      Print / save as PDF
    </button>
  );
}
