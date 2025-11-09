function Text(props) {
  const { as = 'p', className = '', children } = props;
  const Tag = as;

  return (
    <div className="container">
      <Tag className={className}>{children}</Tag>
    </div>
  );
}

export default Text;
