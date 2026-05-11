export default function Logo({ className = "h-10 w-10" }) {
  return (
    <img
      src="/knight-logo.svg"
      alt="StratArena logo"
      className={`${className} rounded-xl object-cover shadow-[0_0_24px_rgba(37,212,178,0.55)]`}
    />
  );
}
