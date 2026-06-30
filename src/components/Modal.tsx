import { DialogContentProps, DialogProps } from '@radix-ui/react-dialog';
import * as React from 'react';

import {
  Modal as ModalContainer,
  ModalContent,
  ModalTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface modalProps extends DialogProps, DialogContentProps {
  className?: string;
  customContent?: React.ReactNode;
  defaultClose?: boolean;
  isOverlay?: boolean;
  overlayClassName?: string;
}

export default function Modal({
  className,
  defaultClose, // by default true
  children,
  customContent,
  open,
  defaultOpen,
  onOpenChange,
  modal,
  isOverlay,
  overlayClassName,
}: modalProps) {
  return (
    <ModalContainer
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      modal={modal}
    >
      <ModalTrigger asChild>{children}</ModalTrigger>
      <ModalContent
        className={cn('bg-white', className)}
        defaultClose={defaultClose}
        isOverlay={isOverlay}
        overlayClassName={overlayClassName}
      >
        {customContent}
      </ModalContent>
    </ModalContainer>
  );
}
