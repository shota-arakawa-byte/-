import React, { useState } from 'react';
import { GitHubIcon } from './icons';

interface FileUploadProps {
  onUrlSubmit: (url: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUrlSubmit }) => {
  const [username, setUsername] = useState('');
  const [repo, setRepo] = useState('');
  const [filePath, setFilePath] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && repo.trim() && filePath.trim()) {
      // Assuming 'main' as the default branch. Could be 'master' for older repos.
      const rawUrl = `https://raw.githubusercontent.com/${username.trim()}/${repo.trim()}/main/${filePath.trim()}`;
      onUrlSubmit(rawUrl);
    }
  };
  
  const canSubmit = !!(username.trim() && repo.trim() && filePath.trim());

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="flex items-center gap-3 mb-4">
        <GitHubIcon />
        <h2 className="text-2xl font-semibold text-slate-700">Step 1: Link GitHub Repository</h2>
      </div>
      <p className="text-slate-500 mb-6 max-w-md">
        公開されているGitHubリポジトリ内のスプレッドシート（.xlsx, .xls）を指定してください。
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-lg flex flex-col gap-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-slate-600 text-left mb-1">
            GitHub Username or Organization
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g., google-gemini"
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            aria-label="GitHub Username or Organization"
          />
        </div>
        <div>
          <label htmlFor="repo" className="block text-sm font-medium text-slate-600 text-left mb-1">
            Repository Name
          </label>
          <input
            id="repo"
            type="text"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
            placeholder="e.g., generative-ai-docs"
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            aria-label="Repository Name"
          />
        </div>
        <div>
          <label htmlFor="filePath" className="block text-sm font-medium text-slate-600 text-left mb-1">
            File Path (from repository root)
          </label>
          <input
            id="filePath"
            type="text"
            value={filePath}
            onChange={(e) => setFilePath(e.target.value)}
            placeholder="e.g., path/to/your/sheet.xlsx"
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            aria-label="File Path"
          />
        </div>
        
        <button
          type="submit"
          className="mt-2 w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!canSubmit}
        >
          シートを読み込む
        </button>
      </form>
       <p className="text-xs text-slate-400 mt-4 max-w-md">
        注意: リポジトリはPublicである必要があります。デフォルトブランチは 'main'として扱われます。
      </p>
    </div>
  );
};

export default FileUpload;