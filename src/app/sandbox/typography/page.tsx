import Typography from '@/components/Typography';

// variant === 'd1' && ['md:text-[112px]'],
// variant === 'd2' && ['md:text-[80px]'],
// variant === 'd3' && ['md:text-[60px]'],
// variant === 'h1' && ['md:text-[48px]'],
// variant === 'h2' && ['md:text-[36px]'],
// variant === 'h3' && ['md:text-[28px]'],
// variant === 'h4' && ['md:text-[24px]'],
// variant === 't1' && ['md:text-[22px]'],
// variant === 't2' && ['md:text-[16px]'],
// variant === 't3' && ['md:text-[12px]'],
// variant === 'b1' && ['md:text-[20px]'],
// variant === 'b2' && ['md:text-[18px]'],
// variant === 'b3' && ['md:text-[16px]'],
// variant === 'b4' && ['md:text-[14px]'],
// variant === 'b5' && ['md:text-[12px]'],
// variant === 'l1' && ['md:text-[18px]'],
// variant === 'l2' && ['md:text-[16px]'],
// variant === 'l3' && ['md:text-[14px]'],

export default function Page() {
  return (
    <>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            D1
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='d1' weight='bold' font='Helvetica'>
            D1 Bold
          </Typography>
          <Typography as='h1' variant='d1' weight='medium' font='Helvetica'>
            D1 Medium
          </Typography>
          <Typography as='h1' variant='d1' weight='regular' font='Helvetica'>
            D1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            D2
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='d2' weight='bold' font='Helvetica'>
            D2 Bold
          </Typography>
          <Typography as='h1' variant='d2' weight='medium' font='Helvetica'>
            D2 Medium
          </Typography>
          <Typography as='h1' variant='d2' weight='regular' font='Helvetica'>
            D2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            D3
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='d3' weight='bold' font='Helvetica'>
            D3 Bold
          </Typography>
          <Typography as='h1' variant='d3' weight='medium' font='Helvetica'>
            D3 Medium
          </Typography>
          <Typography as='h1' variant='d3' weight='regular' font='Helvetica'>
            D3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            H1
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='h1' weight='bold' font='Helvetica'>
            H1 Bold
          </Typography>
          <Typography as='h1' variant='h1' weight='medium' font='Helvetica'>
            H1 Medium
          </Typography>
          <Typography as='h1' variant='h1' weight='regular' font='Helvetica'>
            H1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            H2
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='h2' weight='bold' font='Helvetica'>
            H2 Bold
          </Typography>
          <Typography as='h1' variant='h2' weight='medium' font='Helvetica'>
            H2 Medium
          </Typography>
          <Typography as='h1' variant='h2' weight='regular' font='Helvetica'>
            H2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            H3
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='h3' weight='bold' font='Helvetica'>
            H3 Bold
          </Typography>
          <Typography as='h1' variant='h3' weight='medium' font='Helvetica'>
            H3 Medium
          </Typography>
          <Typography as='h1' variant='h3' weight='regular' font='Helvetica'>
            H3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            H4
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='h4' weight='bold' font='Helvetica'>
            H4 Bold
          </Typography>
          <Typography as='h1' variant='h4' weight='medium' font='Helvetica'>
            H4 Medium
          </Typography>
          <Typography as='h1' variant='h4' weight='regular' font='Helvetica'>
            H4 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            T1
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='t1' weight='bold' font='Helvetica'>
            T1 Bold
          </Typography>
          <Typography as='h1' variant='t1' weight='medium' font='Helvetica'>
            T1 Medium
          </Typography>
          <Typography as='h1' variant='t1' weight='regular' font='Helvetica'>
            T1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            T2
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='t2' weight='bold' font='Helvetica'>
            T2 Bold
          </Typography>
          <Typography as='h1' variant='t2' weight='medium' font='Helvetica'>
            T2 Medium
          </Typography>
          <Typography as='h1' variant='t2' weight='regular' font='Helvetica'>
            T2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            T3
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='t3' weight='bold' font='Helvetica'>
            T3 Bold
          </Typography>
          <Typography as='h1' variant='t3' weight='medium' font='Helvetica'>
            T3 Medium
          </Typography>
          <Typography as='h1' variant='t3' weight='regular' font='Helvetica'>
            T3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            B1
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='b1' weight='bold' font='Helvetica'>
            B1 Bold
          </Typography>
          <Typography as='h1' variant='b1' weight='medium' font='Helvetica'>
            B1 Medium
          </Typography>
          <Typography as='h1' variant='b1' weight='regular' font='Helvetica'>
            B1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            B2
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='b2' weight='bold' font='Helvetica'>
            B2 Bold
          </Typography>
          <Typography as='h1' variant='b2' weight='medium' font='Helvetica'>
            B2 Medium
          </Typography>
          <Typography as='h1' variant='b2' weight='regular' font='Helvetica'>
            B2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            B3
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='b3' weight='bold' font='Helvetica'>
            B3 Bold
          </Typography>
          <Typography as='h1' variant='b3' weight='medium' font='Helvetica'>
            B3 Medium
          </Typography>
          <Typography as='h1' variant='b3' weight='regular' font='Helvetica'>
            B3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            B4
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='b4' weight='bold' font='Helvetica'>
            B4 Bold
          </Typography>
          <Typography as='h1' variant='b4' weight='medium' font='Helvetica'>
            B4 Medium
          </Typography>
          <Typography as='h1' variant='b4' weight='regular' font='Helvetica'>
            B4 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            B5
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='b5' weight='bold' font='Helvetica'>
            B5 Bold
          </Typography>
          <Typography as='h1' variant='b5' weight='medium' font='Helvetica'>
            B5 Medium
          </Typography>
          <Typography as='h1' variant='b5' weight='regular' font='Helvetica'>
            B5 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            L1
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='l1' weight='bold' font='Helvetica'>
            L1 Bold
          </Typography>
          <Typography as='h1' variant='l1' weight='medium' font='Helvetica'>
            L1 Medium
          </Typography>
          <Typography as='h1' variant='l1' weight='regular' font='Helvetica'>
            L1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            L2
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='l2' weight='bold' font='Helvetica'>
            L2 Bold
          </Typography>
          <Typography as='h1' variant='l2' weight='medium' font='Helvetica'>
            L2 Medium
          </Typography>
          <Typography as='h1' variant='l2' weight='regular' font='Helvetica'>
            L2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica'
            className='text-center text-white'
          >
            L3
          </Typography>
        </div>
        <div className=''>
          <Typography as='h1' variant='l3' weight='bold' font='Helvetica'>
            L3 Bold
          </Typography>
          <Typography as='h1' variant='l3' weight='medium' font='Helvetica'>
            L3 Medium
          </Typography>
          <Typography as='h1' variant='l3' weight='regular' font='Helvetica'>
            L3 Regular
          </Typography>
        </div>
      </div>

      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            D1
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='d1'
            weight='bold'
            font='Helvetica-Bubble'
          >
            D1 Bold
          </Typography>
          <Typography
            as='h1'
            variant='d1'
            weight='medium'
            font='Helvetica-Bubble'
          >
            D1 Medium
          </Typography>
          <Typography
            as='h1'
            variant='d1'
            weight='regular'
            font='Helvetica-Bubble'
          >
            D1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            D2
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='d2'
            weight='bold'
            font='Helvetica-Bubble'
          >
            D2 Bold
          </Typography>
          <Typography
            as='h1'
            variant='d2'
            weight='medium'
            font='Helvetica-Bubble'
          >
            D2 Medium
          </Typography>
          <Typography
            as='h1'
            variant='d2'
            weight='regular'
            font='Helvetica-Bubble'
          >
            D2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            D3
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='d3'
            weight='bold'
            font='Helvetica-Bubble'
          >
            D3 Bold
          </Typography>
          <Typography
            as='h1'
            variant='d3'
            weight='medium'
            font='Helvetica-Bubble'
          >
            D3 Medium
          </Typography>
          <Typography
            as='h1'
            variant='d3'
            weight='regular'
            font='Helvetica-Bubble'
          >
            D3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            H1
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
          >
            H1 Bold
          </Typography>
          <Typography
            as='h1'
            variant='h1'
            weight='medium'
            font='Helvetica-Bubble'
          >
            H1 Medium
          </Typography>
          <Typography
            as='h1'
            variant='h1'
            weight='regular'
            font='Helvetica-Bubble'
          >
            H1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            H2
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='h2'
            weight='bold'
            font='Helvetica-Bubble'
          >
            H2 Bold
          </Typography>
          <Typography
            as='h1'
            variant='h2'
            weight='medium'
            font='Helvetica-Bubble'
          >
            H2 Medium
          </Typography>
          <Typography
            as='h1'
            variant='h2'
            weight='regular'
            font='Helvetica-Bubble'
          >
            H2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            H3
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='h3'
            weight='bold'
            font='Helvetica-Bubble'
          >
            H3 Bold
          </Typography>
          <Typography
            as='h1'
            variant='h3'
            weight='medium'
            font='Helvetica-Bubble'
          >
            H3 Medium
          </Typography>
          <Typography
            as='h1'
            variant='h3'
            weight='regular'
            font='Helvetica-Bubble'
          >
            H3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            H4
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='h4'
            weight='bold'
            font='Helvetica-Bubble'
          >
            H4 Bold
          </Typography>
          <Typography
            as='h1'
            variant='h4'
            weight='medium'
            font='Helvetica-Bubble'
          >
            H4 Medium
          </Typography>
          <Typography
            as='h1'
            variant='h4'
            weight='regular'
            font='Helvetica-Bubble'
          >
            H4 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            T1
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='t1'
            weight='bold'
            font='Helvetica-Bubble'
          >
            T1 Bold
          </Typography>
          <Typography
            as='h1'
            variant='t1'
            weight='medium'
            font='Helvetica-Bubble'
          >
            T1 Medium
          </Typography>
          <Typography
            as='h1'
            variant='t1'
            weight='regular'
            font='Helvetica-Bubble'
          >
            T1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            T2
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='t2'
            weight='bold'
            font='Helvetica-Bubble'
          >
            T2 Bold
          </Typography>
          <Typography
            as='h1'
            variant='t2'
            weight='medium'
            font='Helvetica-Bubble'
          >
            T2 Medium
          </Typography>
          <Typography
            as='h1'
            variant='t2'
            weight='regular'
            font='Helvetica-Bubble'
          >
            T2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            T3
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='t3'
            weight='bold'
            font='Helvetica-Bubble'
          >
            T3 Bold
          </Typography>
          <Typography
            as='h1'
            variant='t3'
            weight='medium'
            font='Helvetica-Bubble'
          >
            T3 Medium
          </Typography>
          <Typography
            as='h1'
            variant='t3'
            weight='regular'
            font='Helvetica-Bubble'
          >
            T3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            B1
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='b1'
            weight='bold'
            font='Helvetica-Bubble'
          >
            B1 Bold
          </Typography>
          <Typography
            as='h1'
            variant='b1'
            weight='medium'
            font='Helvetica-Bubble'
          >
            B1 Medium
          </Typography>
          <Typography
            as='h1'
            variant='b1'
            weight='regular'
            font='Helvetica-Bubble'
          >
            B1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            B2
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='b2'
            weight='bold'
            font='Helvetica-Bubble'
          >
            B2 Bold
          </Typography>
          <Typography
            as='h1'
            variant='b2'
            weight='medium'
            font='Helvetica-Bubble'
          >
            B2 Medium
          </Typography>
          <Typography
            as='h1'
            variant='b2'
            weight='regular'
            font='Helvetica-Bubble'
          >
            B2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            B3
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='b3'
            weight='bold'
            font='Helvetica-Bubble'
          >
            B3 Bold
          </Typography>
          <Typography
            as='h1'
            variant='b3'
            weight='medium'
            font='Helvetica-Bubble'
          >
            B3 Medium
          </Typography>
          <Typography
            as='h1'
            variant='b3'
            weight='regular'
            font='Helvetica-Bubble'
          >
            B3 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            B4
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='b4'
            weight='bold'
            font='Helvetica-Bubble'
          >
            B4 Bold
          </Typography>
          <Typography
            as='h1'
            variant='b4'
            weight='medium'
            font='Helvetica-Bubble'
          >
            B4 Medium
          </Typography>
          <Typography
            as='h1'
            variant='b4'
            weight='regular'
            font='Helvetica-Bubble'
          >
            B4 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            B5
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='b5'
            weight='bold'
            font='Helvetica-Bubble'
          >
            B5 Bold
          </Typography>
          <Typography
            as='h1'
            variant='b5'
            weight='medium'
            font='Helvetica-Bubble'
          >
            B5 Medium
          </Typography>
          <Typography
            as='h1'
            variant='b5'
            weight='regular'
            font='Helvetica-Bubble'
          >
            B5 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            L1
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='l1'
            weight='bold'
            font='Helvetica-Bubble'
          >
            L1 Bold
          </Typography>
          <Typography
            as='h1'
            variant='l1'
            weight='medium'
            font='Helvetica-Bubble'
          >
            L1 Medium
          </Typography>
          <Typography
            as='h1'
            variant='l1'
            weight='regular'
            font='Helvetica-Bubble'
          >
            L1 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            L2
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='l2'
            weight='bold'
            font='Helvetica-Bubble'
          >
            L2 Bold
          </Typography>
          <Typography
            as='h1'
            variant='l2'
            weight='medium'
            font='Helvetica-Bubble'
          >
            L2 Medium
          </Typography>
          <Typography
            as='h1'
            variant='l2'
            weight='regular'
            font='Helvetica-Bubble'
          >
            L2 Regular
          </Typography>
        </div>
      </div>
      <div className='flex flex-col gap-10 px-10 py-10'>
        <div className='w-40 rounded-lg border-2 border-white bg-black'>
          <Typography
            as='h1'
            variant='h1'
            weight='bold'
            font='Helvetica-Bubble'
            className='text-center text-white'
          >
            L3
          </Typography>
        </div>
        <div className=''>
          <Typography
            as='h1'
            variant='l3'
            weight='bold'
            font='Helvetica-Bubble'
          >
            L3 Bold
          </Typography>
          <Typography
            as='h1'
            variant='l3'
            weight='medium'
            font='Helvetica-Bubble'
          >
            L3 Medium
          </Typography>
          <Typography
            as='h1'
            variant='l3'
            weight='regular'
            font='Helvetica-Bubble'
          >
            L3 Regular
          </Typography>
        </div>
      </div>
    </>
  );
}
