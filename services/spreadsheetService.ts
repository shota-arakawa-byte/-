
import { read, utils, WorkBook, WorkSheet } from 'xlsx';
import { KEYWORDS_TO_EXTRACT } from '../constants';

declare const XLSX: {
  read: typeof read;
  utils: typeof utils;
};

export const getWorkbookFromUrl = async (url: string): Promise<WorkBook> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`URLからのファイル取得に失敗しました: ${response.status} ${response.statusText}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    const workbook: WorkBook = XLSX.read(arrayBuffer, { type: 'array' });
    return workbook;
  } catch (error) {
    console.error('Error fetching or parsing spreadsheet:', error);
    if (error instanceof TypeError) {
         throw new Error('URLからのスプレッドシートの読み込みに失敗しました。CORSポリシーが原因である可能性があります。公開されているURLか確認してください。');
    }
    throw new Error('スプレッドシートのURLが無効か、またはネットワークエラーが発生しました。');
  }
};

export const getSheetNames = (workbook: WorkBook): string[] => {
  return workbook.SheetNames;
};

export const extractTextFromSheet = (workbook: WorkBook, sheetName: string): string => {
  const worksheet: WorkSheet = workbook.Sheets[sheetName];
  
  if (!worksheet) {
    throw new Error(`Sheet "${sheetName}" not found in the workbook.`);
  }

  const data: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  let extractedContent = '';

  for (const row of data) {
    for (const cell of row) {
      if (cell) {
        const cellText = String(cell);
        const containsKeyword = KEYWORDS_TO_EXTRACT.some(keyword => cellText.includes(keyword));
        if (containsKeyword) {
          extractedContent += cellText + '\n\n';
        }
      }
    }
  }

  return extractedContent.trim();
};
