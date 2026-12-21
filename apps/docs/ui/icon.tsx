export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <span className="material-symbols-rounded" aria-hidden="true" style={{ fontSize: size }}>
      {name}
    </span>
  );
}
