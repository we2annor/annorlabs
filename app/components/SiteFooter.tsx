import "./SiteFooter.css";
import { contactEmail } from "~/content";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className='site-footer'>
      <span>&copy; {year} Ernest Annor . London</span>
      <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
    </footer>
  );
}
