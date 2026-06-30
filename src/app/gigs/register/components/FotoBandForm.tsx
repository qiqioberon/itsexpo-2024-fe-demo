import DropzoneInput from '@/components/form/DropzoneInput';
import Typography from '@/components/Typography';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FotoBand() {
  return (
    <div className='flex h-full flex-col gap-10 max-md:mt-[50%]'>
      <Typography
        variant='h2'
        weight='bold'
        font='Helvetica'
        className='text-center text-[36px] text-typo-normal-main'
      >
        Foto Band
      </Typography>
      <Accordion
        defaultValue='Upload Foto'
        type='single'
        collapsible
        className='space-y-5 rounded-lg'
      >
        <AccordionItem value='Upload Foto' className='bg-white'>
          <AccordionTrigger>Upload Foto</AccordionTrigger>
          <AccordionContent>
            <DropzoneInput
              id='band_picture'
              label='Foto Band'
              validation={{
                required: 'This field is required',
              }}
              helperText='Upload dengan format nama file "Nama Band". File type: .jpg, .jpeg, .png maximum 2MB'
              containerClassName='mt-2'
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
