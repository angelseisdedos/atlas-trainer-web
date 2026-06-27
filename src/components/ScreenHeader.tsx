type Props = {
  title: string;
  description?: string;
};

export function ScreenHeader({ title, description }: Props) {
  return (
    <header className="screenhead">
      <h1>{title}</h1>
      {description ? <p className="screenhead__desc">{description}</p> : null}
    </header>
  );
}
