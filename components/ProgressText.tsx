import { useMemo } from 'react';
import { DistrictInfo } from '../types/District';

type props = {
  districts: DistrictInfo[];
  visibleDistrictIndices: number[];
  reset: VoidFunction;
};

export default function ProgressText({
  districts,
  visibleDistrictIndices,
  reset,
}: props) {
  const totalArea = useMemo(() => {
    return districts.reduce((acc, curr) => acc + curr.area, 0);
  }, [districts]);
  const totalVisibleArea = visibleDistrictIndices.reduce(
    (accumulator, current) => accumulator + districts[current].area,
    0
  );
  const percentage = (totalVisibleArea / totalArea) * 100;
  const named = visibleDistrictIndices.length;

  return (
    <div className="flex flex-col items-center space-y-3 px-4 text-center">
      {named === districts.length ? (
        <p className="font-semibold">
          You named all {districts.length} districts of Nepal!
        </p>
      ) : (
        <p>
          You named{' '}
          <span className="font-semibold">
            {named} of {districts.length}
          </span>{' '}
          districts, covering{' '}
          <span className="font-semibold">{percentage.toFixed(2)}%</span> of
          Nepal&apos;s area.
        </p>
      )}
      <button
        type="button"
        className={`rounded-md border border-slate-300 px-3 py-1 text-sm hover:bg-slate-100 ${
          named > 0 ? '' : 'invisible'
        }`}
        onClick={reset}
      >
        Reset
      </button>
    </div>
  );
}
