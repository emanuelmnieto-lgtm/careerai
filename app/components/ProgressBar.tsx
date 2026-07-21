type ProgressBarProps = {
  porcentaje: number;
};

export default function ProgressBar({
  porcentaje,
}: ProgressBarProps) {

  return (

    <div className="mb-8">

      <div className="flex justify-between mb-2">

        <span className="font-semibold text-black">
          Progreso del CV
        </span>

        <span className="text-blue-600 font-bold">
          {porcentaje}%
        </span>

      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">

        <div
          className="bg-blue-600 h-4 transition-all duration-700"
          style={{
            width: `${porcentaje}%`,
          }}
        />

      </div>

    </div>

  );

}