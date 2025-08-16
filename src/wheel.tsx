import { useState } from "react";
import { Wheel } from "react-custom-roulette";

const SpinWheel = ({
  setWiningValue,
}: {
  setWiningValue: (value: string | null) => void;
}) => {
  // Define the options for the wheel
  const data = [
    { option: "25%" },
    { option: "30%" },
    { option: "35%" },
    { option: "45%" },
    { option: "55%" },
    { option: "65%" },
    { option: "75%" },
  ];

  // State to control spinning and prize selection
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);

  // Handle the spin button click
  const handleSpinClick = () => {
    setWiningValue(null);
    const newPrizeNumber = Math.floor(Math.random() * 2);
    setPrizeNumber(newPrizeNumber);
    setMustSpin(true);
  };

  return (
    <div className="relative flex justify-center">
      {/* Wheel Component */}
      <Wheel
        mustStartSpinning={mustSpin}
        prizeNumber={prizeNumber}
        data={data}
        fontSize={22}
        onStopSpinning={() => {
          setMustSpin(false);
          setWiningValue(data[prizeNumber].option); // Pass the winning value to the parent
        }}
        backgroundColors={[
          "#FEC60D",
          "#0496BB",
          "#E42220",
          "#C5037E",
          "#444F96",
          "#F38F1D",
          "#058F5B",
        ]}
        textColors={["#ffffff"]}
      />

      {/* Spin Button */}
      <div className="z-10 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
        <button
          onClick={handleSpinClick}
          className="bg-[#800080]  text-white border-2 border-solid border-white w-[60px] h-[60px] rounded-full"
        >
          Spin
        </button>
      </div>
    </div>
  );
};

export default SpinWheel;
