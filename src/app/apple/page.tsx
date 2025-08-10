export default function TeslaHeader() {
  return (
    <header className="relative flex items-center justify-between px-10 py-5">
      {/* Left Region */}
      <div>Title</div>

      {/* Center Region (nav centered absolutely) */}
      <nav className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-7">
        <div>Vehicles</div>
        <div>Energy</div>
        <div>Charging</div>
        <div>Discover</div>
        <div>Shop</div>
      </nav>

      {/* Right Region */}
      <div className="flex items-center justify-center gap-4">
        <div>Support Symbol</div>
        <div>Globe Symbol</div>
        <div>Account Symbol</div>
      </div>
    </header>
  );
}
