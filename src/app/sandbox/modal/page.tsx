import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';

import Button from '@/components/buttons/Button';
import IconButton from '@/components/buttons/IconButton';
import Modal from '@/components/Modal';
import Typography from '@/components/Typography';
import {
  ModalClose,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@/components/ui/dialog';
const SuccessModal = () => {
  return (
    <>
      <ModalHeader>
        <ModalTitle>
          <div className='flex justify-between'>
            <div className='relative w-fit rounded-full bg-green-50 p-1.5'>
              <div className='rounded-full bg-success-light p-2'>
                <CircleCheck className='text-[20px] text-success-dark' />
              </div>
            </div>

            {/* cara pertama deklar close */}
            <ModalClose className='h-fit'>
              <X className='text-2xl' />
            </ModalClose>
          </div>
        </ModalTitle>
      </ModalHeader>
      <section>
        <Typography
          variant='b2'
          weight='bold'
          className='text-typo-colorful-green'
        >
          SUCCESS!!!
        </Typography>
        <Typography variant='b3' weight='medium' className=''>
          Pembayaran telah berhasil. Silahkan selanjutnya untuk
          asuidhaiudhauidhauidhajxkh
        </Typography>
      </section>
      <ModalFooter className='pt-4 sm:justify-center'>
        <Button className='font-medium text-typo-normal-main'>
          <Typography
            variant='b2'
            weight='bold'
            className='text-typo-normal-main'
          >
            Confirm
          </Typography>
        </Button>
      </ModalFooter>
    </>
  );
};

const DangerModal = () => {
  return (
    <>
      <ModalHeader>
        <ModalTitle>
          <div className='flex justify-between'>
            <div className='relative w-fit rounded-full bg-danger-light p-1.5'>
              <div className='rounded-full bg-tomato-red-200 p-2'>
                <CircleAlert className='text-[20px] text-danger-dark' />
              </div>
            </div>
          </div>
        </ModalTitle>
      </ModalHeader>
      <section>
        <Typography
          variant='b2'
          weight='bold'
          className='text-typo-colorful-red'
        >
          FAILED!
        </Typography>
        <Typography variant='b3' weight='medium'>
          Pembayaran tidak berhasil. Silahkan cek kembali uiahdiuahsduiahduiahd
        </Typography>
      </section>
      <ModalFooter className='pt-4 sm:justify-center'>
        <Button className='font-medium text-typo-normal-main'>
          <Typography
            variant='b2'
            weight='bold'
            className='text-typo-normal-main'
          >
            Confirm
          </Typography>
        </Button>
      </ModalFooter>
    </>
  );
};

const WarningModal = () => {
  return (
    <>
      <ModalHeader>
        <ModalTitle>
          <div className='flex justify-between'>
            <div className='relative w-fit rounded-full bg-warning-light p-1.5'>
              <div className='rounded-full bg-warning-normal p-2'>
                <CircleAlert className='text-[20px] text-warning-dark' />
              </div>
            </div>

            {/* cara pertama deklar close */}
            <ModalClose asChild>
              <IconButton
                Icon={X}
                IconClassName='text-2xl'
                variant='outlined'
                className='h-fit border-0 p-0 text-typo-normal-main'
              />
            </ModalClose>
          </div>
        </ModalTitle>
      </ModalHeader>
      <section>
        <Typography variant='b2' weight='bold' className='text-warning-dark'>
          Apakah kamu yakin?
        </Typography>
        <Typography variant='b3' weight='medium'>
          Apakah data yang sudah kamu isikan sudah benar?
        </Typography>
      </section>
      <ModalFooter className='pt-4 sm:justify-evenly'>
        <ModalClose asChild>
          <Button
            className='font-medium text-typo-normal-main'
            variant='outlined'
          >
            <Typography variant='b2' weight='bold'>
              Cancel
            </Typography>
          </Button>
        </ModalClose>
        <Button className='font-medium text-typo-normal-main'>
          <Typography
            variant='b2'
            weight='bold'
            className='text-typo-normal-main'
          >
            Confirm
          </Typography>
        </Button>
      </ModalFooter>
    </>
  );
};

const InfoModal = () => {
  return (
    <>
      <ModalHeader>
        <ModalTitle>
          <div className='flex justify-between'>
            <div className='relative w-fit rounded-full bg-info-normal p-1.5'>
              <div className='rounded-full bg-info-light p-2'>
                <Info className='text-[20px] text-info-dark' />
              </div>
            </div>
          </div>
        </ModalTitle>
      </ModalHeader>
      <section>
        <Typography
          variant='b2'
          weight='bold'
          className='text-typo-colorful-blue'
        >
          Info Text
        </Typography>
        <Typography variant='b3' weight='medium'>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industrys standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset sheets containing Lorem Ipsum passages, and
          more recently with desktop publishing software like Aldus PageMaker
          including versions of Lorem Ipsum.
        </Typography>
      </section>
      <ModalFooter className='pt-4 sm:justify-center'>
        <Button className='font-medium text-typo-normal-main'>
          <Typography
            variant='b2'
            weight='bold'
            className='text-typo-normal-main'
          >
            Confirm
          </Typography>
        </Button>
      </ModalFooter>
    </>
  );
};
export default function DialogCloseButton() {
  return (
    <main className='flex justify-between p-4'>
      <Modal customContent={SuccessModal()} defaultClose={false}>
        <Button
          variant='success'
          appearance='outlined'
          className='px-4 py-2 font-black'
        >
          OPEN
        </Button>
      </Modal>
      <Modal customContent={WarningModal()} defaultClose={false}>
        <Button
          variant='warning'
          appearance='outlined'
          className='px-4 py-2 font-black'
        >
          OPEN
        </Button>
      </Modal>
      <Modal customContent={DangerModal()}>
        <Button
          variant='danger'
          appearance='outlined'
          className='px-4 py-2 font-black'
        >
          OPEN
        </Button>
      </Modal>
      <Modal customContent={InfoModal()} isOverlay={false}>
        <Button
          variant='info'
          appearance='outlined'
          className='px-4 py-2 font-black'
        >
          OPEN
        </Button>
      </Modal>
    </main>
  );
}
