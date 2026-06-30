'use client';

import 'yet-another-react-lightbox/styles.css';

import { Image as ImageIcon, Paperclip, Trash2 } from 'lucide-react';
import * as React from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';

import UnstyledLink from '@/components/links/UnstyledLink';
import type { FileWithPreview } from '@/types/dropzone';

export type FilePreviewProps = {
  file: FileWithPreview;
} & (
  | {
      deleteFile?: (
        e: React.MouseEvent<HTMLButtonElement>,
        file: FileWithPreview,
      ) => void;
      readOnly?: true;
    }
  | {
      deleteFile: (
        e: React.MouseEvent<HTMLButtonElement>,
        file: FileWithPreview,
      ) => void;
      readOnly?: false;
    }
);

export default function FilePreview({
  deleteFile,
  file,
  readOnly,
}: FilePreviewProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const zoomRef = React.useRef(null);

  const images = [file.preview];

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    deleteFile?.(e, file);
  };

  const imagesType = ['image/png', 'image/jpg', 'image/jpeg'];

  return imagesType.includes(file.type) ? (
    <>
      <li
        className='flex min-h-[2.25rem] items-center justify-between bg-grey-purple-200 py-0 pl-3 pr-4 text-sm md:min-h-[2.5rem]'
        key={file.name}
      >
        <div
          className='flex w-0 flex-1 items-center'
          onClick={() => setIsOpen(true)}
        >
          <ImageIcon
            aria-hidden='true'
            className='h-5 w-5 flex-shrink-0 text-typo-normal-secondary'
          />
          <span className='ml-2 w-0 flex-1 truncate font-bold text-typo-normal-main hover:cursor-pointer hover:underline'>
            {file.name}
          </span>
        </div>
        {!readOnly && (
          <button
            className='rounded text-xl font-medium text-red-500 hover:text-red-700 focus:outline-none focus:ring focus:ring-red-500'
            onClick={handleDelete}
            type='button'
          >
            <Trash2 size={24} />
          </button>
        )}
      </li>
      {isOpen && (
        <Lightbox
          open={isOpen}
          close={() => setIsOpen(false)}
          slides={images.map((image) => ({
            src: image,
            alt: file.name,
            title: file.name,
          }))}
          render={{
            buttonPrev: () => null,
            buttonNext: () => null,
          }}
          plugins={[Zoom]}
          zoom={{ ref: zoomRef }}
          animation={{ zoom: 500 }}
        />
      )}
    </>
  ) : (
    <li
      className='flex min-h-[2.25rem] items-center justify-between bg-grey-purple-200 py-0 pl-3 pr-4 text-sm md:min-h-[2.5rem]'
      key={file.name}
    >
      <UnstyledLink
        href={file.preview}
        className='flex w-0 flex-1 items-center'
      >
        <Paperclip
          aria-hidden='true'
          className='h-5 w-5 flex-shrink-0 text-typo-normal-secondary'
        />
        <span className='ml-2 w-0 flex-1 truncate font-bold text-typo-normal-main'>
          {file.name}
        </span>
      </UnstyledLink>
      {!readOnly && (
        <button
          className='cursor-pointer rounded text-red-500 hover:text-red-700 focus:outline-none focus:ring focus:ring-red-500'
          onClick={(e) => deleteFile?.(e, file)}
          type='button'
        >
          <Trash2 size={24} />
        </button>
      )}
    </li>
  );
}
