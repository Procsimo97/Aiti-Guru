interface Props {
  loading: boolean;
}

export default function ProgressBar({ loading }: Props) {
  if (!loading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-200 overflow-hidden">
      <div className="h-full bg-primary rounded-r-full animate-[progress_1.5s_ease-in-out_infinite]" />
      <style>{`
        @keyframes progress {
          0% { width: 0; margin-left: 0; }
          50% { width: 60%; margin-left: 20%; }
          100% { width: 0; margin-left: 100%; }
        }
      `}</style>
    </div>
  );
}
