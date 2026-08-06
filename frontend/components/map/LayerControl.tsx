
"use client";

interface Props {
  showCircuits: boolean;
  setShowCircuits: (value: boolean) => void;

  showNasa: boolean;
  setShowNasa: (value: boolean) => void;
}

import { useState } from "react";

export default function LayerControl({
  showCircuits,
  setShowCircuits,
  showNasa,
  setShowNasa,
}: Props) {

  const [open, setOpen] =
    useState(false);

  return (
    <>

      <button
        onClick={() => setOpen(!open)}
        className="
          absolute
          right-4
          top-4
          z-[1200]
          h-12
          w-12
          rounded-full
          bg-slate-900
          border
          border-slate-700
          text-xl
          shadow-xl
          hover:bg-slate-800
        "
      >
        🗂️
      </button>

      {open && (

        <div
          className="
            absolute
            right-4
            top-20
            z-[1200]
            w-60
            rounded-xl
            border
            border-slate-700
            bg-slate-900
            p-4
            text-white
            shadow-2xl
          "
        >

          <h3 className="mb-4 text-lg font-bold">
            Camadas
          </h3>

          <label className="mb-3 flex items-center justify-between">

            <span>🏁 Circuitos</span>

            <input
              type="checkbox"
              checked={showCircuits}
              onChange={(e) =>
                setShowCircuits(
                  e.target.checked
                )
              }
            />

          </label>

          <label className="flex items-center justify-between">

            <span>🛰️ Eventos NASA</span>

            <input
              type="checkbox"
              checked={showNasa}
              onChange={(e) =>
                setShowNasa(
                  e.target.checked
                )
              }
            />

          </label>

        </div>

      )}

    </>
  );
}