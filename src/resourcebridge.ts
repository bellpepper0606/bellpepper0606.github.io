// 公開前は空欄。配布先と最終 EXE の SHA-256 が揃った時だけ配布リンクを表示する。
export const version = 'v1.0.1-beta';
export const installerUrl: string = 'https://github.com/bellpepper0606/BveResourceBridge/releases/download/v1.0.1-beta/BVE-ResourceBridge-1.0.1-beta-Setup.exe';
export const sha256: string = '40FEB26B56612F9A525C86C695B824B0B29ED73C151107272FEBDF832469DE10';
export const announcementUrl: string = '';
export const available = /^https:\/\/[^/]+\/.+/.test(installerUrl) && /^[a-f0-9]{64}$/i.test(sha256);
if ((installerUrl || sha256) && !available) throw new Error('配布先または SHA-256 を確認してください');
if (announcementUrl && !/^https:\/\/x\.com\/bellpepper0606\/status\/\d+$/i.test(announcementUrl)) throw new Error('告知ポストの URL を確認してください');
