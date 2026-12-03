import { useNavigate } from 'react-router-dom';

interface SectionCtaProps {
  headline: string;
  subtext: string;
  buttonLabel: string;
  buttonHref: string;
}

export default function SectionCta({
  headline,
  subtext,
  buttonLabel,
  buttonHref,
}: SectionCtaProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (buttonHref.startsWith('http')) {
      window.open(buttonHref, '_blank', 'noopener,noreferrer');
    } else {
      navigate(buttonHref);
    }
  };

  return (
    <div className="mt-14 rounded-xl bg-[#2E4F5F] px-8 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
      <div className="flex items-start gap-4">
        <span className="w-8 h-8 flex items-center justify-center text-[#0F9ED9] mt-0.5 shrink-0">
          <i className="ri-arrow-right-circle-line text-2xl" />
        </span>
        <div>
          <p
            className="text-white font-semibold text-sm leading-snug mb-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {headline}
          </p>
          <p className="text-white/50 text-sm leading-relaxed max-w-xl">
            {subtext}
          </p>
        </div>
      </div>
      <button
        onClick={handleClick}
        className="shrink-0 whitespace-nowrap px-6 py-3 rounded-md bg-[#0F9ED9] text-white text-sm font-semibold hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer inline-flex items-center gap-2"
      >
        {buttonLabel}
        <span className="w-4 h-4 flex items-center justify-center">
          <i className="ri-arrow-right-line text-sm" />
        </span>
      </button>
    </div>
  );
}
