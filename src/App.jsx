import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(0);
  const [customTip, setCustomTip] = useState("");
  const [people, setPeople] = useState(1);
  const [tipAmount, setTipAmount] = useState("0.00");
  const [total, setTotal] = useState("0.00");

  useEffect(() => {
    if (bill > 0 && people > 0) {
      const tipValue = customTip ? Number(customTip) : tip;
      const tipCalc = (bill * tipValue) / 100;
      const totalCalc = Number(bill) + tipCalc;

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTipAmount((tipCalc / people).toFixed(2));
      setTotal((totalCalc / people).toFixed(2));
    }
  }, [bill, tip, customTip, people]);

  const resetHandler = () => {
    setBill("");
    setTip(0);
    setCustomTip("");
    setPeople(1);
    setTipAmount("0.00");
    setTotal("0.00");
  };

  return (
    <div className="app">
      <h1>💸 GST Calculator</h1>

      <div className="card">
        <div className="input-group">
          <label>Bill Amount</label>
          <input
            type="number"
            placeholder="₹ Enter bill"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
          />
        </div>

        <div className="tip-section">
          <label>Select GST %</label>
          <div className="tip-buttons">
            {[5, 10, 15, 25, 50].map((val) => (
              <button
                key={val}
                className={tip === val ? "active" : ""}
                onClick={() => {
                  setTip(val);
                  setCustomTip("");
                }}
              >
                {val}%
              </button>
            ))}
            <input
              type="number"
              placeholder="Custom"
              value={customTip}
              onChange={(e) => {
                setCustomTip(e.target.value);
                setTip(0);
              }}
            />
          </div>
        </div>

        <div className="input-group">
          <label>Number of People</label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
          />
        </div>

        <div className="result">
          <div>
            <p>GST / Person</p>
            <h2>₹{tipAmount}</h2>
          </div>
          <div>
            <p>Total / Person</p>
            <h2>₹{total}</h2>
          </div>
        </div>

        <button className="reset" onClick={resetHandler}>
          RESET
        </button>
      </div>
    </div>
  );
}

export default App;
