import "./FourCApproach.css";

const positions = [
  { x: 455, y: 90 },
  { x: 520, y: 210 },
  { x: 520, y: 380 },
  { x: 445, y: 500 },
];

function CircleProgress({ activeStep, onStepChange }) {
  return (
    <div className="circle-progress">
      {/* Outer Blue Arc */}

      <svg className="circle-svg" viewBox="0 0 600 600">
        <defs>
          <linearGradient id="blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f5fc8" />
            <stop offset="100%" stopColor="#27a8ff" />
          </linearGradient>
        </defs>

        {/* Main Arc */}

        <path
          d="
          M210 40
          A280 280 0 0 1
          210 560
          "
          className="outerArc"
        />

        {/* Thin Arc */}

        <path
          d="
          M260 95
          A215 215 0 0 1
          260 505
          "
          className="innerArc"
        />
      </svg>

      {/* Center */}

      <div className="centerCircle">
        <h2>
          DynaTech's
          <br />
          ‘4 C’
          <br />
          Approach
        </h2>
      </div>

      {positions.map((item, index) => (
        <button
          key={index}
          className={`step ${activeStep === index + 1 ? "active" : ""}`}
          style={{
            left: item.x,
            top: item.y,
          }}
          onClick={() => onStepChange(index + 1)}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
}

export default CircleProgress;
