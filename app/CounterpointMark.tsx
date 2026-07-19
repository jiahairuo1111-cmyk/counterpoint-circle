type Props = { className?: string };

export function CounterpointMark({ className = "" }: Props) {
  return <span className={`counterpoint-mark ${className}`.trim()} aria-hidden="true"><i/><i/></span>;
}
