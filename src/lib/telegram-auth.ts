import crypto from 'crypto';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';

/**
 * Validates the Telegram initData string.
 * @param initData The raw initData string from window.Telegram.WebApp.initData
 * @returns boolean True if the signature is valid
 */
export function validateTelegramWebAppData(initData: string): boolean {
  if (!initData) return false;

  const urlParams = new URLSearchParams(initData);
  const hash = urlParams.get('hash');
  
  if (!hash) return false;

  // Remove the hash from the data to be validated
  urlParams.delete('hash');

  // Sort the keys alphabetically
  const keys = Array.from(urlParams.keys()).sort();
  
  // Construct the data-check-string
  const dataCheckString = keys.map(key => `${key}=${urlParams.get(key)}`).join('\n');

  // Create the secret key using HMAC-SHA-256 of the bot token with the constant string "WebAppData"
  const secretKey = crypto.createHmac('sha256', 'WebAppData').update(TELEGRAM_BOT_TOKEN).digest();

  // Create the HMAC signature using the generated secret key and the data-check-string
  const signature = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

  // Compare the signature
  return signature === hash;
}

/**
 * Extracts user object from initData after validation.
 */
export function extractTelegramUser(initData: string) {
  if (!validateTelegramWebAppData(initData)) return null;

  const urlParams = new URLSearchParams(initData);
  const userStr = urlParams.get('user');
  if (!userStr) return null;

  try {
    return JSON.parse(decodeURIComponent(userStr));
  } catch (e) {
    return null;
  }
}
