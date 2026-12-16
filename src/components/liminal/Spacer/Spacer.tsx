type SpacerProps = {
  size?: number;
};

const Spacer = ({ size = 24 }: SpacerProps) => {
  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        height: `${size}px`,
      }}
    />
  );
};

export default Spacer;