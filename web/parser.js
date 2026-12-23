'use strict';

const fs = require('fs');
const path = require('path');
const { buildQuestionGroups } = require('./groups');

/**
 * Strip outer formatting tags (e.g. <span style="color: red;">...</span> and **...**)
 * from an option line while preserving inner inline code or text.
 *
 * @param {string} rawText
 * @returns {string}
 */
function cleanOptionWrapper(rawText) {
  let clean = rawText.trim();
  const spanMatch = clean.match(/^<span[^>]*>([\s\S]*)<\/span>$/i);
  if (spanMatch) {
    clean = spanMatch[1].trim();
  }
  const boldMatch = clean.match(/^\*\*([\s\S]*)\*\*$/);
  if (boldMatch) {
    clean = boldMatch[1].trim();
  }
  return clean;
}

/**
 * Parse the IoT Markdown answer bank into structured question objects.
 *
 * @param {string} markdownText
 * @returns {Array<{
 *   id: number,
 *   question: string,
 *   explanation: string | null,
 *   options: Array<{ label: string, text: string, isCorrect: boolean, explanation: string | null }>,
 *   correctLabels: string[],
 *   correctLabel: string | null
 * }>}
 */
function parseMarkdownQuestions(markdownText) {
  if (typeof markdownText !== 'string' || !markdownText.trim()) {
    return [];
  }

  const normalized = markdownText.replace(/^\uFEFF/, '');
  const blocks = normalized.split(/\r?\n(?=###\s+Câu\s+\d+)/);
  const questionBlocks = blocks.filter((b) => /^###\s+Câu\s+\d+/.test(b.trimStart()));

  const questions = [];

  for (const block of questionBlocks) {
    const lines = block.trim().split(/\r?\n/);
    const headerMatch = lines[0].trim().match(/^###\s+Câu\s+(\d+)/);
    if (!headerMatch) {
      continue;
    }

    const id = Number(headerMatch[1]);
    const questionParts = [];
    const options = [];
    const explanationSummaryParts = [];
    const optionExplanations = {};
    let inCodeFence = false;

    for (let i = 1; i < lines.length; i += 1) {
      const rawLine = lines[i].replace(/\r$/, '');
      const line = rawLine.trim();

      if (line.startsWith('```')) {
        questionParts.push(line);
        inCodeFence = !inCodeFence;
        continue;
      }

      if (inCodeFence) {
        questionParts.push(rawLine);
        continue;
      }

      if (!line || line === '---') {
        continue;
      }

      if (line.startsWith('>')) {
        const quoteContent = line.replace(/^>\s?/, '').trim();
        if (!quoteContent) {
          continue;
        }

        const optExpMatch = quoteContent.match(
          /^-\s*\*\*([A-E])(?:\s*\((Đúng|Sai)\))?\s*:?\*\*\s*:?\s*(.*)$/i
        );
        if (optExpMatch) {
          optionExplanations[optExpMatch[1].toUpperCase()] = optExpMatch[3].trim();
          continue;
        }

        const summaryMatch = quoteContent.match(/^\*\*Giải thích\s*:?\*\*\s*:?\s*(.*)$/i);
        if (summaryMatch) {
          if (summaryMatch[1].trim()) {
            explanationSummaryParts.push(summaryMatch[1].trim());
          }
          continue;
        }

        explanationSummaryParts.push(quoteContent);
        continue;
      }

      const optionMatch = line.match(/^- \[( |x|X)\]\s+(.*)$/);
      if (optionMatch) {
        const isCorrect = optionMatch[1].toLowerCase() === 'x';
        const unwrapped = cleanOptionWrapper(optionMatch[2]);
        const labelMatch = unwrapped.match(/^([A-E])\.\s*(.*)$/);
        if (labelMatch) {
          options.push({
            label: labelMatch[1],
            text: labelMatch[2].trim(),
            isCorrect,
            explanation: null,
          });
        }
      } else {
        questionParts.push(line);
      }
    }

    for (const opt of options) {
      opt.explanation = optionExplanations[opt.label] || null;
    }

    const correctLabels = options.filter((o) => o.isCorrect).map((o) => o.label);

    questions.push({
      id,
      question: questionParts.join('\n').trim(),
      explanation: explanationSummaryParts.length > 0 ? explanationSummaryParts.join('\n').trim() : null,
      options,
      correctLabels,
      correctLabel: correctLabels[0] || null,
    });
  }

  return questions;
}

/**
 * Read and parse questions directly from a Markdown file on disk.
 *
 * @param {string} filePath
 * @param {object} [options]
 * @param {string} [options.bankId]
 */
function loadQuestionsFromFile(filePath, options = {}) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const stat = fs.statSync(filePath);
  const questions = parseMarkdownQuestions(raw);
  const baseName = path.basename(filePath).toLowerCase();
  const bankId =
    options.bankId ||
    (baseName.includes('hoi 50')
      ? 'hoi-50'
      : baseName.includes('hoi 60')
        ? 'hoi-60'
        : baseName.includes('mac dinh nang cao')
          ? 'basic-enhanced'
          : baseName.includes('liem nang cao')
            ? 'liem-enhanced'
            : baseName.includes('nang cao')
              ? 'advanced'
              : baseName.includes('liem')
                ? 'liem'
                : 'basic');
  const { groups, questionToGroup } = buildQuestionGroups(questions, bankId);

  for (const q of questions) {
    const grp = questionToGroup.get(q.id);
    q.groupId = grp ? grp.id : null;
    q.groupName = grp ? grp.name : null;
  }

  return {
    total: questions.length,
    bankId,
    sourceFile: path.basename(filePath),
    updatedAt: stat.mtime.toISOString(),
    questions,
    groups,
  };
}

module.exports = {
  parseMarkdownQuestions,
  loadQuestionsFromFile,
};
