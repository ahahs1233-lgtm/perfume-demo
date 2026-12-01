interface OudHeaderProps {
  onSelectHome: () => void;
}

export function OudHeader({ onSelectHome }: OudHeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#2B3223]/85 backdrop-blur-xl border-b border-[#C9B88A]/20">
      <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onSelectHome}
          className="font-editorial text-2xl font-bold tracking-wide text-[#EFE6D2] hover:text-[#C9B88A] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] flex items-center"
        >
          ميزون عود
        </button>

        <span className="text-[11px] font-medium text-[#C9B88A] border-b border-[#C9B88A]/45 pb-0.5 whitespace-nowrap shrink-0">
          نموذج تجريبي من أحمد ديجتل
        </span>
      </div>
    </header>
  );
}
