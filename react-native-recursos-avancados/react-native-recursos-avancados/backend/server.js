// Exemplo didático de back-end para disparar uma notificação push.
// Execute com Node.js 18+; mantenha este servidor fora do app mobile.
const http = require('node:http');

const server = http.createServer(async (req, res) => {
  if (req.method !== 'POST' || req.url !== '/push/send') {
    res.writeHead(404);
    return res.end('Not found');
  }

  let body = '';
  for await (const chunk of req) body += chunk;

  try {
    const { token, title, message } = JSON.parse(body);
    if (!token || !token.startsWith('ExponentPushToken[')) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Expo Push Token inválido.' }));
    }

    const response = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        to: token,
        title: title || 'Pedido enviado',
        body: message || 'Chega amanhã',
        data: { url: '/pedido' }
      })
    });

    const result = await response.json();
    res.writeHead(response.ok ? 200 : response.status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
  } catch (error) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: error.message }));
  }
});

server.listen(3333, () => console.log('Push server em http://localhost:3333'));
