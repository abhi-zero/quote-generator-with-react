function Button({ children, onClick }) {
  return (
    <button className="w-90 h-full bg bg-[#9ede1e] text-black font-bold tracking-wider rounded hover:bg-[#d4e980] hover:text-[#46542a] transition-colors 500ms  ease-in-out p-3 cursor-pointer"
        onClick={onClick}
        >
       
      {children}
    </button>
  );
}

export default Button;
