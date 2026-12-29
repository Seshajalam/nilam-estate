const attempts = new Map();
module.exports = async function enquiry(req, res) {
 const reply = (status, data) => res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(data));
 if (req.method === 'HEAD') return res.writeHead(204, {'Cache-Control':'no-store'}).end();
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
 const ip=req.socket.remoteAddress, now=Date.now();
 for(const [key,until] of attempts) if(until<=now) attempts.delete(key);
 if(attempts.has(ip)) return reply(429,{});
 attempts.set(ip,now+15000);
 try {
  const site = process.env.RENDER_EXTERNAL_URL || 'http://localhost:'+(process.env.PORT || 3000);
  const fields = {_subject:'Nilam Estates property enquiry', _url:site+'/', Enquiry:enquiry.trim(), Mobile:phone};
  if (email) fields.email=email;
  const response = await fetch('https://formsubmit.co/ajax/seshajalam007@gmail.com', {
   method:'POST',
   headers:{Accept:'application/json','Content-Type':'application/json',Referer:site+'/'},
   body:JSON.stringify(fields),
   signal:AbortSignal.timeout(15000)
  });
  const result=await response.json().catch(()=>null);
  if (/activat/i.test(result?.message || '')) {
   console.info('FormSubmit requires recipient activation');
   return reply(202,{activationPending:true});
  }
  if (response.ok && [true,'true'].includes(result?.success)) return reply(200,{accepted:true});
  console.warn('FormSubmit rejected enquiry. HTTP', response.status);
 } catch (error) {
  console.warn('FormSubmit request failed:',error.name);
 }
 return reply(502,{accepted:false});
};
