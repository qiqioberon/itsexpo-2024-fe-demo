'use client';

import { ColumnDef } from '@tanstack/react-table';

import StaticTable from '@/components/table/StaticTable';
import Typography from '@/components/Typography';

type InvoiceType = {
  invoice: string;
  paymentStatus: string;
  totalAmount: string;
  paymentMethod: string;
};

const invoices = [
  {
    invoice: 'INV001',
    paymentStatus: 'Paid',
    totalAmount: '$250.00',
    paymentMethod: 'Credit Card',
  },
  {
    invoice: 'INV002',
    paymentStatus: 'Pending',
    totalAmount: '$150.00',
    paymentMethod: 'PayPal',
  },
  {
    invoice: 'INV003',
    paymentStatus: 'Unpaid',
    totalAmount: '$350.00',
    paymentMethod: 'Bank Transfer',
  },
  {
    invoice: 'INV004',
    paymentStatus: 'Paid',
    totalAmount: '$450.00',
    paymentMethod: 'Credit Card',
  },
  {
    invoice: 'INV005',
    paymentStatus: 'Paid',
    totalAmount: '$550.00',
    paymentMethod: 'PayPal',
  },
  {
    invoice: 'INV006',
    paymentStatus: 'Pending',
    totalAmount: '$200.00',
    paymentMethod: 'Bank Transfer',
  },
  {
    invoice: 'INV007',
    paymentStatus: 'Unpaid',
    totalAmount: '$300.00',
    paymentMethod: 'Credit Card',
  },
];

export default function TableDemo() {
  const columnsStaticTable: ColumnDef<InvoiceType>[] = [
    {
      header: 'Invoice',
      accessorKey: 'invoice',
    },
    {
      header: 'Status',
      accessorKey: 'paymentStatus',
    },
    {
      header: 'Method',
      accessorKey: 'paymentMethod',
    },
    {
      header: 'Amount',
      accessorKey: 'totalAmount',
    },
  ];

  return (
    <section className='mx-auto my-24 flex w-10/12 flex-col gap-24'>
      <Typography variant='h2' weight='semibold'>
        Static Table
      </Typography>
      <StaticTable
        data={invoices}
        columns={columnsStaticTable}
        withFilter
        className='mt-4'
      />
    </section>
  );
}
