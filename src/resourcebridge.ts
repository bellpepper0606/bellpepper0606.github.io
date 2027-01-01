// 公開前は空欄。配布先と最終 EXE の SHA-256 が揃った時だけ配布リンクを表示する。
export const version = 'v1.0.2-beta';
export const installerUrl: string = 'https://github.com/bellpepper0606/BveResourceBridge/releases/download/v1.0.2-beta/BVE-ResourceBridge-1.0.2-beta-Setup.exe';
export const sha256: string = '54E30AAFB61DC355E8081A5BB5A5E95A786411AAF61A2B1EDB91C6824EA26DD6';
export const announcementUrl: string = '';
export const available = /^https:\/\/[^/]+\/.+/.test(installerUrl) && /^[a-f0-9]{64}$/i.test(sha256);
if ((installerUrl || sha256) && !available) throw new Error('配布先または SHA-256 を確認してください');
if (announcementUrl && !/^https:\/\/x\.com\/bellpepper0606\/status\/\d+$/i.test(announcementUrl)) throw new Error('告知ポストの URL を確認してください');
