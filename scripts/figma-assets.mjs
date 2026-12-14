import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [, , slug, nodeId] = process.argv;

if (!slug || !nodeId) {
  console.error('Usage: node scripts/figma-assets.mjs <slug> <node-id>');
  process.exit(1);
}

const FILE_KEY = 'DSL448tKoNkiKoKyil7Rak';
const settingsPath = path.join(
  os.homedir(),
  '.cline',
  'data',
  'settings',
  'cline_mcp_settings.json',
);
const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
const token = settings.mcpServers.figma.oauth.tokens.access_token;
const sessionPath = path.join(os.tmpdir(), 'hancok-figma-session.json');

const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/json, text/event-stream',
  'Content-Type': 'application/json',
  'MCP-Protocol-Version': '2025-06-18',
};

let requestId = 1;

async function callTool(name, args) {
  const body = {
    jsonrpc: '2.0',
    id: requestId++,
    method: 'tools/call',
    params: { name, arguments: args },
  };
  const response = await fetch('https://mcp.figma.com/mcp', {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`MCP ${name} failed: HTTP ${response.status}`);
  }

  const text = await response.text();
  const dataLine = text
    .split(/\r?\n/)
    .find((line) => line.startsWith('data: '));

  if (!dataLine) {
    throw new Error(`MCP ${name} returned no data`);
  }

  const payload = JSON.parse(dataLine.slice(6));
  if (payload.error) {
    throw new Error(payload.error.message);
  }
  return payload.result;
}

async function getSessionId() {
  if (fs.existsSync(sessionPath)) {
    const cached = JSON.parse(fs.readFileSync(sessionPath, 'utf8'));
    if (cached.expiresAt > Date.now()) {
      return cached.sessionId;
    }
  }

  const result = await callTool('create_session', {
    fileKey: FILE_KEY,
    description: 'Build Hancok page sections from the Figma design.',
  });
  const sessionId =
    result.structuredContent?.sessionId ??
    JSON.parse(result.content?.[0]?.text ?? '{}').sessionId;

  if (!sessionId) {
    throw new Error('No sessionId returned by Figma MCP.');
  }

  fs.writeFileSync(
    sessionPath,
    JSON.stringify({ sessionId, expiresAt: Date.now() + 45 * 60 * 1000 }),
  );
  return sessionId;
}

function toKebab(value) {
  return value
    .replace(/^img/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

const sessionId = await getSessionId();
const result = await callTool('get_design_context', {
  fileKey: FILE_KEY,
  nodeId,
  sessionId,
  clientFrameworks: 'unknown',
  clientLanguages: 'html,css,js',
  excludeScreenshot: true,
});

const code = result.content?.find((item) => item.type === 'text')?.text ?? '';
const codePath = path.join(os.tmpdir(), `figma-${slug}.code.txt`);
fs.writeFileSync(codePath, code, 'utf8');

const prefixMatch = code.match(/const assetPathPrefix = "([^"]+)"/);
const prefix = prefixMatch?.[1] ?? '';
const assets = [];
const usedNames = new Set();
const regex =
  /const\s+(img\w+)\s*=\s*`\$\{assetPathPrefix\}\/([^`]+)`/g;
let match;

while ((match = regex.exec(code))) {
  const [, variable, file] = match;
  const url = `${prefix}/${file}`;
  const ext = path.extname(new URL(url).pathname) || '.bin';
  let base = toKebab(variable) || 'asset';

  if (usedNames.has(base)) {
    let index = 2;
    while (usedNames.has(`${base}-${index}`)) index += 1;
    base = `${base}-${index}`;
  }

  usedNames.add(base);
  assets.push({ variable, url, name: `${base}${ext}` });
}

const targetDir = path.join('public', 'assets', slug);
fs.mkdirSync(targetDir, { recursive: true });

for (const asset of assets) {
  const response = await fetch(asset.url);
  if (!response.ok) {
    throw new Error(`Asset download failed: HTTP ${response.status} ${asset.url}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(path.join(targetDir, asset.name), bytes);
  asset.path = `/assets/${slug}/${asset.name}`;
  asset.bytes = bytes.length;
}

console.log(
  JSON.stringify(
    {
      slug,
      nodeId,
      codePath,
      assets: assets.map(({ variable, name, path: localPath, bytes }) => ({
        variable,
        name,
        path: localPath,
        bytes,
      })),
    },
    null,
    2,
  ),
);
