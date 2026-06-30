import React from 'react';
import './MethodLock.css';

const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

type MethodLockProps = {
  values?: [number, number, number];
};

export const MethodLock: React.FC<MethodLockProps> = ({ values = [2, 4, 8] }) => {
  return (
    <div className="method-lock-wrap">
      <p className="method-lock-label">工作 3D 鎖</p>

      <div className="combination-lock" aria-label="三段式整合鎖定">
        {values.map((value, dialIndex) => (
          <div className="dial" key={dialIndex}>
            <div
              className="nonagon"
              style={{ transform: `rotateX(${value * 36}deg)` }}
            >
              {numbers.map((num, faceIndex) => (
                <div
                  className={`face face-${faceIndex}`}
                  key={num}
                >
                  <span>{num}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="method-lock-caption">
        診斷問題｜規劃解法｜整合落地
      </p>
    </div>
  );
};