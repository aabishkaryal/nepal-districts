import ProvinceData from '../data/provinces.json';

import { DistrictInfo } from '../types/District';
import District from './District';

type props = {
  districts: DistrictInfo[];
  visibleDistrictIndices: number[];
};

export default function DistrictMap({
  districts,
  visibleDistrictIndices,
}: props) {
  return (
    <div className="w-full max-w-[1024px] px-6">
      <svg
        viewBox="0 0 1026.077 519.136"
        className="w-full overflow-visible"
        role="img"
        aria-label="Map of Nepal"
      >
        <g transform="translate(-52.379 -15.971)" strokeLinejoin="round">
          {/* The fills drawn next cover the inner half of these thick lines,
              which leaves a heavier line only around the whole country. */}
          <g className="stroke-slate-500" strokeWidth={4}>
            {ProvinceData.map(({ province, shape }) => (
              <path key={province} d={shape} />
            ))}
          </g>
          <g className="fill-slate-100 stroke-slate-400">
            {ProvinceData.map(({ province, shape }) => (
              <path key={province} d={shape} />
            ))}
          </g>
          {visibleDistrictIndices.map((index) => (
            <District {...districts[index]} key={districts[index].zip} />
          ))}
        </g>
      </svg>
    </div>
  );
}
