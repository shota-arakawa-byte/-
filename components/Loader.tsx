
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <div className="w-12 h-12 border-4 border-t-indigo-500 border-slate-200 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-medium text-slate-600">{message}</p>
    </div>
  );
};

export default Loader;
