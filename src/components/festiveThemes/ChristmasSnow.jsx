import Snowfall from "react-snowfall";

export default function ChristmasSnow() {
  return (
    <Snowfall
      color="#e0e0e0" // Crisp icy-blue tint (use "#ffffff" for pure white)
      snowflakeCount={80}
      radius={[1.5, 4.5]}
      speed={[0.5, 2.0]}
      wind={[-0.5, 1.5]}
      style={{
        position: "fixed", // Use "absolute" if placing only inside HeroSlider
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
}
