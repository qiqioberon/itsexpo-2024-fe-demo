import Input from '@/components/form/Input';
import Typography from '@/components/Typography';
import { REG_EMAIL, REG_PHONE } from '@/constants/regex';

export default function Kontak() {
  return (
    <div className='flex h-full flex-col gap-5'>
      <Typography
        variant='h2'
        weight='bold'
        font='Helvetica'
        className='text-center text-[36px] text-typo-normal-main'
      >
        Kontak
      </Typography>
      <Input
        id='contact_name'
        label='Nama Lengkap'
        placeholder='Masukkan nama lengkap'
        validation={{
          required: 'This field is required',
        }}
      />
      <Input
        id='contact_phone'
        label='Nomor Whatsapp'
        placeholder='Masukkan nomor whatsapp'
        helperText='Contoh: +628888888888'
        validation={{
          required: 'This field is required',
          pattern: {
            value: REG_PHONE,
            message: 'Nomor whatsapp harus berawalan +62',
          },
        }}
      />
      <Input
        id='email'
        label='Email'
        placeholder='Masukkan email'
        helperText='Contoh: emailmu@gmail.com'
        validation={{
          required: 'This field is required',
          pattern: {
            value: REG_EMAIL,
            message: 'Format email tidak sesuai',
          },
        }}
      />
    </div>
  );
}
