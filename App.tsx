
import React, { useState, useCallback } from 'react';
import type { WorkBook } from 'xlsx';
import { AppState, SummaryData } from './types';
import { getWorkbookFromUrl, getSheetNames, extractTextFromSheet } from './services/spreadsheetService';
import { generateSummary } from './services/geminiService';
import FileUpload from './components/FileUpload';
import SheetSelector from './components/SheetSelector';
import SummaryDisplay from './components/SummaryDisplay';
import Loader from './components/Loader';
import { HeaderIcon } from './components/icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INITIAL);
  const [workbook, setWorkbook] = useState<WorkBook | null>(null);
  const [sheetNames, setSheetNames] = useState<string[]>([]);
  const [selectedSheet, setSelectedSheet] = useState<string | null>(null);
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleReset = () => {
    setAppState(AppState.INITIAL);
    setWorkbook(null);
    setSheetNames([]);
    setSelectedSheet(null);
    setSummary(null);
    setLoadingMessage('');
    setError(null);
  };

  const handleUrlSubmit = useCallback(async (url: string) => {
    try {
      setError(null);
      setLoadingMessage('スプレッドシートを読み込んでいます...');
      setAppState(AppState.PROCESSING);
      const wb = await getWorkbookFromUrl(url);
      setWorkbook(wb);
      const names = getSheetNames(wb);
      if (names.length === 0) {
        throw new Error("スプレッドシートにシートが見つかりませんでした。");
      }
      setSheetNames(names);
      setAppState(AppState.FILE_UPLOADED);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ファイルの処理中にエラーが発生しました。');
      setAppState(AppState.INITIAL);
    } finally {
      setLoadingMessage('');
    }
  }, []);

  const handleSheetSelect = useCallback(async (sheetName: string) => {
    if (!workbook) return;
    try {
      setError(null);
      setSelectedSheet(sheetName);
      setLoadingMessage('面接情報を抽出しています...');
      setAppState(AppState.PROCESSING);
      const extractedText = extractTextFromSheet(workbook, sheetName);

      if (!extractedText.trim()) {
         throw new Error("キーワードに一致する情報がシートから見つかりませんでした。シートの内容を確認してください。");
      }
      
      setLoadingMessage('AIがサマリーを生成中です...');
      const generatedSummary = await generateSummary(extractedText);
      setSummary(generatedSummary);
      setAppState(AppState.SUMMARY_GENERATED);
    } catch (err)
 {
      setError(err instanceof Error ? err.message : 'サマリーの生成中にエラーが発生しました。');
      setAppState(AppState.FILE_UPLOADED); // Revert to sheet selection
    } finally {
      setLoadingMessage('');
    }
  }, [workbook]);
  
  const renderContent = () => {
    if (appState === AppState.PROCESSING) {
      return <Loader message={loadingMessage} />;
    }

    switch (appState) {
      case AppState.INITIAL:
        return <FileUpload onUrlSubmit={handleUrlSubmit} />;
      case AppState.FILE_UPLOADED:
        return <SheetSelector sheetNames={sheetNames} onSelect={handleSheetSelect} />;
      case AppState.SUMMARY_GENERATED:
        return summary && selectedSheet && <SummaryDisplay summary={summary} companyName={selectedSheet} onReset={handleReset} />;
      default:
        return <FileUpload onUrlSubmit={handleUrlSubmit} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <HeaderIcon />
            <h1 className="text-4xl font-bold text-slate-800">Interview Prep AI</h1>
          </div>
          <p className="text-slate-600">面接記録からAIが要点を抽出し、求職者向けのサマリーを生成します。</p>
        </header>
        
        <main className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 min-h-[400px] flex flex-col justify-center transition-all duration-300">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
              <strong className="font-bold">エラー: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          {renderContent()}
        </main>

        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Interview Prep AI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
