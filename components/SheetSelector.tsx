
import React from 'react';
import { BuildingIcon } from './icons';

interface SheetSelectorProps {
  sheetNames: string[];
  onSelect: (sheetName: string) => void;
}

const SheetSelector: React.FC<SheetSelectorProps> = ({ sheetNames, onSelect }) => {
  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-2xl font-semibold text-slate-700 mb-4">Step 2: Select Company</h2>
      <p className="text-slate-500 mb-6 max-w-md text-center">
        利用可能なシート名（企業名一覧）です。情報を確認したい企業を選択してください。
      </p>
      <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sheetNames.map((name) => (
          <button
            key={name}
            onClick={() => onSelect(name)}
            className="flex items-center gap-3 p-4 bg-white rounded-lg border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <BuildingIcon />
            <span className="font-medium text-slate-800 text-left">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SheetSelector;
