'use strict';

const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { parseMarkdownQuestions, loadQuestionsFromFile } = require('../parser');
const { ADVANCED_QUESTION_GROUPS, LIEM_QUESTION_GROUPS } = require('../groups');
const { createServer } = require('../server');

const SOURCE_MD = path.resolve(__dirname, '..', '..', 'IOT - On tap - Dap an.md');
const ADVANCED_MD = path.resolve(__dirname, '..', '..', 'IOT - On tap nang cao - Dap an.md');
const LIEM_MD = path.resolve(__dirname, '..', '..', 'IOT - On tap cua Liem - Dap an.md');
const BASIC_ENHANCED_MD = path.resolve(
  __dirname,
  '..',
  '..',
  'IOT - On tap mac dinh nang cao - Dap an.md'
);
const LIEM_ENHANCED_MD = path.resolve(
  __dirname,
  '..',
  '..',
  'IOT - On tap cua Liem nang cao - Dap an.md'
);
const HOI_50_MD = path.resolve(__dirname, '..', '..', 'IOT - De cua Hoi 50 cau - Dap an.md');
const HOI_60_MD = path.resolve(__dirname, '..', '..', 'IOT - De cua Hoi 60 cau - Dap an.md');

describe('Markdown Answer Bank Parser', () => {
  it('parses all 115 questions cleanly without leftover HTML or markdown wrappers', () => {
    const result = loadQuestionsFromFile(SOURCE_MD);

    assert.equal(result.total, 115);
    assert.equal(result.questions.length, 115);
    assert.equal(result.sourceFile, 'IOT - On tap - Dap an.md');

    result.questions.forEach((q, idx) => {
      assert.equal(q.id, idx + 1, `Expected sequential id ${idx + 1}`);
      assert.ok(q.question.length > 0, `Question ${q.id} text should not be empty`);
      assert.equal(q.explanation, null, `Basic Q${q.id} should keep explanation null`);
      assert.equal(q.options.length, 4, `Question ${q.id} should have 4 options`);
      assert.deepEqual(
        q.options.map((o) => o.label),
        ['A', 'B', 'C', 'D'],
        `Question ${q.id} option labels must be A..D`
      );
      assert.equal(q.correctLabels.length, 1, `Question ${q.id} should have 1 correct answer`);
      assert.ok(q.correctLabel, `Question ${q.id} should have correctLabel`);

      for (const opt of q.options) {
        assert.ok(opt.text.length > 0, `Question ${q.id} option ${opt.label} should not be empty`);
        assert.equal(opt.explanation, null, `Basic Q${q.id} ${opt.label} explanation should be null`);
        assert.ok(!opt.text.includes('<span'), `Leftover <span in Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('</span>'), `Leftover </span> in Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('**'), `Leftover ** in Q${q.id} ${opt.label}`);
      }
    });

    const q112 = result.questions[111];
    assert.ok(q112.question.includes('`PubSubClient.h`'));

    const q115 = result.questions[114];
    assert.ok(q115.question.includes('`{"temperature": 26.5}`'));
    assert.equal(q115.options[0].text, '`ArduinoJson`');
    assert.equal(q115.correctLabel, 'A');

    // Verify 7 knowledge groups cover all 115 questions cleanly
    assert.equal(result.groups.length, 7);
    const groupedIds = result.groups.flatMap((g) => g.questionIds);
    assert.equal(groupedIds.length, 115);
    assert.equal(new Set(groupedIds).size, 115);
    for (const q of result.questions) {
      assert.ok(q.groupId, `Missing groupId on Q${q.id}`);
      assert.ok(q.groupName, `Missing groupName on Q${q.id}`);
    }
  });

  it('parses all 120 advanced questions cleanly with 5 chapter groups, style rules, and balanced answers', () => {
    const result = loadQuestionsFromFile(ADVANCED_MD, { bankId: 'advanced' });

    assert.equal(result.total, 120);
    assert.equal(result.bankId, 'advanced');
    assert.equal(result.questions.length, 120);
    assert.equal(result.sourceFile, 'IOT - On tap nang cao - Dap an.md');

    const dist = { A: 0, B: 0, C: 0, D: 0 };
    let longestCorrectCount = 0;
    const stripInlineCode = (str) => String(str || '').replace(/`[^`]*`/g, '');
    const slideOrChapterRe = /\b(?:Slide\s*\d+|Chương\s*\d+)\b/i;
    const hardcodedLetterRe = /\b(?:phương án|đáp án|lựa chọn|chọn)\s+[A-D]\b/i;

    for (const grp of ADVANCED_QUESTION_GROUPS) {
      assert.ok(!grp.name.includes('&'), `Unexpected '&' in group name: ${grp.name}`);
      assert.ok(!grp.shortName.includes('&'), `Unexpected '&' in group shortName: ${grp.shortName}`);
      assert.ok(!grp.description.includes('&'), `Unexpected '&' in group description: ${grp.description}`);
    }

    result.questions.forEach((q, idx) => {
      assert.equal(q.id, idx + 1, `Expected sequential id ${idx + 1}`);
      assert.ok(q.question.length > 15, `Question ${q.id} text should not be too short`);
      assert.ok(!q.question.includes('## '), `Heading leaked into Q${q.id}`);
      assert.ok(!q.question.includes('Giải thích'), `Explanation leaked into stem Q${q.id}`);
      assert.ok(!q.question.includes('\n>'), `Blockquote leaked into stem Q${q.id}`);
      assert.ok(!slideOrChapterRe.test(q.question), `Slide/chapter reference in Q${q.id} stem`);
      assert.ok(!stripInlineCode(q.question).includes('&'), `Forbidden '&' in Q${q.id} stem`);
      assert.ok(
        typeof q.explanation === 'string' && q.explanation.length > 15,
        `Question ${q.id} should have non-empty explanation summary`
      );
      assert.ok(!q.explanation.includes('**'), `Leftover ** in Q${q.id} explanation summary`);
      assert.ok(!slideOrChapterRe.test(q.explanation), `Slide/chapter reference in Q${q.id} summary`);
      assert.ok(!stripInlineCode(q.explanation).includes('&'), `Forbidden '&' in Q${q.id} summary`);
      assert.ok(
        !hardcodedLetterRe.test(stripInlineCode(q.explanation)),
        `Hardcoded option letter in Q${q.id} summary`
      );
      assert.equal(q.options.length, 4, `Question ${q.id} should have 4 options`);
      assert.deepEqual(
        q.options.map((o) => o.label),
        ['A', 'B', 'C', 'D'],
        `Question ${q.id} option labels must be A..D`
      );
      assert.equal(q.correctLabels.length, 1, `Question ${q.id} should have 1 correct answer`);
      assert.ok(q.correctLabel, `Question ${q.id} should have correctLabel`);
      dist[q.correctLabel] += 1;

      const lens = {};
      for (const opt of q.options) {
        assert.ok(opt.text.length > 0, `Question ${q.id} option ${opt.label} should not be empty`);
        assert.ok(!opt.text.includes('<span'), `Leftover <span in Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('</span>'), `Leftover </span> in Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('**'), `Leftover ** in Q${q.id} ${opt.label}`);
        assert.ok(!stripInlineCode(opt.text).includes('&'), `Forbidden '&' in Q${q.id} ${opt.label}`);
        assert.ok(
          typeof opt.explanation === 'string' && opt.explanation.length > 10,
          `Question ${q.id} option ${opt.label} should have explanation`
        );
        assert.ok(
          !opt.explanation.includes('**'),
          `Leftover ** in Q${q.id} ${opt.label} explanation`
        );
        assert.ok(
          !slideOrChapterRe.test(opt.explanation),
          `Slide/chapter reference in Q${q.id} ${opt.label} explanation`
        );
        assert.ok(
          !stripInlineCode(opt.explanation).includes('&'),
          `Forbidden '&' in Q${q.id} ${opt.label} explanation`
        );
        assert.ok(
          !hardcodedLetterRe.test(stripInlineCode(opt.explanation)),
          `Hardcoded option letter in Q${q.id} ${opt.label} explanation`
        );
        lens[opt.label] = opt.text.replace(/`/g, '').trim().length;
      }

      const correctLen = lens[q.correctLabel];
      const wrongLens = ['A', 'B', 'C', 'D']
        .filter((l) => l !== q.correctLabel)
        .map((l) => lens[l]);
      const avgWrong = wrongLens.reduce((a, b) => a + b, 0) / 3;
      assert.ok(
        correctLen / avgWrong <= 1.65,
        `Q${q.id} correct/wrong length ratio ${(correctLen / avgWrong).toFixed(2)} exceeds 1.65`
      );
      if (correctLen > Math.max(...wrongLens)) {
        longestCorrectCount += 1;
      }
    });

    assert.ok(
      longestCorrectCount / result.questions.length <= 0.4,
      `Longest-option-is-correct rate ${(longestCorrectCount / result.questions.length).toFixed(2)} exceeds 0.40`
    );

    // Cross-check raw Markdown (Đúng)/(Sai) tags against checkbox correctness
    const rawAdv = fs.readFileSync(ADVANCED_MD, 'utf8').replace(/^\uFEFF/, '');
    const rawBlocks = rawAdv
      .split(/\r?\n(?=###\s+Câu\s+\d+)/)
      .filter((b) => /^###\s+Câu\s+\d+/.test(b.trimStart()));
    assert.equal(rawBlocks.length, 120);
    rawBlocks.forEach((blk, idx) => {
      const q = result.questions[idx];
      const tagMatches = [...blk.matchAll(/^>\s*-\s*\*\*([A-D])\s*\((Đúng|Sai)\):\*\*/gm)];
      assert.equal(tagMatches.length, 4, `Expected 4 explanation lines in raw Q${q.id}`);
      const rightTags = tagMatches.filter((m) => m[2] === 'Đúng').map((m) => m[1]);
      assert.deepEqual(rightTags, [q.correctLabel], `Tag mismatch in Q${q.id}`);
    });

    for (const letter of ['A', 'B', 'C', 'D']) {
      assert.ok(dist[letter] >= 24, `Expected balanced count >= 24 for ${letter}, got ${dist[letter]}`);
    }

    assert.equal(result.groups.length, 5);
    assert.deepEqual(
      result.groups.map((g) => g.questionIds.length),
      [20, 25, 35, 20, 20]
    );
    const groupedIds = result.groups.flatMap((g) => g.questionIds);
    assert.equal(groupedIds.length, 120);
    assert.equal(new Set(groupedIds).size, 120);
    for (const q of result.questions) {
      assert.ok(q.groupId && q.groupId.startsWith('adv-ch'), `Expected adv-ch* groupId on Q${q.id}`);
      assert.ok(q.groupName, `Missing groupName on Q${q.id}`);
    }
  });

  it('parses blockquote explanations into question and option fields cleanly', () => {
    const sampleMd = [
      '# Demo',
      '',
      '---',
      '',
      '### Câu 1',
      'Giao thức nào chạy trên `UDP`?',
      '',
      '- [ ] A. MQTT',
      '- [x] <span style="color: red;">**B. CoAP**</span>',
      '- [ ] C. HTTP',
      '- [ ] D. XMPP',
      '',
      '> **Giải thích:** Theo bảng so sánh Chương 2, chỉ `CoAP` chạy trên UDP.',
      '> - **A (Sai):** MQTT chạy trên TCP.',
      '> - **B (Đúng):** CoAP chạy trên UDP và rất nhẹ.',
      '> - **C (Sai):** HTTP chạy trên TCP.',
      '> - **D (Sai):** XMPP chạy trên TCP.',
      '',
      '---',
    ].join('\n');

    const parsed = parseMarkdownQuestions(sampleMd);
    assert.equal(parsed.length, 1);
    assert.equal(parsed[0].question, 'Giao thức nào chạy trên `UDP`?');
    assert.equal(parsed[0].explanation, 'Theo bảng so sánh Chương 2, chỉ `CoAP` chạy trên UDP.');
    assert.equal(parsed[0].options[0].explanation, 'MQTT chạy trên TCP.');
    assert.equal(parsed[0].options[1].explanation, 'CoAP chạy trên UDP và rất nhẹ.');
    assert.equal(parsed[0].options[2].explanation, 'HTTP chạy trên TCP.');
    assert.equal(parsed[0].options[3].explanation, 'XMPP chạy trên TCP.');
  });

  it('parses all 240 Liem questions cleanly with 5 CLO groups and explanations', () => {
    const result = loadQuestionsFromFile(LIEM_MD);

    assert.equal(result.total, 240);
    assert.equal(result.bankId, 'liem');
    assert.equal(result.questions.length, 240);
    assert.equal(result.sourceFile, 'IOT - On tap cua Liem - Dap an.md');

    const hardcodedLetterRe = /\b(?:phương án|đáp án|lựa chọn|chọn)\s+[A-D]\b/i;

    for (const grp of LIEM_QUESTION_GROUPS) {
      assert.ok(!grp.name.includes('&'), `Unexpected '&' in group name: ${grp.name}`);
      assert.ok(!grp.shortName.includes('&'), `Unexpected '&' in group shortName: ${grp.shortName}`);
      assert.ok(!grp.description.includes('&'), `Unexpected '&' in group description: ${grp.description}`);
    }

    result.questions.forEach((q, idx) => {
      assert.equal(q.id, idx + 1, `Expected sequential id ${idx + 1}`);
      assert.ok(q.question.length > 10, `Question ${q.id} text should not be too short`);
      assert.ok(!q.question.includes('## '), `Heading leaked into Q${q.id}`);
      assert.ok(!q.question.includes('\n>'), `Blockquote leaked into stem Q${q.id}`);
      assert.ok(!q.question.includes('\uFFFD'), `Replacement char in Q${q.id}`);
      assert.ok(
        typeof q.explanation === 'string' && q.explanation.length > 15,
        `Question ${q.id} should have non-empty explanation summary`
      );
      assert.ok(!q.explanation.includes('**'), `Leftover ** in Q${q.id} explanation`);
      assert.ok(
        !hardcodedLetterRe.test(q.explanation.replace(/`[^`]*`/g, '')),
        `Hardcoded option letter in Q${q.id} explanation`
      );
      assert.equal(q.options.length, 4, `Question ${q.id} should have 4 options`);
      assert.deepEqual(
        q.options.map((o) => o.label),
        ['A', 'B', 'C', 'D'],
        `Question ${q.id} option labels must be A..D`
      );
      assert.equal(q.correctLabels.length, 1, `Question ${q.id} should have 1 correct answer`);
      assert.ok(q.correctLabel, `Question ${q.id} should have correctLabel`);

      for (const opt of q.options) {
        assert.ok(opt.text.length > 0, `Question ${q.id} option ${opt.label} should not be empty`);
        assert.ok(!opt.text.includes('<span'), `Leftover <span in Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('</span>'), `Leftover </span> in Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('**'), `Leftover ** in Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('\uFFFD'), `Replacement char in Q${q.id} ${opt.label}`);
      }
    });

    assert.equal(result.groups.length, 5);
    assert.deepEqual(
      result.groups.map((g) => g.questionIds.length),
      [50, 48, 47, 49, 46]
    );
    const groupedIds = result.groups.flatMap((g) => g.questionIds);
    assert.equal(groupedIds.length, 240);
    assert.equal(new Set(groupedIds).size, 240);
    for (const q of result.questions) {
      assert.ok(q.groupId && q.groupId.startsWith('liem-clo'), `Expected liem-clo* groupId on Q${q.id}`);
      assert.ok(q.groupName, `Missing groupName on Q${q.id}`);
    }
  });

  it('parses all 115 basic-enhanced questions with verbatim stems and balanced options', () => {
    const orig = loadQuestionsFromFile(SOURCE_MD);
    const enhanced = loadQuestionsFromFile(BASIC_ENHANCED_MD);

    assert.equal(enhanced.total, 115);
    assert.equal(enhanced.bankId, 'basic-enhanced');
    assert.equal(enhanced.questions.length, 115);
    assert.equal(enhanced.sourceFile, 'IOT - On tap mac dinh nang cao - Dap an.md');

    let longestStrict = 0;
    const bilingualIds = new Set([
      2, 4, 5, 6, 7, 8, 9, 14, 17, 18, 21, 22, 24, 31, 38, 40,
      42, 46, 47, 49, 51, 53, 68, 72, 74, 79, 80,
      83, 84, 90, 92, 94, 95, 96, 97, 98, 99, 100, 106, 111, 112, 113,
    ]);

    enhanced.questions.forEach((q, idx) => {
      const origQ = orig.questions[idx];
      assert.equal(q.id, origQ.id);
      assert.equal(q.question, origQ.question, `Stem mismatch on Q${q.id}`);
      assert.equal(q.correctLabel, origQ.correctLabel, `Correct label mismatch on Q${q.id}`);
      assert.equal(q.explanation, null, `Q${q.id} explanation should stay null`);
      assert.equal(q.options.length, 4);

      const lens = {};
      const hasParen = {};
      for (const opt of q.options) {
        assert.ok(opt.text.length > 0, `Empty option ${opt.label} on Q${q.id}`);
        assert.equal(opt.explanation, null, `Option explanation should stay null on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('<span'), `Leftover <span on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('</span>'), `Leftover </span> on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('**'), `Leftover ** on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('\uFFFD'), `Replacement char on Q${q.id} ${opt.label}`);
        assert.ok(!/tụcc|họcc/i.test(opt.text), `Typo found on Q${q.id} ${opt.label}`);
        lens[opt.label] = opt.text.replace(/`/g, '').trim().length;
        hasParen[opt.label] = /\([^)]+\)/.test(opt.text);
      }

      if (bilingualIds.has(q.id)) {
        assert.ok(
          ['A', 'B', 'C', 'D'].every((l) => hasParen[l]),
          `Expected 4/4 bilingual parentheticals on Q${q.id}`
        );
      } else {
        const wrongHasParen = ['A', 'B', 'C', 'D']
          .filter((l) => l !== q.correctLabel)
          .some((l) => hasParen[l]);
        assert.ok(
          !(hasParen[q.correctLabel] && !wrongHasParen),
          `Parenthetical tell on Q${q.id}: only correct option has (...)`
        );
      }

      const cLen = lens[q.correctLabel];
      const wLens = ['A', 'B', 'C', 'D'].filter((l) => l !== q.correctLabel).map((l) => lens[l]);
      const avgW = wLens.reduce((a, b) => a + b, 0) / 3;
      assert.ok(cLen / avgW <= 1.55, `Q${q.id} length ratio ${(cLen / avgW).toFixed(2)} exceeds 1.55`);
      if (cLen > Math.max(...wLens)) longestStrict += 1;
    });

    assert.ok(
      longestStrict / enhanced.questions.length <= 0.35,
      `Strictly-longest correct rate ${(longestStrict / enhanced.questions.length).toFixed(2)} exceeds 0.35`
    );

    assert.equal(enhanced.groups.length, 7);
    const groupedIds = enhanced.groups.flatMap((g) => g.questionIds);
    assert.equal(groupedIds.length, 115);
    assert.equal(new Set(groupedIds).size, 115);
  });

  it('parses all 240 Liem-enhanced questions with verbatim stems, correct texts, explanations, and balanced options', () => {
    const orig = loadQuestionsFromFile(LIEM_MD);
    const enhanced = loadQuestionsFromFile(LIEM_ENHANCED_MD);

    assert.equal(enhanced.total, 240);
    assert.equal(enhanced.bankId, 'liem-enhanced');
    assert.equal(enhanced.questions.length, 240);
    assert.equal(enhanced.sourceFile, 'IOT - On tap cua Liem nang cao - Dap an.md');

    const dist = { A: 0, B: 0, C: 0, D: 0 };
    let longestStrict = 0;

    enhanced.questions.forEach((q, idx) => {
      const origQ = orig.questions[idx];
      const origCorrectOpt = origQ.options.find((o) => o.label === origQ.correctLabel);
      const newCorrectOpt = q.options.find((o) => o.label === q.correctLabel);

      assert.equal(q.id, origQ.id);
      assert.equal(q.question, origQ.question, `Stem mismatch on Q${q.id}`);
      assert.equal(newCorrectOpt.text, origCorrectOpt.text, `Correct option text mismatch on Q${q.id}`);
      assert.equal(q.explanation, origQ.explanation, `Explanation mismatch on Q${q.id}`);
      assert.equal(q.options.length, 4);
      assert.deepEqual(
        q.options.map((o) => o.label),
        ['A', 'B', 'C', 'D']
      );
      assert.equal(q.correctLabels.length, 1);
      dist[q.correctLabel] += 1;

      const texts = q.options.map((o) => o.text.trim().toLowerCase());
      assert.equal(new Set(texts).size, 4, `Duplicate option texts on Q${q.id}`);

      const lens = {};
      const hasParen = {};
      for (const opt of q.options) {
        assert.ok(opt.text.length > 0, `Empty option ${opt.label} on Q${q.id}`);
        assert.ok(!opt.text.includes('<span'), `Leftover <span on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('</span>'), `Leftover </span> on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('**'), `Leftover ** on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('\uFFFD'), `Replacement char on Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('## '), `Heading leaked into Q${q.id} ${opt.label}`);
        lens[opt.label] = opt.text.replace(/`/g, '').trim().length;
        hasParen[opt.label] = /\([^)]+\)/.test(opt.text);
      }

      if (/\([^)]+\)/.test(origCorrectOpt.text)) {
        assert.ok(
          ['A', 'B', 'C', 'D'].every((l) => hasParen[l]),
          `Expected 4/4 parenthetical symmetry on Q${q.id}`
        );
      }

      const cLen = lens[q.correctLabel];
      const wLens = ['A', 'B', 'C', 'D'].filter((l) => l !== q.correctLabel).map((l) => lens[l]);
      const avgW = wLens.reduce((a, b) => a + b, 0) / 3;
      assert.ok(cLen / avgW <= 1.5, `Q${q.id} length ratio ${(cLen / avgW).toFixed(2)} exceeds 1.50`);
      if (cLen > Math.max(...wLens)) longestStrict += 1;
    });

    assert.ok(
      longestStrict / enhanced.questions.length <= 0.3,
      `Strictly-longest correct rate ${(longestStrict / enhanced.questions.length).toFixed(2)} exceeds 0.30`
    );

    for (const letter of ['A', 'B', 'C', 'D']) {
      assert.ok(dist[letter] >= 55, `Expected balanced count >= 55 for ${letter}, got ${dist[letter]}`);
    }

    assert.equal(enhanced.groups.length, 5);
    assert.deepEqual(
      enhanced.groups.map((g) => g.questionIds.length),
      [50, 48, 47, 49, 46]
    );
    const groupedIds = enhanced.groups.flatMap((g) => g.questionIds);
    assert.equal(groupedIds.length, 240);
    assert.equal(new Set(groupedIds).size, 240);
    for (const q of enhanced.questions) {
      assert.ok(q.groupId && q.groupId.startsWith('liem-clo'), `Expected liem-clo* groupId on Q${q.id}`);
      assert.ok(q.groupName, `Missing groupName on Q${q.id}`);
    }
  });

  it('parses all 50 Hoi-50 questions (A-E) with corrected answers, code block, SVG images, and 5 groups', () => {
    const result = loadQuestionsFromFile(HOI_50_MD);

    assert.equal(result.total, 50);
    assert.equal(result.bankId, 'hoi-50');
    assert.equal(result.questions.length, 50);
    assert.equal(result.sourceFile, 'IOT - De cua Hoi 50 cau - Dap an.md');

    const hardcodedLetterRe = /\b(?:phương án|đáp án|lựa chọn|chọn)\s+[A-E]\b/i;

    result.questions.forEach((q, idx) => {
      assert.equal(q.id, idx + 1, `Expected sequential id ${idx + 1}`);
      assert.ok(q.question.length > 10, `Question ${q.id} text should not be too short`);
      assert.ok(!q.question.includes('\uFFFD'), `Replacement char in Hoi-50 Q${q.id}`);
      assert.ok(
        typeof q.explanation === 'string' && q.explanation.length > 15,
        `Hoi-50 Q${q.id} should have non-empty explanation`
      );
      assert.ok(
        !hardcodedLetterRe.test(q.explanation.replace(/`[^`]*`/g, '')),
        `Hardcoded option letter in Hoi-50 Q${q.id} explanation`
      );
      assert.equal(q.options.length, 5, `Hoi-50 Q${q.id} should have 5 options A..E`);
      assert.deepEqual(
        q.options.map((o) => o.label),
        ['A', 'B', 'C', 'D', 'E'],
        `Hoi-50 Q${q.id} option labels must be A..E`
      );
      assert.equal(q.correctLabels.length, 1, `Hoi-50 Q${q.id} should have 1 correct answer`);
      for (const opt of q.options) {
        assert.ok(opt.text.length > 0, `Empty option ${opt.label} on Hoi-50 Q${q.id}`);
        assert.ok(!opt.text.includes('<span'), `Leftover <span on Hoi-50 Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('**'), `Leftover ** on Hoi-50 Q${q.id} ${opt.label}`);
        assert.ok(!opt.text.includes('\uFFFD'), `Replacement char on Hoi-50 Q${q.id} ${opt.label}`);
      }
    });

    const expectedCorrections = {
      4: 'E',
      7: 'E',
      8: 'E',
      9: 'D',
      18: 'C',
      21: 'A',
      22: 'E',
      24: 'B',
      25: 'B',
      27: 'A',
      28: 'A',
      30: 'B',
      32: 'B',
      33: 'A',
      34: 'B',
      35: 'C',
      36: 'A',
      37: 'B',
      50: 'D',
    };
    for (const [idStr, letter] of Object.entries(expectedCorrections)) {
      const q = result.questions[Number(idStr) - 1];
      assert.equal(q.correctLabel, letter, `Expected Hoi-50 Q${idStr} correct answer ${letter}`);
    }
    assert.equal(result.questions[49].options[3].text, 'OSI Model');
    assert.ok(result.questions[27].question.includes('/images/hoi50-q28-led-matrix-spi.svg'));
    assert.ok(result.questions[28].question.includes('/images/hoi50-q29-arduino-lcd-i2c.svg'));
    assert.ok(result.questions[44].question.includes('```cpp'));
    assert.ok(result.questions[44].question.includes('digitalWrite(LED01, HIGH);'));

    assert.equal(result.groups.length, 5);
    assert.deepEqual(
      result.groups.map((g) => g.questionIds.length),
      [13, 4, 14, 16, 3]
    );
    const groupedIds = result.groups.flatMap((g) => g.questionIds);
    assert.equal(groupedIds.length, 50);
    assert.equal(new Set(groupedIds).size, 50);
  });

  it('parses all 60 Hoi-60 questions (A-D) with fixed typos, verified answers, and 4 groups', () => {
    const result = loadQuestionsFromFile(HOI_60_MD);

    assert.equal(result.total, 60);
    assert.equal(result.bankId, 'hoi-60');
    assert.equal(result.questions.length, 60);
    assert.equal(result.sourceFile, 'IOT - De cua Hoi 60 cau - Dap an.md');

    const expectedKey = [
      'D', 'B', 'B', 'D', 'D', 'B', 'D', 'C', 'B', 'A',
      'C', 'C', 'B', 'C', 'A', 'B', 'C', 'B', 'A', 'D',
      'D', 'B', 'C', 'B', 'B', 'C', 'B', 'D', 'A', 'D',
      'C', 'B', 'B', 'A', 'D', 'B', 'A', 'A', 'B', 'C',
      'D', 'C', 'B', 'D', 'D', 'B', 'D', 'C', 'B', 'B',
      'C', 'D', 'B', 'B', 'A', 'B', 'A', 'B', 'C', 'B',
    ];

    result.questions.forEach((q, idx) => {
      assert.equal(q.id, idx + 1, `Expected sequential id ${idx + 1}`);
      assert.equal(q.correctLabel, expectedKey[idx], `Expected Hoi-60 Q${q.id} answer ${expectedKey[idx]}`);
      assert.equal(q.options.length, 4, `Hoi-60 Q${q.id} should have 4 options A..D`);
      assert.deepEqual(
        q.options.map((o) => o.label),
        ['A', 'B', 'C', 'D']
      );
      assert.ok(
        typeof q.explanation === 'string' && q.explanation.length > 15,
        `Hoi-60 Q${q.id} should have non-empty explanation`
      );
      assert.ok(!q.question.includes('\uFFFD'), `Replacement char in Hoi-60 Q${q.id}`);
      for (const opt of q.options) {
        assert.ok(opt.text.length > 0);
        assert.ok(!opt.text.includes('<span'));
        assert.ok(!opt.text.includes('**'));
      }
    });

    assert.ok(result.questions[1].question.includes('Encryption/Integrity Verification'));
    assert.equal(result.questions[4].options[1].text, 'Windows Azure.');
    assert.equal(result.questions[4].options[2].text, 'Salesforce.');
    assert.equal(result.questions[46].options[2].text, 'Windows IoT.');
    assert.equal(result.questions[46].options[3].text, 'FreeRTOS.');

    assert.equal(result.groups.length, 4);
    assert.deepEqual(
      result.groups.map((g) => g.questionIds.length),
      [12, 12, 16, 20]
    );
    const groupedIds = result.groups.flatMap((g) => g.questionIds);
    assert.equal(groupedIds.length, 60);
    assert.equal(new Set(groupedIds).size, 60);
  });
});

