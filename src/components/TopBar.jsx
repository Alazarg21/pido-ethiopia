function TopBar() {
  return (
    <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="min-h-9 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-2">
          <p className="text-xs text-gray-300">
            <span className="font-semibold text-white">PIDO Operation Area:</span>{" "}
            PIDO operates all over Ethiopia.
          </p>
          <p className="text-xs text-gray-300">
            <span className="font-semibold text-white">Headquarters:</span>{" "}
            Mekelle, Tigray <span className="mx-1 text-emerald-400">•</span>
            <span className="font-semibold text-white">Sub-office:</span> Addis Ababa
          </p>
        </div>
      </div>
    </div>
  );
}
export default TopBar;
