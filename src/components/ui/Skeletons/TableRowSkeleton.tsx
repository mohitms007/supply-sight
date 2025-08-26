export const TableRowSkeleton = () => (
  <tr>
    {Array.from({ length: 6 }).map((_, i) => (
      <td key={i} className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
      </td>
    ))}
  </tr>
);
