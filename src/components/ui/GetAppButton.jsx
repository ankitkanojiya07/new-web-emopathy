import { FaApple, FaGooglePlay } from 'react-icons/fa6';
import { useGetApp } from '../modals/GetAppContext.jsx';

/** Gradient "Get the App" button that opens the download modal. */
export default function GetAppButton({ className = '' }) {
  const { openGetApp } = useGetApp();
  return (
    <button type="button" onClick={openGetApp} className={`btn-primary !h-[48px] !gap-1 !px-4 !text-[18px] whitespace-nowrap ${className}`}>
      <span className="flex items-center gap-1">
        <FaApple aria-hidden="true" className="size-[24px]" />
        <FaGooglePlay aria-hidden="true" className="size-[20px]" />
      </span>
      <span className="px-1 font-normal">Get the App</span>
    </button>
  );
}
