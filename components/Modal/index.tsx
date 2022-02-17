import DistrictData from '../../data/districts.json';

type props = {
  data: React.MouseEvent<SVGPathElement>;
};

type districtDetails = {
  label: string;
  value: string | number;
};

const Modal = ({ data }: props) => {
  const { pageY, pageX, target } = data;
  const district = DistrictData[(target as any)?.id];

  const districtDetails: districtDetails[] = [
    {
      label: 'Elevation',
      value: district.elevation,
    },
    {
      label: 'Area',
      value: district.districtArea,
    },
    {
      label: 'Province',
      value: district.province,
    },
    {
      label: 'Population',
      value: district.population,
    },
  ];

  return (
    <div
      style={{
        top: pageY,
        left: pageX,
      }}
      className="absolute w-56 max-w-md rounded-lg bg-white py-2 px-4 shadow-lg "
    >
      <header>
        <h1 className="font-bold text-gray-800 ">{district?.name}</h1>
      </header>
      <main className="mt-1">
        {districtDetails.map((district: any, index: number) => (
          <p>
            <span className="font-semibold">{district.label}</span>:{' '}
            {district?.value}
          </p>
        ))}
      </main>
    </div>
  );
};

export default Modal;
