import React, { useState } from 'react';
import StatusBadge from './StatusBadge.jsx';
import { Paperclip, Edit2 } from 'lucide-react';
import EditModal from './EditModal.jsx';

function TypeBadge({ type }) {
  const isImage = type?.startsWith('image/');
  const isPdf = type === 'application/pdf' || type?.endsWith('/pdf');
  const isExcel =
    /sheet|excel|spreadsheetml/.test(type) ||
    /\.xlsx$|\.xls$|\.csv$/i.test(type || '');

  const base =
    'text-[10px] px-1.5 py-0.5 rounded border font-black uppercase';

  if (isImage)
    return (
      <span className={`${base} bg-indigo-50 text-indigo-700 border-indigo-100`}>
        Image
      </span>
    );
  if (isPdf)
    return (
      <span className={`${base} bg-rose-50 text-rose-700 border-rose-100`}>
        PDF
      </span>
    );
  if (isExcel)
    return (
      <span className={`${base} bg-emerald-50 text-emerald-700 border-emerald-100`}>
        Excel
      </span>
    );

  return (
    <span className={`${base} bg-slate-100 text-slate-700 border-slate-200`}>
      File
    </span>
  );
}

const getEmptyForm = () => ({
  actRule: '',
  requirement: '',
  status: 'Pending',
  evidences: [],
  dueDate: '',
  actionPlan: '',
  frequency: 'Monthly',
  nextReview: ''
});

export default function RecordsTable({ data = [], onEdit,onDelete }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState(getEmptyForm());
console.log("What is the data:",data)
  const openModal = (item) => {
    setEditingItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData(getEmptyForm());
  };

  const handleSave = () => {
    onEdit({ ...formData, id: editingItem.id });
    closeModal();
  };

  const grouped = {};
  data.forEach((item) => {
    const key = item.act || '—';
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(item);
  });

  const groupEntries = Object.entries(grouped);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px] text-left border-collapse">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-3 text-xs font-bold">Act</th>
              <th className="px-6 py-3 text-xs font-bold">Requirement</th>
              <th className="px-6 py-3 text-xs font-bold">Status</th>
              <th className="px-6 py-3 text-xs font-bold hidden sm:table-cell">
                Evidence
              </th>
              <th className="px-6 py-3 text-xs font-bold">Due Date</th>
              <th className="px-6 py-3 text-xs font-bold hidden sm:table-cell">
                Action Plan
              </th>
              <th className="px-6 py-3 text-xs font-bold">Frequency</th>
              <th className="px-6 py-3 text-xs font-bold">Next Review</th>
              <th className="px-6 py-3 text-xs font-bold text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {groupEntries.map(([act, rows]) =>
              rows.map((item, index) => (
                <tr key={item._id} className="hover:bg-slate-50">
                  {index === 0 && (
                    <td
                      rowSpan={rows.length}
                      className="px-6 py-3 font-bold border-r"
                    >
                      {act}
                    </td>
                  )}

                  <td className="px-6 py-3">{item.c_Requirement}</td>
                  <td className="px-6 py-3">
                    <StatusBadge status={item.c_status} />
                  </td>

                  <td className="px-6 py-3 hidden sm:table-cell">
                    {item.evidences?.length ? (
                      item.evidences.map((ev, i) => (
                        <div key={i} className="flex gap-1 items-center">
                          <TypeBadge type={ev.fileType} />
                           <a
          href={`http://localhost:3000${ev.filePath}`} // Open uploaded file
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-slate-800 truncate max-w-[220px] hover:underline"
        >
          {ev.filename || ev.name}
        </a>
                        </div>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Paperclip className="w-3 h-3" /> No file
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-3">{item.start_Date}</td>
                  <td className="px-6 py-3 hidden sm:table-cell">
                    {item.action_Plan || '—'}
                  </td>
                  <td className="px-6 py-3">{item.m_Frequency}</td>
                  <td className="px-6 py-3 font-bold">{item.due_Date}</td>

                  <td className="px-6 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openModal(item)}
                      className="px-3 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-600 hover:text-white rounded"
                    >
                      <Edit2 className="w-4 h-4 inline mr-1" />
                      Edit
                    </button>
                    <button
    type="button"
    onClick={() => onDelete(item)}
    className="px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white rounded"
  >
    Delete
  </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ MODAL RENDERED ONCE */}
      <EditModal
        isOpen={isModalOpen}
        formData={formData}
        onChange={setFormData}
        onClose={closeModal}
        onSave={handleSave}
      />
    </div>
  );
}
