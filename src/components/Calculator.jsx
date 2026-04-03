import React, { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const Button = ({ onClick, className = '', children, ...props }) => (
    <button
      onClick={onClick}
      className={`h-16 rounded-lg font-semibold text-lg transition-all duration-150 active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-auto">
      <div className="mb-4">
        <div className="bg-gray-100 rounded-lg p-4 text-right">
          <div className="text-3xl font-mono text-gray-800 min-h-[40px] flex items-center justify-end">
            {display}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-3">
        <Button
          onClick={clear}
          className="col-span-2 bg-red-500 text-white hover:bg-red-600"
        >
          Clear
        </Button>
        <Button
          onClick={() => performOperation('/')}
          className="bg-gray-300 text-gray-800 hover:bg-gray-400"
        >
          ÷
        </Button>
        <Button
          onClick={() => performOperation('*')}
          className="bg-gray-300 text-gray-800 hover:bg-gray-400"
        >
          ×
        </Button>

        <Button
          onClick={() => inputNumber(7)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          7
        </Button>
        <Button
          onClick={() => inputNumber(8)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          8
        </Button>
        <Button
          onClick={() => inputNumber(9)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          9
        </Button>
        <Button
          onClick={() => performOperation('-')}
          className="bg-gray-300 text-gray-800 hover:bg-gray-400"
        >
          −
        </Button>

        <Button
          onClick={() => inputNumber(4)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          4
        </Button>
        <Button
          onClick={() => inputNumber(5)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          5
        </Button>
        <Button
          onClick={() => inputNumber(6)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          6
        </Button>
        <Button
          onClick={() => performOperation('+')}
          className="bg-gray-300 text-gray-800 hover:bg-gray-400"
        >
          +
        </Button>

        <Button
          onClick={() => inputNumber(1)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          1
        </Button>
        <Button
          onClick={() => inputNumber(2)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          2
        </Button>
        <Button
          onClick={() => inputNumber(3)}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          3
        </Button>
        <Button
          onClick={() => performOperation('=')}
          className="row-span-2 bg-blue-500 text-white hover:bg-blue-600"
        >
          =
        </Button>

        <Button
          onClick={() => inputNumber(0)}
          className="col-span-2 bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          0
        </Button>
        <Button
          onClick={inputDecimal}
          className="bg-gray-100 text-gray-800 hover:bg-gray-200"
        >
          .
        </Button>
      </div>
    </div>
  );
};

export default Calculator;
