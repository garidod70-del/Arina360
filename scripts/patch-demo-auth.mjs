import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
if (!root) throw new Error('Usage: node patch-demo-auth.mjs <extracted-source-dir>');

const authPath = path.join(root, 'src/components/OtpAuthModal.tsx');
let auth = fs.readFileSync(authPath, 'utf8');

const oldHandler = `  const handleQuickDemoLogin = async (demoRole: UserRole) => {
    setError('');
    setLoading(true);
    try {
      const res = await api.demoLogin(demoRole);
      setStoredToken(res.token);
      onSuccess(res.user);
      onClose?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Нэвтрэхэд алдаа гарлаа.');
    } finally {
      setLoading(false);
    }
  };`;

const newHandler = `  const handleQuickDemoLogin = async (demoRole: UserRole) => {
    if (!SHOW_DEMO) {
      setError('Туршилтын нэвтрэлт зөвхөн demo хувилбарт идэвхтэй.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      // Offline demo session: no SMS, backend, Render URL, or network request required.
      const demoUser: UserProfile = {
        id: demoRole === 'operator' ? 'demo-operator-001' : 'demo-player-001',
        phone: demoRole === 'operator' ? '88001122' : '99112233',
        name: demoRole === 'operator' ? 'Туршилтын оператор' : 'Туршилтын хэрэглэгч',
        role: demoRole,
        walletBalance: 50000,
        favoriteSport: 'volleyball',
        notificationPrefs: { sms: false, push: false, email: false },
        createdAt: new Date().toISOString(),
      };
      // Do not persist a fake bearer token; the demo user exists in this app session only.
      setStoredToken(null);
      onSuccess(demoUser);
      onClose?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Туршилтын нэвтрэлт амжилтгүй.');
    } finally {
      setLoading(false);
    }
  };`;

if (auth.includes(oldHandler)) {
  auth = auth.replace(oldHandler, newHandler);
} else if (!auth.includes('Offline demo session: no SMS, backend, Render URL')) {
  throw new Error('Could not find the expected quick-demo login handler in OtpAuthModal.tsx; source layout changed.');
}
fs.writeFileSync(authPath, auth);
console.log('Enabled offline demo login for player and operator roles.');
