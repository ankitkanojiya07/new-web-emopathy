import { LuHeart, LuMessageCircle, LuPhone, LuStar, LuVideo } from 'react-icons/lu';
import { useGetApp } from '../modals/GetAppContext.jsx';

const actionBtn =
  'flex h-11 flex-1 items-center justify-center rounded-[26px] bg-rose text-white transition-colors hover:bg-[#e11d48]';

/** Guide card from the "Meet the Guides" carousel. Actions open the app download modal. */
export default function GuideCard({ guide, badge, badgeClass }) {
  const { openGetApp } = useGetApp();
  return (
    <article className="card-hover flex w-[min(340px,calc(100vw-40px))] shrink-0 snap-start flex-col gap-5 rounded-[32px] border border-line bg-white p-4 shadow-[0px_4px_4px_rgba(87,0,148,0.04)] sm:w-[363px]">
      <div className="flex items-start justify-between gap-2 sm:gap-3">
        <div className="flex h-[100px] w-[96px] shrink-0 items-center justify-center rounded-[19px] border border-[#5d36bc] min-[380px]:h-[118px] min-[380px]:w-[116px] sm:h-[140px] sm:w-[138px]">
          <div className="relative h-[88px] w-[84px] overflow-hidden rounded-[14px] min-[380px]:h-[104px] min-[380px]:w-[102px] sm:h-[126px] sm:w-[124px]">
            {guide.photo ? (
              <img src={guide.photo} alt={guide.name} className="absolute inset-0 size-full object-cover" />
            ) : (
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#453b6f] to-[#8472d5] text-[34px] font-medium text-white"
              >
                {guide.initials}
              </span>
            )}
            <button
              type="button"
              aria-label={`Save ${guide.name} to favourites`}
              onClick={openGetApp}
              className="absolute bottom-[6px] left-[7px] flex size-6 items-center justify-center rounded-[53px] bg-white text-rose transition-transform after:absolute after:-inset-2 after:content-[''] hover:scale-110"
            >
              <LuHeart aria-hidden="true" className="size-[13px]" />
            </button>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[10px] font-inter">
          <div className="flex items-center justify-between gap-1">
            <span className={`guide-badge ${badgeClass} flex h-[25px] items-center whitespace-nowrap rounded-[45px] px-2.5 text-[11px] font-semibold min-[380px]:px-3`}>
              {badge}
            </span>
            {guide.live && (
              <span className="flex items-center gap-1 text-[13px] font-semibold text-[#12b317] min-[380px]:gap-1.5 min-[380px]:text-[13.9px]">
                <span className="size-[7.7px] animate-pulse rounded-full bg-[#12b317]" />
                Live
              </span>
            )}
          </div>
          <p className="truncate font-sans text-[18px] font-medium text-plum min-[380px]:text-[20px]">{guide.name}</p>
          <p className="text-[11px] leading-[15px] text-[rgba(67,52,118,0.7)]">{guide.languages}</p>
          <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-0.5 rounded-[18px] bg-[#f3edff] px-[8px] py-[6px] text-[11px] font-medium text-plum min-[380px]:flex-nowrap min-[380px]:whitespace-nowrap sm:px-[10px]">
            <span className="flex items-center gap-1">
              <LuStar aria-hidden="true" className="size-3 fill-[#fbbf24] text-[#fbbf24]" />
              {guide.rating}
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-[rgba(63,26,133,0.25)]" />
            <span>{guide.ageGender}</span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-[rgba(63,26,133,0.25)] min-[380px]:block" />
            <span>Helped {guide.helped}</span>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={openGetApp} aria-label={`Chat with ${guide.name}`} className={actionBtn}>
          <LuMessageCircle aria-hidden="true" className="size-[18px]" />
        </button>
        <button type="button" onClick={openGetApp} aria-label={`Call ${guide.name}`} className={actionBtn}>
          <LuPhone aria-hidden="true" className="size-[17px]" />
        </button>
        <button type="button" onClick={openGetApp} aria-label={`Video call with ${guide.name}`} className={actionBtn}>
          <LuVideo aria-hidden="true" className="size-[20px]" />
        </button>
        <button
          type="button"
          onClick={openGetApp}
          className="flex h-11 items-center justify-center whitespace-nowrap rounded-[26px] border border-rose bg-white px-[13px] font-inter text-[14px] font-medium text-plum transition-colors hover:bg-[#fff1f3]"
        >
          Book Session
        </button>
      </div>
    </article>
  );
}
