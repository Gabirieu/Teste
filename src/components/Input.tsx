import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'input'> & { label: string; id: string };

export default function Input({label, id, ...props}: Props) {
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    <input id={id} {...props} />
  </div>;
}
