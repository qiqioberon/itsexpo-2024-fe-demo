import Input from '@/components/form/Input';
import Typography from '@/components/Typography';

export default function NamaBand() {
  return (
    <div className='flex h-full flex-col gap-10'>
      <Typography
        variant='h2'
        weight='bold'
        font='Helvetica'
        className='text-center text-[36px] text-typo-normal-main'
      >
        Nama Band
      </Typography>
      <Input
        id='band_name'
        label='Nama Band'
        placeholder='Masukkan nama band'
        validation={{
          required: 'This field is required',
        }}
      />
    </div>
  );
}
