
import { GoogleGenAI, Type } from "@google/genai";
import { SummaryData } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const promptTemplate = (extractedText: string): string => `
あなたは就職・転職支援における面接対策コーチです。
以下のテキストは、ある企業の面接記録から抽出した情報です。この情報を基に、指定されたフォーマットで要点をまとめてください。

【ルール】
- 出力は必ず以下のシート記録をベースにまとめること。
- 情報が不足している場合は「記載なし」と明確に記載すること。
- 各項目は200〜300字程度の日本語で、簡潔かつ実用的にまとめること。
- 外部のインターネット情報は一切使用しないこと。

---
【面接記録からの抽出テキスト】
${extractedText}
---

上記のテキストを分析し、JSON形式で出力してください。
`;

const schema = {
  type: Type.OBJECT,
  properties: {
    idealCandidate: {
      type: Type.STRING,
      description: "企業が求める人物像。抽出テキストを基にまとめる。情報がない場合は「記載なし」とする。",
    },
    companyCulture: {
      type: Type.STRING,
      description: "企業のカルチャー。抽出テキストを基にまとめる。情報がない場合は「記載なし」とする。",
    },
    interviewQuestions: {
      type: Type.STRING,
      description: "1次選考の実際の質問。抽出テキストを基にまとめる。情報がない場合は「記載なし」とする。",
    },
    passReasons: {
      type: Type.STRING,
      description: "通過理由。抽出テキストを基にまとめる。情報がない場合は「記載なし」とする。",
    },
    failReasons: {
      type: Type.STRING,
      description: "お見送り理由。抽出テキストを基にまとめる。情報がない場合は「記載なし」とする。",
    },
  },
  required: ["idealCandidate", "companyCulture", "interviewQuestions", "passReasons", "failReasons"],
};


export const generateSummary = async (extractedText: string): Promise<SummaryData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: promptTemplate(extractedText),
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.3,
      },
    });

    const jsonText = response.text.trim();
    const summary: SummaryData = JSON.parse(jsonText);
    
    return summary;

  } catch (error) {
    console.error("Error generating summary with Gemini:", error);
    throw new Error("AIによるサマリーの生成に失敗しました。時間をおいて再度お試しください。");
  }
};
