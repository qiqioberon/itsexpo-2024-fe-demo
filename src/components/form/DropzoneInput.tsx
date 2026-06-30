'use client';

import clsx from 'clsx';
import get from 'lodash.get';
import { FilePlus } from 'lucide-react';
import * as React from 'react';
import type { Accept, DropzoneOptions, FileRejection } from 'react-dropzone';
import { useDropzone } from 'react-dropzone';
import { Controller, useFormContext } from 'react-hook-form';

import ErrorMessage from '@/components/form/ErrorMessage';
import FilePreview from '@/components/form/FilePreview';
import HelperText from '@/components/form/HelperText';
import LabelText from '@/components/form/LabelText';
import type { FileWithPreview } from '@/types/dropzone';

export type DropzoneInputProps = {
  accept?: Accept;
  helperText?: string;
  id: string;
  label: string | null;
  readOnly?: boolean;
  hideError?: boolean;
  validation?: Record<string, unknown>;
  containerClassName?: string;
  defaultValue?: FileWithPreview | FileWithPreview[];
} & Partial<DropzoneOptions>;

const DEFAULT_MIN_SIZE = 1_000;
const DEFAULT_MAX_SIZE = 2000_000;
const MAX_FILES = 1;

export default function DropzoneInput({
  accept = { 'image/*': ['.jpg', '.jpeg', '.png'] },
  helperText = '',
  id,
  label,
  validation,
  readOnly,
  hideError = false,
  containerClassName,
  defaultValue,
  ...dropzoneOptions
}: DropzoneInputProps) {
  const {
    control,
    getValues,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext();
  const error = get(errors, id);
  const withLabel = label !== null;

  //#region  //*=========== Error Focus ===========
  const dropzoneRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    error && dropzoneRef.current?.focus();
  }, [error]);
  //#endregion  //*======== Error Focus ===========

  //#region  //*=========== Sync Files With RHF ===========
  const fileValue = getValues(id);
  const [files, setFiles] = React.useState<FileWithPreview[]>(fileValue || []);

  React.useEffect(() => {
    setFiles(fileValue || []);
  }, [fileValue]);
  //#endregion  //*======== Sync Files With RHF ===========

  const onDrop = React.useCallback(
    <T extends File>(acceptedFiles: T[], rejectedFiles: FileRejection[]) => {
      if (rejectedFiles && rejectedFiles.length > 0) {
        setValue(id, files ? [...files] : null);
        setValue(id, files ? [...files] : null);

        let message = rejectedFiles?.[0].errors[0].message;
        if (rejectedFiles[0].errors[0].code === 'file-too-large') {
          message = `File terlalu besar, maksimal ${
            (dropzoneOptions.maxSize || DEFAULT_MAX_SIZE) / 1000000
          }MB`;
        } else if (rejectedFiles[0].errors[0].code === 'file-too-small') {
          message = `File terlalu kecil, minimal ${
            (dropzoneOptions.minSize || DEFAULT_MIN_SIZE) / 1000
          }KB`;
        } else if (rejectedFiles[0].errors[0].code === 'too-many-files') {
          message = `Maksimal ${MAX_FILES} file`;
        } else if (rejectedFiles[0].errors[0].code === 'file-invalid-type') {
          message = message.replace(
            'File type must be',
            'Ekstensi file yang diperbolehkan adalah',
          );
        }

        setError(id, {
          type: 'manual',
          message,
        });
      } else {
        const acceptedFilesPreview = acceptedFiles.map((file: T) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          }),
        );

        setFiles(
          files
            ? [...files, ...acceptedFilesPreview].slice(0, MAX_FILES)
            : acceptedFilesPreview,
        );

        setValue(
          id,
          files
            ? [...files, ...acceptedFiles].slice(0, MAX_FILES)
            : acceptedFiles,
          {
            shouldValidate: true,
          },
        );
        clearErrors(id);
      }
    },
    [
      clearErrors,
      dropzoneOptions.maxSize,
      dropzoneOptions.minSize,
      files,
      id,
      setError,
      setValue,
    ],
  );

  React.useEffect(() => {
    return () => {
      () => {
        files.forEach((file) => URL.revokeObjectURL(file.preview));
      };
    };
  }, [files]);

  const deleteFile = (
    e: React.MouseEvent<HTMLButtonElement>,
    file: FileWithPreview,
  ) => {
    e.preventDefault();
    const newFiles = [...files];

    newFiles.splice(newFiles.indexOf(file), 1);

    if (newFiles.length > 0) {
      setFiles(newFiles);
      setValue(id, newFiles, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
    } else {
      setFiles([]);
      setValue(id, null, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept,
    maxFiles: MAX_FILES,
    // 1KB
    minSize: dropzoneOptions.minSize || DEFAULT_MIN_SIZE,
    // 2MB
    maxSize: dropzoneOptions.maxSize || DEFAULT_MAX_SIZE,
    ...dropzoneOptions,
  });

  return (
    <div className={containerClassName}>
      {withLabel && (
        <LabelText required={Boolean(validation?.required)}>{label}</LabelText>
      )}

      {readOnly && !(files.length > 0) ? (
        <div className='mt-1 divide-y divide-typo-normal-secondary rounded-md border border-typo-normal-secondary py-3 pl-3 pr-4 text-sm'>
          Tidak ada file yang diupload
        </div>
      ) : files.length >= MAX_FILES ? (
        <>
          <ul
            className={clsx([
              'divide-y divide-typo-normal-secondary rounded-md border border-typo-normal-secondary [&>li:first-child]:rounded-t-md [&>li:last-child]:rounded-b-md',
              withLabel && 'mt-1',
            ])}
          >
            {files.map((file, index) => (
              <FilePreview
                deleteFile={deleteFile}
                file={file}
                key={index}
                readOnly={readOnly}
              />
            ))}
          </ul>

          {helperText && <HelperText className='mt-2'>{helperText}</HelperText>}
        </>
      ) : (
        <Controller
          control={control}
          defaultValue={defaultValue}
          name={id}
          render={({ field }) => (
            <>
              <div
                className={clsx([
                  'focus:ring-dark-400 group focus:outline-none',
                  withLabel && 'mt-1',
                ])}
                {...getRootProps()}
                ref={dropzoneRef}
              >
                <input {...field} {...getInputProps()} value={''} />
                <div
                  className={clsx(
                    'w-full cursor-pointer rounded-md bg-grey-purple-200 px-2 py-16',
                    error
                      ? 'border border-danger-normal group-focus:border-danger-active'
                      : 'border border-typo-normal-secondary group-focus:border-info-active',
                  )}
                >
                  <div className='flex flex-col items-center justify-center gap-y-2 text-center'>
                    <FilePlus className='size-6 text-typo-normal-secondary' />
                    <p className='text-typo-normal-secondary'>
                      <strong>Masukkan file</strong> atau{' '}
                      <strong className='font-bold underline'>
                        Buka files
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
              {helperText && (
                <HelperText className='mt-2'>{helperText}</HelperText>
              )}
              {!hideError && error && (
                <ErrorMessage className='mt-2'>
                  {error.message?.toString()}
                </ErrorMessage>
              )}
              {!readOnly && Boolean(files.length) && (
                <ul className='mt-2 divide-y divide-gray-300 rounded-md border border-gray-300 [&>li:first-child]:rounded-t-md [&>li:last-child]:rounded-b-md'>
                  {files.map((file, index) => (
                    <FilePreview
                      deleteFile={deleteFile}
                      file={file}
                      key={index}
                      readOnly={readOnly}
                    />
                  ))}
                </ul>
              )}
            </>
          )}
          rules={validation}
        />
      )}
    </div>
  );
}
