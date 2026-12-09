import logoUrl from '../../assets/images/logo.svg';

/** A huge, heavily blurred copy of the logo — the coloured glow used on dark sections. */
export default function LogoGlow({ className = '', style }) {
  return <img src={logoUrl} alt="" aria-hidden="true" className={`logo-glow ${className}`} style={style} />;
}
