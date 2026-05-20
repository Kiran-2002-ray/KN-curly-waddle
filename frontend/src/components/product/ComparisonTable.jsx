const ComparisonTable = ({ items }) => {
  return (
    <div className="comparison-grid">
      <div className="comparison-header"><strong>Feature</strong></div>
      {items.map((item) => (
        <div key={item.feature} className="comparison-row">
          <span>{item.feature}</span>
          <span>{item.value}</span>
          <span>{item.detail}</span>
        </div>
      ))}
    </div>
  );
};

export default ComparisonTable;
