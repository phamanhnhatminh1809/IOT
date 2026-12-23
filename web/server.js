'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { loadQuestionsFromFile } = require('./parser');

const MAX_BODY_BYTES = 5 * 1024 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload'), { statusCode: 400 }));
      }
    });

    req.on('error', reject);
  });
}

function writeStateAtomic(statePath, stateData) {
  const dir = path.dirname(statePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${statePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(stateData, null, 2), 'utf8');
  fs.renameSync(tmpPath, statePath);
}

/**
 * Build configured quiz bank definitions with isolated question & state paths.
 *
 * @param {object} options
 */
function buildBankConfigs(options = {}) {
  if (Array.isArray(options.banks) && options.banks.length > 0) {
    return options.banks;
  }

  const basicQuestionsPath =
    options.questionsPath || path.resolve(__dirname, '..', 'IOT - On tap - Dap an.md');
  const basicStatePath = options.statePath || path.resolve(__dirname, 'data', 'state.json');

  const advancedQuestionsPath =
    options.advancedQuestionsPath || path.resolve(__dirname, '..', 'IOT - On tap nang cao - Dap an.md');
  const advancedStatePath =
    options.advancedStatePath ||
    (options.statePath
      ? path.join(path.dirname(options.statePath), 'state-advanced.json')
      : path.resolve(__dirname, 'data', 'state-advanced.json'));

  const liemQuestionsPath =
    options.liemQuestionsPath || path.resolve(__dirname, '..', 'IOT - On tap cua Liem - Dap an.md');
  const liemStatePath =
    options.liemStatePath ||
    (options.statePath
      ? path.join(path.dirname(options.statePath), 'state-liem.json')
      : path.resolve(__dirname, 'data', 'state-liem.json'));

  const basicEnhancedQuestionsPath =
    options.basicEnhancedQuestionsPath ||
    path.resolve(__dirname, '..', 'IOT - On tap mac dinh nang cao - Dap an.md');
  const basicEnhancedStatePath =
    options.basicEnhancedStatePath ||
    (options.statePath
      ? path.join(path.dirname(options.statePath), 'state-basic-enhanced.json')
      : path.resolve(__dirname, 'data', 'state-basic-enhanced.json'));

  const liemEnhancedQuestionsPath =
    options.liemEnhancedQuestionsPath ||
    path.resolve(__dirname, '..', 'IOT - On tap cua Liem nang cao - Dap an.md');
  const liemEnhancedStatePath =
    options.liemEnhancedStatePath ||
    (options.statePath
      ? path.join(path.dirname(options.statePath), 'state-liem-enhanced.json')
      : path.resolve(__dirname, 'data', 'state-liem-enhanced.json'));

  const hoi50QuestionsPath =
    options.hoi50QuestionsPath ||
    path.resolve(__dirname, '..', 'IOT - De cua Hoi 50 cau - Dap an.md');
  const hoi50StatePath =
    options.hoi50StatePath ||
    (options.statePath
      ? path.join(path.dirname(options.statePath), 'state-hoi-50.json')
      : path.resolve(__dirname, 'data', 'state-hoi-50.json'));

  const hoi60QuestionsPath =
    options.hoi60QuestionsPath ||
    path.resolve(__dirname, '..', 'IOT - De cua Hoi 60 cau - Dap an.md');
  const hoi60StatePath =
    options.hoi60StatePath ||
    (options.statePath
      ? path.join(path.dirname(options.statePath), 'state-hoi-60.json')
      : path.resolve(__dirname, 'data', 'state-hoi-60.json'));

  return [
    {
      id: 'basic',
      name: 'Đề kiểm tra của thầy',
      description: 'Ngân hàng 115 câu tổng hợp IoT, chuẩn quốc tế & ThingsBoard',
      filePath: basicQuestionsPath,
      statePath: basicStatePath,
    },
     {
      id: 'basic-enhanced',
      name: 'Đề kiểm tra của thầy nâng cao',
      description: '115 câu bộ mặc định giữ nguyên câu hỏi, chuẩn hóa 4 đáp án cân bằng',
      filePath: basicEnhancedQuestionsPath,
      statePath: basicEnhancedStatePath,
    },
    {
      id: 'liem',
      name: 'Đề ôn tập của trường',
      description: 'Ngân hàng 240 câu hỏi theo chuẩn đầu ra CLO1 đến CLO5',
      filePath: liemQuestionsPath,
      statePath: liemStatePath,
    },
     {
      id: 'liem-enhanced',
      name: 'Đề ôn tập của trường nâng cao',
      description:
        '240 câu ôn tập của Liêm giữ nguyên câu hỏi và đáp án đúng, chuẩn hóa 3 phương án nhiễu',
      filePath: liemEnhancedQuestionsPath,
      statePath: liemEnhancedStatePath,
    },
    {
      id: 'advanced',
      name: 'Đề kiểm tra AI tạo dựa trên tài liệu trường',
      description: 'Ngân hàng 120 câu hỏi chuyên sâu theo 5 chương kiến thức IoT',
      filePath: advancedQuestionsPath,
      statePath: advancedStatePath,
    },
    {
      id: 'hoi-50',
      name: 'Đề của Hội 50 câu',
      description: 'Ngân hàng 50 câu trắc nghiệm (A-E) đã kiểm duyệt và hiệu đính đáp án kèm giải thích',
      filePath: hoi50QuestionsPath,
      statePath: hoi50StatePath,
    },
    {
      id: 'hoi-60',
      name: 'Đề của Hội 60 câu',
      description: 'Ngân hàng 60 câu kiểm tra IoT về kiến trúc, giao thức, Raspberry Pi/ESP32 và bảo mật OWASP',
      filePath: hoi60QuestionsPath,
      statePath: hoi60StatePath,
    },
  ];
}

/**
 * Create the local IoT quiz HTTP server.
 *
 * @param {object} [options]
 * @param {string} [options.questionsPath]
 * @param {string} [options.statePath]
 * @param {string} [options.advancedQuestionsPath]
 * @param {string} [options.advancedStatePath]
 * @param {Array<object>} [options.banks]
 * @param {string} [options.publicDir]
 */
function createServer(options = {}) {
  const banks = buildBankConfigs(options);
  const bankMap = new Map(banks.map((b) => [b.id, b]));
  const defaultBankId = banks[0].id;
  const publicDir = path.resolve(options.publicDir || path.resolve(__dirname, 'public'));

  function resolveBank(url) {
    const requested = url.searchParams.get('bank') || defaultBankId;
    return bankMap.get(requested) || null;
  }

  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      const pathname = decodeURIComponent(url.pathname);

      if (req.method === 'GET' && pathname === '/api/banks') {
        const list = banks.map((bank) => {
          let total = 0;
          let groupCount = 0;
          let available = false;
          try {
            const parsed = loadQuestionsFromFile(bank.filePath, { bankId: bank.id });
            total = parsed.total;
            groupCount = parsed.groups.length;
            available = true;
          } catch {
            available = false;
          }
          return {
            id: bank.id,
            name: bank.name,
            description: bank.description,
            sourceFile: path.basename(bank.filePath),
            total,
            groupCount,
            available,
          };
        });
        return sendJson(res, 200, { defaultBankId, banks: list });
      }

      if (req.method === 'GET' && pathname === '/api/questions') {
        const bank = resolveBank(url);
        if (!bank) {
          return sendJson(res, 404, { error: 'Không tìm thấy bộ đề được yêu cầu.' });
        }
        const data = loadQuestionsFromFile(bank.filePath, { bankId: bank.id });
        return sendJson(res, 200, {
          ...data,
          bankId: bank.id,
          bankName: bank.name,
        });
      }

      if (req.method === 'GET' && pathname === '/api/state') {
        const bank = resolveBank(url);
        if (!bank) {
          return sendJson(res, 404, { error: 'Không tìm thấy bộ đề được yêu cầu.' });
        }
        try {
          const raw = fs.readFileSync(bank.statePath, 'utf8');
          return sendJson(res, 200, { state: JSON.parse(raw) });
        } catch (err) {
          if (err.code === 'ENOENT') {
            return sendJson(res, 200, { state: null });
          }
          throw err;
        }
      }

      if (req.method === 'PUT' && pathname === '/api/state') {
        const bank = resolveBank(url);
        if (!bank) {
          return sendJson(res, 404, { error: 'Không tìm thấy bộ đề được yêu cầu.' });
        }
        const body = await readJsonBody(req);
        if (!body || typeof body !== 'object' || !Array.isArray(body.exams)) {
          return sendJson(res, 400, { error: 'Dữ liệu trạng thái không hợp lệ (thiếu exams).' });
        }

        writeStateAtomic(bank.statePath, body);
        return sendJson(res, 200, { ok: true, bankId: bank.id, savedAt: new Date().toISOString() });
      }

      if (req.method === 'GET' || req.method === 'HEAD') {
        const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
        const resolved = path.resolve(publicDir, relPath);

        if (resolved !== publicDir && !resolved.startsWith(publicDir + path.sep)) {
          res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
          return res.end('Forbidden');
        }

        fs.stat(resolved, (err, stat) => {
          if (err || !stat.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            return res.end('Not found');
          }

          const ext = path.extname(resolved).toLowerCase();
          const contentType = MIME_TYPES[ext] || 'application/octet-stream';
          res.writeHead(200, {
            'Content-Type': contentType,
            'Cache-Control': 'no-cache',
          });

          if (req.method === 'HEAD') {
            return res.end();
          }

          fs.createReadStream(resolved).pipe(res);
        });
        return;
      }

      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method Not Allowed');
    } catch (err) {
      const status = err.statusCode || 500;
      sendJson(res, status, { error: err.message || 'Internal Server Error' });
    }
  });
}

if (require.main === module) {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT) || 3456;
  const server = createServer();

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(
        `[Lỗi] Cổng ${port} đang được sử dụng. Hãy tắt tiến trình cũ hoặc chạy với PORT khác (ví dụ: set PORT=3457 && node server.js).`
      );
      process.exit(1);
    }
    console.error('[Lỗi server]', err);
    process.exit(1);
  });

  server.listen(port, host, () => {
    console.log(`Web Ôn Tập IoT đang chạy tại: http://localhost:${port}`);
    console.log('Nhấn Ctrl+C để dừng server.');
  });
}

module.exports = {
  createServer,
};
