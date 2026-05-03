const Loader = () => {
  return (
    <div className="fixed inset-0 bg-dark flex flex-col items-center justify-center z-50">
      <div className="relative w-20 h-20 mb-6">
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
        <div className="absolute inset-3 rounded-full border-4 border-transparent border-b-primary animate-spin animation-delay-150" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
      </div>
      <p className="text-primary text-xl font-semibold tracking-widest animate-pulse">Loading...</p>
    </div>
  )
}

export default Loader
