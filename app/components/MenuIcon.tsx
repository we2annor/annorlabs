export function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className='menu-icon' data-open={open} aria-hidden='true'>
      <span></span>
      <span></span>
      <span></span>
    </span>
  );
}
