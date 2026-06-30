import { flexRender, RowData, Table } from '@tanstack/react-table';
import * as React from 'react';

import { TableBody, TableCell, TableRow } from '@/components/ui/table';

type TBodyProps<T extends RowData> = {
  isLoading?: boolean;
  table: Table<T>;
} & React.ComponentPropsWithoutRef<'div'>;

export default function TBody<T extends RowData>({
  isLoading = false,
  table,
  className,
  ...rest
}: TBodyProps<T>) {
  const rows = table.getRowModel().rows;

  return (
    <TableBody className={className} {...rest}>
      {isLoading && (
        <TableRow className='animate-pulse'>
          <TableCell
            colSpan={table.getAllColumns().length}
            className='text-center text-sm text-typo-normal-main'
          >
            <span>Loading data...</span>
          </TableCell>
        </TableRow>
      )}
      {rows.length === 0 && !isLoading ? (
        <TableRow className='animate-pulse'>
          <TableCell
            colSpan={table.getAllColumns().length}
            className='text-center text-sm text-typo-normal-main'
          >
            <span>Data not found</span>
          </TableCell>
        </TableRow>
      ) : (
        rows.map((row) => (
          <TableRow key={row.id} className='bg-white'>
            {row.getVisibleCells().map((cell) => (
              <TableCell
                key={cell.id}
                title={cell.getValue() as string}
                style={{
                  width:
                    cell.column.getSize() !== 0
                      ? cell.column.getSize()
                      : undefined,
                  maxWidth:
                    cell.column.getSize() !== 0
                      ? cell.column.getSize()
                      : undefined,
                }}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))
      )}
    </TableBody>
  );
}
