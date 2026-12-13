/** Badge with the shop name beside it, for the header. */
export default function Logo({ className = '' }) {
  return (
    <a
      href="#top"
      className={`flex items-center gap-2 text-base font-extrabold tracking-tight whitespace-nowrap sm:gap-3 sm:text-xl ${className}`}
    >
      <img src="/logo.png" alt="" width="56" height="56" className="size-11 sm:size-14" />
      BK Coffee
    </a>
  );
}
