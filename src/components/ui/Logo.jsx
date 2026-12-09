import { Link } from '../../router.jsx';
import logoUrl from '../../assets/images/logo.svg';
import logoLightUrl from '../../assets/images/logo-light.svg';

/** Empathy logo (flower mark + wordmark). `variant="footer"` is the version for dark backgrounds. */
export default function Logo({ variant = 'nav' }) {
  if (variant === 'footer') {
    return (
      <Link to="/" className="flex items-center gap-[10px]" aria-label="Empathy home">
        <img src={logoLightUrl} alt="" width="56" height="50" className="h-[50px] w-[56px]" />
        <span className="text-[31.5px] font-normal">Empathy</span>
      </Link>
    );
  }
  return (
    <Link to="/" className="flex items-center gap-[7.8px]" aria-label="Empathy home">
      <img src={logoUrl} alt="" width="44" height="39" className="h-[32px] w-[36px] lg:h-[39px] lg:w-[44px]" />
      <span className="text-[21px] text-indigo lg:text-[24.3px]">Empathy</span>
    </Link>
  );
}
