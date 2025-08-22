
import React, { useState } from 'react';
import { SummaryData } from '../types';
import { CopyIcon, CheckIcon, RefreshIcon } from './icons';

interface SummaryDisplayProps {
  summary: SummaryData;
  companyName: string;
  onReset: () => void;
}

interface SummarySectionProps {
  title: string;
  content: string;
}

const SummarySection: React.FC<SummarySectionProps> = ({ title, content }) => (
  <div className="mb-6">
    <h3 className="text-lg font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-2 mb-3">{title}</h3>
    <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{content}</p>
  </div>
);

const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ summary, companyName, onReset }) => {
  const [copied, setCopied] = useState(false);

  const fullText = `
【${companyName} 面接サマリー】

【企業が求める人物像】
${summary.idealCandidate}

【企業のカルチャー】
${summary.companyCulture}

【1次選考の実際の質問】
${summary.interviewQuestions}

【通過理由】
${summary.passReasons}

【お見送り理由】
${summary.failReasons}
  `.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="w-full animate-fade-in">
      <h2 className="text-3xl font-bold text-slate-800 text-center mb-2">
        {companyName}
      </h2>
      <p className="text-slate-500 text-center mb-8">AIによる面接サマリー</p>

      <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
        <SummarySection title="企業が求める人物像" content={summary.idealCandidate} />
        <SummarySection title="企業のカルチャー" content={summary.companyCulture} />
        <SummarySection title="1次選考の実際の質問" content={summary.interviewQuestions} />
        <SummarySection title="通過理由" content={summary.passReasons} />
        <SummarySection title="お見送り理由" content={summary.failReasons} />
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleCopy}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'コピーしました！' : 'サマリーをコピー'}
        </button>
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition-all duration-200"
        >
          <RefreshIcon />
          はじめからやり直す
        </button>
      </div>
    </div>
  );
};

export default SummaryDisplay;
