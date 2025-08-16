import { useState } from "react";

import "./App.css";
import SpinWheel from "./wheel";

function App() {
  const [winningValue, setWiningValue] = useState<string | null>(null);

  return (
    <div>
      <SpinWheel setWiningValue={setWiningValue} />

      {winningValue && (
        <div className="mt-5">
          <div className="text-center mb-0 md:mb-6 p-[20px] md:p-0">
            <h3 className="text-2xl text-white font-medium mb-3">
              Congratulations! 🎉
            </h3>
            <p className=" text-red-50">
              আপনি <span className="font-bold text-white">{winningValue}</span>{" "}
              ডিসকাউন্ট কুপন পেয়েছেন। ডিসকাউন্ট পাওয়ার জন্যে পছন্দের কোর্স বা
              ক্যারিয়ার পাথ সিলেক্ট করে submit বাটনে ক্লিক করুন।
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
