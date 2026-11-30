# Exemplo de back-end para Push

1. Copie o Expo Push Token gerado na tela **Notificação push**.
2. Inicie o servidor: `node backend/server.js`.
3. Faça um POST para `http://localhost:3333/push/send` com JSON:

```json
{
  "token": "ExponentPushToken[SEU_TOKEN]",
  "title": "Pedido enviado",
  "message": "Chega amanhã"
}
```

Para testar a partir de um celular, `localhost` aponta para o próprio celular. Use o IP local do computador na mesma rede Wi-Fi ou publique o servidor em ambiente seguro. Não exponha tokens em repositórios públicos.
