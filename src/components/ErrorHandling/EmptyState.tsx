const EmptyState = ({ message }: { message: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
      <p className="text-sm">{message}</p>
    </div>
  );
};

export default EmptyState;
