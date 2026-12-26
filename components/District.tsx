type props = {
  province: number;
  shape: string;
};

// One colour per province, in order from province 1 to 7.
const colors = [
  '#6a9fd4',
  '#e39a5c',
  '#6fb58a',
  '#b08bc9',
  '#e0c25a',
  '#5fb3b3',
  '#d9808a',
];

export default function District({ province, shape }: props) {
  return (
    <path
      className="svg-property animate-draw-path stroke-slate-700"
      fill={colors[province - 1]}
      d={shape}
    />
  );
}
