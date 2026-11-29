import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
if (!root) throw new Error('Usage: node patch-demo-auth.mjs <extracted-source-dir>');

const apiPath = path.join(root, 'src/lib/api.ts');
let api = fs.readFileSync(apiPath, 'utf8');
if (!api.includes("import { Capacitor } from '@capacitor/core';")) {
  api = api.replace(
    "import { readPersistedToken, writePersistedToken } from './secureToken.ts';",
    "import { Capacitor } from '@capacitor/core';\nimport { readPersistedToken, writePersistedToken } from './secureToken.ts';"
  );
}
const requestAnchor = "async function request<T>(path: string, init: RequestInit = {}): Promise<T> {";
if (!api.includes("Android аппын API серверийн HTTPS хаяг тохируулагдаагүй")) {
  api = api.replace(
    requestAnchor,
    requestAnchor + "\n  if (Capacitor.isNativePlatform() && !API_BASE_URL) {\n    throw new ApiError('Android аппын API серверийн HTTPS хаяг тохируулагдаагүй байна. Серверээ байршуулж ARENA360_API_BASE_URL тохируулсны дараа APK-г дахин бүтээнэ үү.', 503);\n  }"
  );
}
fs.writeFileSync(apiPath, api);

const authPath = path.join(root, 'src/components/OtpAuthModal.tsx');
let auth = fs.readFileSync(authPath, 'utf8');
const old = `      const res = await api.demoLogin(demoRole);
      setStoredToken(res.token);
      onSuccess(res.user);`;
const replacement = `      const res = await api.demoLogin(demoRole);
      if (!res || typeof res.token !== 'string' || !res.user || typeof res.user.name !== 'string') {
        throw new Error('Туршилтын сервер хэрэглэгчийн мэдээлэл буцаасангүй. API серверийн HTTPS хаяг болон demo горимыг шалгана уу.');
      }
      setStoredToken(res.token);
      onSuccess(res.user);`;
if (auth.includes(old)) auth = auth.replace(old, replacement);
fs.writeFileSync(authPath, auth);
console.log('Patched native API configuration guard and demo-login response validation.');
