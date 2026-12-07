export default async function handler(_req, res) {
  const publicKey = process.env.VAPID_PUBLIC_KEY || '';
  if (!publicKey) {
    return res.status(200).json({ configured: false, publicKey: null });
  }
  return res.status(200).json({ configured: true, publicKey });
}
