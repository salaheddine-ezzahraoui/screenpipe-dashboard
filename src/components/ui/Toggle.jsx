import { cn } from '../../utils/helpers';

export default function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1">
        {label && <p className="text-sm font-medium text-gray-900">{label}</p>}
        {description && <p className="mt-0.5 text-sm text-gray-500">{description}</p>}
      </div>
      <button
        onClick={onChange}
        className={cn(
          'relative ml-4 h-6 w-11 rounded-full transition-soft',
          checked ? 'bg-primary' : 'bg-gray-200'
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-soft',
            checked && 'translate-x-5'
          )}
        />
      </button>
    </div>
  );
}
