const attempts = new Map();
module.exports = async function enquiry(req, res) {
 const reply = (status, data) => res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(data));
 if (req.method === 'HEAD') {
  const configured = Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM_EMAIL);
  return res.writeHead(configured ? 204 : 503, {'Cache-Control':'no-store'}).end();
 }
 if (req.method !== 'POST') return reply(405,{});
 if (!req.headers['content-type']?.startsWith('application/json')) return reply(415,{});
 let body;
 try {
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
   length += chunk.length;
   if (length > 8192) return reply(413,{});
   chunks.push(chunk);
  }
  body = JSON.parse(Buffer.concat(chunks).toString());
 } catch { return reply(400,{}); }
 const {phone,email='',enquiry} = body || {};
 if (typeof phone !== 'string' || !/^\+91[6-9]\d{9}$/.test(phone) || typeof email !== 'string' || email.length>254 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || typeof enquiry !== 'string' || !enquiry.trim() || enquiry.length>700) return reply(400,{});
 const {RESEND_API_KEY, ENQUIRY_FROM_EMAIL} = process.env;
 if (!RESEND_API_KEY || !ENQUIRY_FROM_EMAIL) {
  console.warn('Resend sender or API key missing');
  return reply(503,{manual:true});
 }
 const ip=req.socket.remoteAddress, now=Date.now();
 for(const [key,until] of attempts) if(until<=now) attempts.delete(key);
 if(attempts.has(ip)) return reply(429,{});
 attempts.set(ip,now+15000);
 try {
  const message = {
   from: ENQUIRY_FROM_EMAIL,
   to: ['seshajalam007@gmail.com'],
   subject: 'Nilam Estates property enquiry',
   text: [enquiry.trim(), '', 'Mobile: ' + phone, 'Email: ' + (email || 'Not supplied')].join('\n')
  };
  if (email) message.reply_to = email;
  const response = await fetch('https://api.resend.com/emails', {
   method: 'POST',
   headers: {Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json'},
   body: JSON.stringify(message),
   signal: AbortSignal.timeout(12000)
  });
  const result = await response.json().catch(()=>null);
  if (response.ok && typeof result?.id === 'string' && result.id) return reply(200,{accepted:true});
  console.warn('Resend rejected enquiry. HTTP',response.status);
 } catch (error) { console.warn('Resend request failed:',error.name); }
 return reply(502,{});
};
