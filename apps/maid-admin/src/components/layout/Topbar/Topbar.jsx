import Button from '../../ui/Button/Button';

export default function Topbar({ onMenuClick }) {
  return (
    <div className="flex items-center justify-end bg-white px-4 sm:px-6 py-3 shadow">
      {/* Mobile menu toggle (kept at left but hidden on desktop) */}
      <button
        onClick={onMenuClick}
        className="sm:hidden absolute left-4 text-gray-700 focus:outline-none"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5"
          />
        </svg>
      </button>

      {/* Title aligned to the right */}
      <h1 className="text-lg font-semibold text-brand-red">Admin Portal</h1>
    </div>
  );
}
