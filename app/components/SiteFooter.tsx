import "./SiteFooter.css";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className='site-footer'>
      <span>&copy; {year} Ernest Annor . London</span>
      <a href='mailto:hello@ernestannor.com'>hello@ernestannor.com</a>
    </footer>
  );
}
