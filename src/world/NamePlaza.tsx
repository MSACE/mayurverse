const letters: Record<string, string[]> = {
  M: ["10001", "11011", "10101", "10001", "10001"],
  A: ["01110", "10001", "11111", "10001", "10001"],
  Y: ["10001", "01010", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "01110"],
  R: ["11110", "10001", "11110", "10100", "10010"],
};
export function NamePlaza() {
  return (
    <group position={[-4.4, 3.7, 10]}>
      {"MAYUR".split("").flatMap((letter, index) =>
        letters[letter].flatMap((row, y) =>
          row.split("").map((cell, x) =>
            cell === "1" ? (
              <mesh
                key={index + "-" + y + "-" + x}
                position={[(index * 6 + x) * 0.3, -y * 0.3, 0]}
                castShadow
              >
                <boxGeometry args={[0.26, 0.26, 0.35]} />
                <meshStandardMaterial
                  color={index % 2 ? "#ffb24f" : "#31b6ba"}
                  roughness={0.5}
                />
              </mesh>
            ) : null,
          ),
        ),
      )}
    </group>
  );
}
