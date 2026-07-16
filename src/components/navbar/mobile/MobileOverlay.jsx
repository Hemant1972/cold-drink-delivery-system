const MobileOverlay = ({ isOpen, onClose }) => {
  return (
    <div
      aria-hidden={!isOpen}
      onClick={onClose}
      className={`
        fixed
        inset-0
        z-40
        bg-black/50
        backdrop-blur-sm
        transition-all
        duration-300
        lg:hidden

        ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }
      `}
    />
  );
};

export default MobileOverlay;