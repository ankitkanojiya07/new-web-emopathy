import { FaApple, FaGooglePlay } from 'react-icons/fa6';
import { APP_STORE_URL, PLAY_STORE_URL } from '../../data/site.js';

const btn =
  'inline-flex h-[50px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[31.6px] border-[1.19px] border-pink bg-white px-[16px] font-inter text-[17px] text-black transition-shadow hover:shadow-[0_6px_18px_rgba(220,103,255,0.3)] md:text-[19px]';

/** "Available on Appstore / Playstore" buttons — real store links, open in a new tab. */
export default function StoreButtons({ stacked = false, align = 'center', nowrap = false }) {
  const layout = stacked
    ? 'flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:[&>a]:min-w-[230px]'
    : `flex ${nowrap ? 'flex-nowrap' : 'flex-wrap'} items-center gap-[12px] md:gap-[19px] ${
        align === 'start' ? 'justify-start' : 'justify-center'
      }`;
  return (
    <div className={layout}>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={btn}>
        <FaApple className="size-[28px]" aria-hidden="true" />
        Available on Appstore
      </a>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={btn}>
        <FaGooglePlay className="size-[22px]" aria-hidden="true" />
        Available on Playstore
      </a>
    </div>
  );
}
