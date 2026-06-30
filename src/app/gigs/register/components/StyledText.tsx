import { cn } from '@/lib/utils';

type StyledTextProps = {
  value: string;
  onClick?: () => void;
  disabled?: boolean;
};

export default function StyledText({
  value,
  onClick,
  disabled,
}: StyledTextProps) {
  return (
    <p
      className={cn(
        'cursor-pointer text-info-dark underline decoration-auto underline-offset-4 hover:text-info-hover active:text-info-active disabled:text-info-active',
        disabled &&
          'decoration-none cursor-not-allowed text-gray-500 no-underline hover:text-gray-500',
      )}
      onClick={disabled ? undefined : onClick}
    >
      {value}
    </p>
  );
}
