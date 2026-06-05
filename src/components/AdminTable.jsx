export default function AdminTable({ columns, rows, onEdit, onDelete }) {
  return (
    <div className="card overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left text-gray-600">
          <tr>
            {columns.map(c => <th key={c.key} className="px-4 py-3 font-medium">{c.label}</th>)}
            {(onEdit || onDelete) && <th className="px-4 py-3"></th>}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={columns.length + 1} className="px-4 py-6 text-center text-gray-400">No entries</td></tr>
          )}
          {rows.map((r, i) => (
            <tr key={r._id || r.id || i} className="border-t border-gray-100 hover:bg-gray-50">
              {columns.map(c => <td key={c.key} className="px-4 py-3">{c.render ? c.render(r) : r[c.key]}</td>)}
              {(onEdit || onDelete) && (
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  {onEdit && <button onClick={() => onEdit(r)} className="text-primary hover:underline mr-3">Edit</button>}
                  {onDelete && <button onClick={() => onDelete(r)} className="text-danger hover:underline">Delete</button>}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