describe('Local HTTP Server API & Static Files', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'iot-quiz-test-'));
  const tmpStatePath = path.join(tmpDir, 'state.json');
  let server;
  let baseUrl;

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('serves /api/questions, /api/state GET/PUT, validates bad state, and serves index.html', async () => {
    server = createServer({
      questionsPath: SOURCE_MD,
      advancedQuestionsPath: ADVANCED_MD,
      liemQuestionsPath: LIEM_MD,
      basicEnhancedQuestionsPath: BASIC_ENHANCED_MD,
      liemEnhancedQuestionsPath: LIEM_ENHANCED_MD,
      hoi50QuestionsPath: HOI_50_MD,
      hoi60QuestionsPath: HOI_60_MD,
      statePath: tmpStatePath,
    });

    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const addr = server.address();
    baseUrl = `http://127.0.0.1:${addr.port}`;

    // 1. Static index.html and SVG wiring diagrams
    const htmlRes = await fetch(`${baseUrl}/`);
    assert.equal(htmlRes.status, 200);
    assert.match(htmlRes.headers.get('content-type'), /text\/html/);
    const html = await htmlRes.text();
    assert.ok(html.includes('Ôn tập Trắc nghiệm IoT'));
    assert.ok(html.includes('id="bank-switcher"'));

    for (const svgPath of [
      '/images/hoi50-q28-led-matrix-spi.svg',
      '/images/hoi50-q29-arduino-lcd-i2c.svg',
    ]) {
      const svgRes = await fetch(`${baseUrl}${svgPath}`);
      assert.equal(svgRes.status, 200, `Expected 200 for ${svgPath}`);
      assert.match(svgRes.headers.get('content-type'), /image\/svg\+xml/);
    }

    // 2. GET /api/banks (5 untouched existing banks + 2 new banks)
    const bRes = await fetch(`${baseUrl}/api/banks`);
    assert.equal(bRes.status, 200);
    const bData = await bRes.json();
    assert.equal(bData.defaultBankId, 'basic');
    assert.equal(bData.banks.length, 7);
    assert.deepEqual(
      bData.banks.map((b) => [b.id, b.name, b.total, b.available]),
      [
        ['basic', 'Đề kiểm tra của thầy', 115, true],
        ['basic-enhanced', 'Đề kiểm tra của thầy nâng cao', 115, true],
        ['liem', 'Đề ôn tập của trường', 240, true],
        ['liem-enhanced', 'Đề ôn tập của trường nâng cao', 240, true],
        ['advanced', 'Đề kiểm tra AI tạo dựa trên tài liệu trường', 120, true],
        ['hoi-50', 'Đề của Hội 50 câu', 50, true],
        ['hoi-60', 'Đề của Hội 60 câu', 60, true],
      ]
    );

    // 3. GET /api/questions (basic default + advanced + unknown 404)
    const qRes = await fetch(`${baseUrl}/api/questions`);
    assert.equal(qRes.status, 200);
    const qData = await qRes.json();
    assert.equal(qData.total, 115);
    assert.equal(qData.questions.length, 115);
    assert.equal(qData.groups.length, 7);
    assert.ok(qData.questions[0].groupId);
    assert.ok(qData.questions[0].groupName);
    assert.equal(qData.questions[0].explanation, null);

    const qAdvRes = await fetch(`${baseUrl}/api/questions?bank=advanced`);
    assert.equal(qAdvRes.status, 200);
    const qAdvData = await qAdvRes.json();
    assert.equal(qAdvData.bankId, 'advanced');
    assert.equal(qAdvData.total, 120);
    assert.equal(qAdvData.questions.length, 120);
    assert.equal(qAdvData.groups.length, 5);
    assert.ok(qAdvData.questions[0].explanation && qAdvData.questions[0].explanation.length > 15);
    assert.ok(qAdvData.questions[0].options.every((opt) => opt.explanation && opt.explanation.length > 10));

    const qLiemRes = await fetch(`${baseUrl}/api/questions?bank=liem`);
    assert.equal(qLiemRes.status, 200);
    const qLiemData = await qLiemRes.json();
    assert.equal(qLiemData.bankId, 'liem');
    assert.equal(qLiemData.total, 240);
    assert.equal(qLiemData.questions.length, 240);
    assert.equal(qLiemData.groups.length, 5);
    assert.ok(qLiemData.questions[0].explanation && qLiemData.questions[0].explanation.length > 15);

    const qBeRes = await fetch(`${baseUrl}/api/questions?bank=basic-enhanced`);
    assert.equal(qBeRes.status, 200);
    const qBeData = await qBeRes.json();
    assert.equal(qBeData.bankId, 'basic-enhanced');
    assert.equal(qBeData.total, 115);
    assert.equal(qBeData.questions.length, 115);
    assert.equal(qBeData.groups.length, 7);
    assert.equal(qBeData.questions[0].explanation, null);

    const qLeRes = await fetch(`${baseUrl}/api/questions?bank=liem-enhanced`);
    assert.equal(qLeRes.status, 200);
    const qLeData = await qLeRes.json();
    assert.equal(qLeData.bankId, 'liem-enhanced');
    assert.equal(qLeData.total, 240);
    assert.equal(qLeData.questions.length, 240);
    assert.equal(qLeData.groups.length, 5);
    assert.ok(qLeData.questions[0].explanation && qLeData.questions[0].explanation.length > 15);

    const qHoi50Res = await fetch(`${baseUrl}/api/questions?bank=hoi-50`);
    assert.equal(qHoi50Res.status, 200);
    const qHoi50Data = await qHoi50Res.json();
    assert.equal(qHoi50Data.bankId, 'hoi-50');
    assert.equal(qHoi50Data.bankName, 'Đề của Hội 50 câu');
    assert.equal(qHoi50Data.total, 50);
    assert.equal(qHoi50Data.questions.length, 50);
    assert.equal(qHoi50Data.questions[0].options.length, 5);
    assert.equal(qHoi50Data.groups.length, 5);

    const qHoi60Res = await fetch(`${baseUrl}/api/questions?bank=hoi-60`);
    assert.equal(qHoi60Res.status, 200);
    const qHoi60Data = await qHoi60Res.json();
    assert.equal(qHoi60Data.bankId, 'hoi-60');
    assert.equal(qHoi60Data.bankName, 'Đề của Hội 60 câu');
    assert.equal(qHoi60Data.total, 60);
    assert.equal(qHoi60Data.questions.length, 60);
    assert.equal(qHoi60Data.questions[0].options.length, 4);
    assert.equal(qHoi60Data.groups.length, 4);

    const qUnknownRes = await fetch(`${baseUrl}/api/questions?bank=unknown`);
    assert.equal(qUnknownRes.status, 404);

    // 4. Initial GET /api/state -> null
    const sRes1 = await fetch(`${baseUrl}/api/state`);
    assert.equal(sRes1.status, 200);
    const sData1 = await sRes1.json();
    assert.equal(sData1.state, null);

    // 5. Invalid PUT /api/state -> 400
    const badRes = await fetch(`${baseUrl}/api/state`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ invalid: true }),
    });
    assert.equal(badRes.status, 400);

    // 6. Valid PUT /api/state?bank=basic & ?bank=advanced stay isolated
    const sampleState = {
      version: 1,
      nextExamNumber: 2,
      activeExamId: 'default',
      exams: [
        {
          id: 'default',
          name: 'Đề ôn mặc định',
          isDefault: true,
          questionOrder: [1, 2, 3],
          answers: { '1': 'B' },
          lastQuestionId: 2,
        },
      ],
    };

    const advSampleState = {
      version: 1,
      nextExamNumber: 1,
      activeExamId: 'grouped',
      exams: [
        {
          id: 'grouped',
          name: 'Đề ôn theo nhóm',
          isDefault: false,
          isGrouped: true,
          questionOrder: [1, 2, 3],
          answers: { '1': 'C' },
          lastQuestionId: 1,
        },
      ],
    };

    const liemSampleState = {
      version: 1,
      nextExamNumber: 1,
      activeExamId: 'default',
      exams: [
        {
          id: 'default',
          name: 'Đề ôn mặc định',
          isDefault: true,
          questionOrder: [1, 2, 3],
          answers: { '1': 'A' },
          lastQuestionId: 2,
        },
      ],
    };

    const beSampleState = {
      version: 1,
      nextExamNumber: 1,
      activeExamId: 'default',
      exams: [
        {
          id: 'default',
          name: 'Đề ôn mặc định',
          isDefault: true,
          questionOrder: [1, 2, 3],
          answers: { '1': 'D' },
          lastQuestionId: 3,
        },
      ],
    };

    const leSampleState = {
      version: 1,
      nextExamNumber: 1,
      activeExamId: 'default',
      exams: [
        {
          id: 'default',
          name: 'Đề ôn mặc định',
          isDefault: true,
          questionOrder: [1, 2, 3],
          answers: { '1': 'C', '2': 'A' },
          lastQuestionId: 2,
        },
      ],
    };

    const putRes = await fetch(`${baseUrl}/api/state`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleState),
    });
    assert.equal(putRes.status, 200);
    const putData = await putRes.json();
    assert.equal(putData.ok, true);

    const putAdvRes = await fetch(`${baseUrl}/api/state?bank=advanced`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(advSampleState),
    });
    assert.equal(putAdvRes.status, 200);

    const putLiemRes = await fetch(`${baseUrl}/api/state?bank=liem`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(liemSampleState),
    });
    assert.equal(putLiemRes.status, 200);

    const putBeRes = await fetch(`${baseUrl}/api/state?bank=basic-enhanced`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(beSampleState),
    });
    assert.equal(putBeRes.status, 200);

    const putLeRes = await fetch(`${baseUrl}/api/state?bank=liem-enhanced`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leSampleState),
    });
    assert.equal(putLeRes.status, 200);

    const sRes2 = await fetch(`${baseUrl}/api/state`);
    assert.equal(sRes2.status, 200);
    const sData2 = await sRes2.json();
    assert.deepEqual(sData2.state, sampleState);

    const sAdvRes = await fetch(`${baseUrl}/api/state?bank=advanced`);
    assert.equal(sAdvRes.status, 200);
    const sAdvData = await sAdvRes.json();
    assert.deepEqual(sAdvData.state, advSampleState);

    const sLiemRes = await fetch(`${baseUrl}/api/state?bank=liem`);
    assert.equal(sLiemRes.status, 200);
    const sLiemData = await sLiemRes.json();
    assert.deepEqual(sLiemData.state, liemSampleState);

    const sBeRes = await fetch(`${baseUrl}/api/state?bank=basic-enhanced`);
    assert.equal(sBeRes.status, 200);
    const sBeData = await sBeRes.json();
    assert.deepEqual(sBeData.state, beSampleState);

    const sLeRes = await fetch(`${baseUrl}/api/state?bank=liem-enhanced`);
    assert.equal(sLeRes.status, 200);
    const sLeData = await sLeRes.json();
    assert.deepEqual(sLeData.state, leSampleState);

    // 7. Isolated state for hoi-50 and hoi-60
    const hoi50SampleState = {
      version: 1,
      nextExamNumber: 1,
      activeExamId: 'default',
      exams: [
        {
          id: 'default',
          name: 'Đề ôn mặc định',
          isDefault: true,
          questionOrder: [1, 2, 3],
          answers: { '1': 'E' },
          lastQuestionId: 2,
        },
      ],
    };
    const hoi60SampleState = {
      version: 1,
      nextExamNumber: 1,
      activeExamId: 'default',
      exams: [
        {
          id: 'default',
          name: 'Đề ôn mặc định',
          isDefault: true,
          questionOrder: [1, 2, 3],
          answers: { '1': 'D', '2': 'B' },
          lastQuestionId: 3,
        },
      ],
    };
    assert.equal(
      (
        await fetch(`${baseUrl}/api/state?bank=hoi-50`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(hoi50SampleState),
        })
      ).status,
      200
    );
    assert.equal(
      (
        await fetch(`${baseUrl}/api/state?bank=hoi-60`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(hoi60SampleState),
        })
      ).status,
      200
    );
    assert.deepEqual(
      (await (await fetch(`${baseUrl}/api/state?bank=hoi-50`)).json()).state,
      hoi50SampleState
    );
    assert.deepEqual(
      (await (await fetch(`${baseUrl}/api/state?bank=hoi-60`)).json()).state,
      hoi60SampleState
    );
  });
});
