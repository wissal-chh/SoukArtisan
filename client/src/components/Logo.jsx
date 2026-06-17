import logonoback from '../assets/logonoback.png'

export default function Logo({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 rounded-lg transition duration-200 hover:opacity-80 active:scale-95"
    >
      <div className="shrink-0">
        <img
          src={logonoback}
          alt="SoukArtisan logo"
          className="h-10 w-10 rounded-full object-cover shadow-sm"
        />
      </div>
      <div className="text-left hidden sm:block">
        <div className="text-lg font-bold text-[#7F2020] leading-tight">SoukArtisan</div>
        <div className="text-[10px] uppercase tracking-wide text-[#869B7E] font-medium">Built to Last</div>
      </div>
    </button>
  )
}
