const Spinner = ({ full }) => (
  <div className={full ? "flex items-center justify-center min-h-screen" : "flex justify-center py-8"}>
    <div className="h-8 w-8 rounded-full border-2 border-line border-t-ink animate-spin" />
  </div>
);

export default Spinner;
