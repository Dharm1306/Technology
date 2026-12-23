import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import Pagination from '../common/Pagination';
import EmptyState from '../common/EmptyState';
import Loader from '../common/Loader';

const AdminTable = ({
  columns = [],
  rows = [],
  loading = false,
  pagination = null,
  onPageChange,
  onEdit,
  onDelete,
  renderActions,
  search = '',
  onSearchChange,
  searchPlaceholder = 'Search records...',
  emptyTitle = 'No records found',
}) => (
  <div className="space-y-4">
    {onSearchChange ? (
      <div className="flex items-center justify-between gap-4">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="admin-input max-w-sm"
        />
      </div>
    ) : null}

    {loading ? (
      <Loader />
    ) : rows.length === 0 ? (
      <EmptyState title={emptyTitle} />
    ) : (
      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E4E4E7] bg-[#FAFAFA] text-[10px] font-accent uppercase tracking-[0.14em] text-[#52525B]">
                {columns.map((col) => (
                  <th key={col.key} className="py-3.5 px-4 font-semibold whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
                {onEdit || onDelete || renderActions ? (
                  <th className="py-3.5 px-4 text-right font-semibold whitespace-nowrap">
                    Actions
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {rows.map((row) => (
                <tr key={row._id || row.id} className="hover:bg-[#FAFAFA] transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="py-3.5 px-4 text-[#09090B] align-middle">
                      {col.render ? col.render(row) : row[col.key] ?? '—'}
                    </td>
                  ))}
                  {onEdit || onDelete || renderActions ? (
                    <td className="py-3.5 px-4 text-right align-middle whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {renderActions ? renderActions(row) : null}
                        {onEdit ? (
                          <button
                            type="button"
                            onClick={() => onEdit(row)}
                            className="p-2 rounded-lg border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#09090B] hover:border-[#09090B] transition-colors"
                            aria-label="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                        ) : null}
                        {onDelete ? (
                          <button
                            type="button"
                            onClick={() => onDelete(row)}
                            className="p-2 rounded-lg border border-[#E4E4E7] bg-white text-[#52525B] hover:text-red-600 hover:border-red-300 transition-colors"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        ) : null}
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}

    {pagination && onPageChange ? (
      <Pagination pagination={pagination} onPageChange={onPageChange} />
    ) : null}
  </div>
);

export default AdminTable;
