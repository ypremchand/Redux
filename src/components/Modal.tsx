interface Props {
  title: string;
  children: React.ReactNode;
}

export function Modal({ title, children }: Props) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  );
}