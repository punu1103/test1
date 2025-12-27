
import React, { useRef } from 'react';
import { Search, FileSpreadsheet, Plus } from 'lucide-react';
import { importExcel,getComplienceAct } from '../api/complienceApi';
import { useDispatch } from 'react-redux';

export default function Toolbar({ searchTerm, onSearchChange, onAdd }) {
  const excelInputRef = useRef(null);
  const dispatch = useDispatch()

  const onImportExcel = async (e) => {
    console.log("EVENT:", e);
  const file = e.target.files?.[0];


  console.log("Files::",file)
  if (!file) return;

  try {
    // 1️⃣ Dispatch import excel
    const result = await dispatch(importExcel(file))//.unwrap();

    console.log("Excel imported:", result);

    // 2️⃣ Dispatch second API after success
    dispatch(getComplienceAct());

  } catch (err) {
    console.error("Import failed:", err);
  }

  // reset input so same file can be uploaded again
  e.target.value = "";
};

  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 xl:mt-2 mb-8">
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <input type="file" ref={excelInputRef} className="hidden" accept=".xlsx, .xls, .csv" onChange={onImportExcel} />

      <button
        onClick={() => excelInputRef.current?.click()}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-5 py-2 rounded-lg font-bold shadow-sm transition-all"
      >
        <FileSpreadsheet className="w-5 h-5 text-emerald-600" /> Import Excel
      </button>

      <button
        onClick={onAdd}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-bold shadow-sm transition-all"
      >
        <Plus className="w-5 h-5" /> Add Row
      </button>
    </div>
  );
}
