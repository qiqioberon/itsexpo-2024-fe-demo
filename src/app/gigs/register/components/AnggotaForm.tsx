import { Plus } from 'lucide-react';
import * as React from 'react';
import { useFormContext } from 'react-hook-form';

import Button from '@/components/buttons/Button';
import DropzoneInput from '@/components/form/DropzoneInput';
import Input from '@/components/form/Input';
import Typography from '@/components/Typography';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { REG_NRP } from '@/constants/regex';

interface Item {
  id: string;
  title: string;
}

export default function Anggota() {
  const { setValue, getValues, resetField } = useFormContext();

  const [items, setItems] = React.useState(() => {
    const savedItems = getValues('items');
    return savedItems || [{ id: 'Ketua', title: 'Ketua' }];
  });

  React.useEffect(() => {
    setValue('items', items);
  }, [items, setValue]);

  const addItem = () => {
    const newItem = {
      id: `item_${items.length}`,
      title: `Anggota ${items.length}`,
    };
    setItems([...items, newItem]);
  };

  const deleteItem = (id: string) => {
    const includedItem = items.filter((item: { id: string }) => item.id !== id);

    resetField(`fullname_${id}`);
    resetField(`departemen_${id}`);
    resetField(`nrp_${id}`);
    resetField(`position_${id}`);
    resetField(`ktm_${id}`);

    setItems(includedItem);
  };

  return (
    <div className='flex h-full flex-col gap-10'>
      <Typography
        variant='h2'
        weight='bold'
        font='Helvetica'
        className='text-center text-[36px] text-typo-normal-main'
      >
        Anggota
      </Typography>
      <Accordion
        defaultValue={[
          'Ketua',
          'item_1',
          'item_2',
          'item_3',
          'item_4',
          'item_5',
          'item_6',
          'item_7',
        ]}
        type='multiple'
        className='space-y-10 rounded-lg'
      >
        {items.map((item: Item) => (
          <AccordionItem key={item.id} value={item.id} className='bg-white'>
            <AccordionTrigger isArrow={false} disabled className='flex'>
              {item.title}
            </AccordionTrigger>
            <AccordionContent>
              <div className='flex gap-5 max-md:flex-col md:gap-[40px]'>
                <div className='space-y-5 md:w-1/2'>
                  <Input
                    id={`fullname_${item.id}`}
                    label='Nama Lengkap'
                    placeholder='Masukkan nama lengkap'
                    validation={{
                      required: 'This field is required',
                    }}
                    className='bg-white ring-1 ring-inset ring-grey-purple-800'
                  />
                  <Input
                    id={`departemen_${item.id}`}
                    label='Departemen'
                    placeholder='Masukkan departemen'
                    validation={{
                      required: 'This field is required',
                    }}
                    className='bg-white ring-1 ring-inset ring-grey-purple-800'
                  />
                </div>
                <div className='space-y-5 md:w-1/2'>
                  <Input
                    id={`nrp_${item.id}`}
                    label='NRP'
                    placeholder='Masukkan NRP'
                    validation={{
                      required: 'This field is required',
                      pattern: {
                        value: REG_NRP,
                        message: 'NRP tidak sesuai',
                      },
                    }}
                    className='bg-white ring-1 ring-inset ring-grey-purple-800'
                  />
                  <Input
                    id={`position_${item.id}`}
                    label='Posisi'
                    placeholder='Masukkan posisi'
                    validation={{
                      required: 'This field is required',
                    }}
                    className='bg-white ring-1 ring-inset ring-grey-purple-800'
                  />
                </div>
              </div>
              <DropzoneInput
                id={`ktm_${item.id}`}
                label='KTM'
                validation={{
                  required: 'This field is required',
                }}
                helperText='Upload dengan format nama file Band_Posisi. File type: .jpg, .jpeg, .png maximum 2MB'
                containerClassName='mt-2'
              />
              {item.id !== 'Ketua' && (
                <Button
                  variant='danger'
                  className='mt-4 w-full max-md:py-2'
                  onClick={() => deleteItem(item.id)}
                >
                  Hapus Anggota
                </Button>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {items.length < 8 && (
        <Button
          onClick={addItem}
          variant='danger'
          size='large'
          appearance='normal'
          className='flex w-full justify-between bg-typo-colorful-pink text-grey-purple-50 max-md:px-6 max-md:py-6'
          rightIcon={Plus}
        >
          <Typography
            variant='b1'
            weight='bold'
            font='Helvetica'
            className='md:-px-[2px] text-grey-purple-50 max-md:text-[20px] md:py-2'
          >
            Tambah Anggota
          </Typography>
        </Button>
      )}
    </div>
  );
}
