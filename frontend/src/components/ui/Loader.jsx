const Loader = ({ size = '100%', className = '' }) => {
  return <div className={`loader-box ${className}`} style={{ width: size, minHeight: '120px' }} />;
};

export default Loader;
