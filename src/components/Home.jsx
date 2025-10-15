import React, { useState } from "react";

const Home = () => {
  const [result, setResult] = useState(false);
  const [selected, setSelected] = useState("");
  const [selectError, setSelectError] = useState(false);
  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState(false);
  const [years, setYears] = useState("");
  const [yearsError, setYearsError] = useState(false);
  const [rate, setRate] = useState("");
  const [rateError, setRateError] = useState(false);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  const errorMessage = "This field is required";

  const handleError = () => {
    if (selected === "") {
      setSelectError(true);
    } else {
      setSelectError(false);
    }
    if (amount === "") {
      setAmountError(true);
    } else {
      setAmountError(false);
    }
    if (years === "") {
      setYearsError(true);
    } else {
      setYearsError(false);
    }
    if (rate === "") {
      setRateError(true);
    } else {
      setRateError(false);
    }
  };

  const clearAll = () => {
    setSelected("");
    setAmount("");
    setYears("");
    setRate("");
    setMonthlyPayment("");
    setTotalPayment("");
  };

  const calculateRepayment = () => {
    const p = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;

    let m, total;

    if (selected === "Interest Only") {
      m = p * r;
      total = m * n;
    } else {
      m = (p * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
      total = m * n;
    }
    setMonthlyPayment(m.toFixed(2));
    setTotalPayment(total.toFixed(2));
  };

  return (
    <main className="sm:w-[85%] lg:w-[70%] sm:mx-auto sm:my-10 bg-white sm:p sm:rounded-t-2xl lg:flex">
      <section className="p-5 sm:p-7 lg:w-[50%]">
        <header className="flex flex-col sm:flex-row sm:justify-between gap-2">
          <h1 className="font-bold text-xl">Mortgage Calculator</h1>
          <button onClick={clearAll} className="text-sm cursor-pointer">
            <span className="border-b">Clear All</span>
          </button>
        </header>
        <section className="my-5">
          <div className="my-3 group">
            <label className="text-slate700 text-sm" htmlFor="amount">
              Mortgage Amount
            </label>
            <div className="relative border border-[hsl(202,86%,30%)] my-2 rounded-md">
              <input
                onChange={(e) => setAmount(e.target.value)}
                value={amount}
                className=" block w-full py-1 px-10 cursor-pointer"
                type="text"
                name="amount"
                id="amount"
              />
              <span className="bg-slate100 group-hover:bg-myLime p-1 absolute top-0 h-8 left-0 flex justify-center px-2 text-slate700 font-extrabold rounded-md">
                £
              </span>
            </div>
            <div className="text-red-600 text-xs">
              {amountError && errorMessage}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-5">
            <div className="sm:w-[50%]">
              <label className="text-slate700 text-sm" htmlFor="term">
                Mortgage Term
              </label>
              <div className="relative border border-[hsl(202,86%,30%)] my-2 rounded-md">
                <input
                  onChange={(e) => setYears(e.target.value)}
                  value={years}
                  className=" block w-full py-1 pl-2 pr-20 cursor-pointer"
                  type="text"
                  name="term"
                  id="term"
                />
                <span className="bg-slate100 p-1 absolute top-0 h-8 right-0 flex justify-center px-2 text-slate700 font-extrabold rounded-md">
                  years
                </span>
              </div>
              <div className="text-red-600 text-xs mb-2">
                {yearsError && errorMessage}
              </div>
            </div>
            <div className="sm:w-[50%]">
              <label className="text-slate700 text-sm" htmlFor="rate">
                Interest Rate
              </label>
              <div className="relative border border-[hsl(202,86%,30%)] my-2 rounded-md">
                <input
                  onChange={(e) => setRate(e.target.value)}
                  value={rate}
                  className=" block w-full py-1 pl-2 pr-20 cursor-pointer"
                  type="text"
                  name="rate"
                  id="rate"
                />
                <span className="bg-slate100 p-1 absolute top-0 h-8 right-0 flex justify-center px-2 text-slate700 font-extrabold rounded-md">
                  %
                </span>
              </div>
              <div className="text-red-600 text-xs">
                {rateError && errorMessage}
              </div>
            </div>
          </div>
          <div className="my-5">
            <p className="text-sm mb-2 text-slate700">Mortgage Type</p>
            <div className="flex flex-col gap-2">
              {["Repayment", "Interest Only"].map((item, index) => (
                <div
                  onClick={() => setSelected(item)}
                  key={index}
                  className="flex items-center gap-2 border border-slate700 rounded-md px-2 py-1.5 cursor-pointer"
                >
                  {selected === item ? (
                    <div className="w-2 aspect-square bg-myLime rounded-full outline-2 outline-offset-2 outline-myLime"></div>
                  ) : (
                    <div className="w-2 aspect-square border border-slate900 rounded-full"></div>
                  )}
                  <label
                    className="text-sm text-slate900 font-bold"
                    htmlFor="term"
                  >
                    {item}
                  </label>
                  <input
                    className="hidden"
                    type="radio"
                    name="term"
                    id={index}
                    checked={selected === item}
                    onChange={() => setSelected(item)}
                  />
                </div>
              ))}
              <div className="text-red-600 text-xs">
                {selectError && errorMessage}
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              calculateRepayment();
              handleError();
              if (amount && years && rate && selected) {
                setResult(true);
              }
            }}
            className="flex justify-center mx-auto items-center gap-2 w-full sm:w-[50%] lg:w-[80%] sm:mx-0 rounded-full p-3 bg-myLime cursor-pointer hover:bg-myLime/50"
            type="submit"
          >
            <div className="">
              <img
                className="w-[80%]"
                src="/icon-calculator.svg"
                alt="calculator"
              />
            </div>
            <p className="text-sm text-slate900 font-bold">
              Calculate Repayments
            </p>
          </button>
        </section>
      </section>
      <section className="bg-slate900 sm:rounded-b-2xl lg:rounded-bl-[80px] lg:rounded-tr-2xl lg:w-[50%]">
        {result ? (
          <div className="p-5">
            <header className="text-white sm:text-xl font-bold">
              Your results
            </header>
            <p className="text-slate300 text-sm sm:text-base lg:text-sm w-[90%] my-3">
              Your results are shown below based on the information you
              provided. To adjust the results, edit the form and click
              “calculate repayments” again.
            </p>
            <div className="w-ful border-t-2 rounded-t-lg border-myLime bg-[hsl(202,56%,10%)] py-3 rounded-b-lg lg:mt-10">
              <div className="w-[90%] mx-auto my-3">
                <p className="text-sm text-slate300">Your monthly repayments</p>
                <p className="my-2 text-4xl text-myLime font-bold">
                  £{Number(monthlyPayment).toLocaleString()}
                </p>
                <div className="w-full h-[1px] bg-slate100/10 my-2"></div>
                <p className="text-sm text-slate300">
                  Total you will repay over the term
                </p>
                <p className="my-2 text-lg text-white font-bold">
                  £{Number(totalPayment).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:mt-10">
            <div className="w-[40%] mx-auto pt-7 pb-5">
              <img
                className="mx-auto"
                src="/illustration-empty.svg"
                alt="empty"
              />
            </div>
            <div>
              <p className="text-white font-bold text-center text-xl sm:text-2xl lg:text-xl mb-3">
                Results shown here
              </p>
              <p className="text-slate300 text-center text-sm sm:text-base lg:text-sm px-6 pb-5">
                Complete the form and click “calculate repayments” to see what
                your monthly repayments would be.
              </p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
