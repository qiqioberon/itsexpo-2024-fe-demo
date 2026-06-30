'use client';

import Button from '@/components/buttons/Button';
import { showToast } from '@/components/Toast';

export default function ToastPage() {
  return (
    <div className='flex h-screen w-full flex-row items-center justify-center gap-3'>
      <Button
        variant='info'
        onClick={() => {
          showToast('Info toast message', 'Info toast message', 'INFO');
        }}
      >
        info toast
      </Button>
      <Button
        variant='success'
        onClick={() => {
          showToast(
            'Success toast message',
            'Success toast message',
            'SUCCESS',
          );
        }}
      >
        success toast
      </Button>
      <Button
        variant='danger'
        onClick={() => {
          showToast('Error toast message', 'Error toast message', 'ERROR');
        }}
      >
        error toast
      </Button>
    </div>
  );
}
