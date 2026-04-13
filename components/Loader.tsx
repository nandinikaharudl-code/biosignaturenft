export default function Loader({ message = "Connecting to chain..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 glass-card rounded-2xl animate-pulse">
      <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
         <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-blue-500 animate-spin"></div>
         <div className="absolute inset-2 rounded-full border-b-2 border-l-2 border-purple-500 animate-[spin_1.5s_linear_infinite_reverse]"></div>
         <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
      </div>
      <p className="text-sm font-mono text-gray-300 tracking-wide animate-pulse">{message}</p>
    </div>
  );
}
