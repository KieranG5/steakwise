export function ScreenHeader({ overline, title }: { overline: string; title: string }) {
  return (
    <header className="mb-3">
      <p className="text-[13px] font-medium text-text-secondary">{overline}</p>
      <h1 className="mt-0.5 text-[21px] font-semibold tracking-normal text-text-primary">{title}</h1>
    </header>
  );
}
