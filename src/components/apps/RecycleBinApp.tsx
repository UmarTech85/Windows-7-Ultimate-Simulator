import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';

export const RecycleBinApp: React.FC = () => (
  <section aria-label="Recycle Bin" className="flex h-full min-h-0 flex-col bg-white text-[12px] text-[#1b2d42]">
    <nav aria-label="Folder navigation" className="flex items-center gap-2 border-b border-[#c3d5e4] bg-gradient-to-b from-[#f9fbfd] to-[#e7eff6] px-3 py-2">
      <div className="flex shrink-0 items-center gap-1">
        <button aria-label="Go back" className="flex size-7 cursor-not-allowed items-center justify-center rounded-full border border-[#c5d3df] bg-white/80 text-[#9aa9b7]" disabled>
          <ArrowLeft className="size-4" />
        </button>
        <button aria-label="Go forward" className="flex size-7 cursor-not-allowed items-center justify-center rounded-full border border-[#c5d3df] bg-white/80 text-[#9aa9b7]" disabled>
          <ArrowRight className="size-4" />
        </button>
      </div>

      <div className="flex h-7 min-w-0 flex-1 items-center gap-2 rounded-sm border border-[#9bb7cf] bg-white px-2 shadow-inner">
        <Trash2 aria-hidden="true" className="size-4 shrink-0 text-[#3478ad]" />
        <span className="truncate font-medium">Recycle Bin</span>
        <ChevronRight aria-hidden="true" className="ml-auto size-3 shrink-0 text-[#91a4b4]" />
      </div>

      <label className="flex h-7 w-28 shrink-0 items-center gap-1.5 rounded-sm border border-[#b7c8d7] bg-white px-2 text-[#98a5b1] sm:w-36">
        <Search aria-hidden="true" className="size-3.5 shrink-0" />
        <input aria-label="Search the Recycle Bin" className="min-w-0 flex-1 bg-transparent text-[11px] outline-none placeholder:text-[#98a5b1]" placeholder="Search" disabled />
      </label>
    </nav>

    <div role="toolbar" aria-label="Recycle Bin actions" className="flex min-h-10 items-center gap-1 border-b border-[#d0dce6] bg-gradient-to-b from-white to-[#f0f5f9] px-2 py-1.5">
      <button className="flex h-7 cursor-not-allowed items-center gap-1 rounded-sm px-2 text-[#71869a]" disabled>
        Organize <ChevronDown aria-hidden="true" className="size-3" />
      </button>
      <span aria-hidden="true" className="mx-1 h-5 w-px bg-[#cbd8e3]" />
      <button className="flex h-7 cursor-not-allowed items-center gap-1.5 rounded-sm px-2 text-[#9aa9b5]" disabled>
        <RotateCcw aria-hidden="true" className="size-3.5" />
        <span className="hidden sm:inline">Restore all items</span>
        <span className="sm:hidden">Restore</span>
      </button>
      <button className="ml-auto flex h-7 cursor-not-allowed items-center gap-1.5 rounded-sm px-2 text-[#9aa9b5]" disabled>
        <Trash2 aria-hidden="true" className="size-3.5" />
        <span className="hidden sm:inline">Empty Recycle Bin</span>
        <span className="sm:hidden">Empty</span>
      </button>
    </div>

    <div className="flex min-h-8 items-center border-b border-[#e0e7ed] bg-[#fbfcfd] px-3 text-[11px] text-[#607386]">
      <span className="w-[42%]">Name</span>
      <span className="hidden flex-1 sm:inline">Original location</span>
      <span className="hidden w-28 text-right sm:inline">Date deleted</span>
      <span className="w-[28%] text-right sm:hidden">Original location</span>
      <span className="hidden w-16 text-right md:inline">Size</span>
    </div>

    <main className="flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-8 text-center">
      <div aria-hidden="true" className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-[#d5e5f1] bg-gradient-to-b from-[#f8fcff] to-[#e1eff9] shadow-[inset_0_1px_0_white,0_2px_5px_rgba(37,75,108,0.08)]">
        <Trash2 className="size-8 text-[#5b91bc]" strokeWidth={1.5} />
      </div>
      <h2 className="text-[15px] font-semibold text-[#294761]">This folder is empty</h2>
      <p className="mt-1.5 max-w-[280px] text-[12px] leading-relaxed text-[#71869a]">
        There are no items in the simulated bin right now. Real files on your device are never accessed or changed.
      </p>
    </main>

    <footer aria-label="Recycle Bin status" className="flex min-h-7 items-center justify-between border-t border-[#d8e2ea] bg-[#f5f8fa] px-3 text-[11px] text-[#65798b]">
      <span>0 items</span>
      <span>0 bytes</span>
    </footer>
  </section>
);
