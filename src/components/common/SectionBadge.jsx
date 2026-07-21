const SectionBadge = ({
  children,
  className = "",
}) => {
  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        bg-red-100
        px-4
        py-2
        text-sm
        font-semibold
        text-primary
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default SectionBadge;