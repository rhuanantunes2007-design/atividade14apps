# React Native — Recursos Avançados

Projeto de estudo baseado no slide **React Native - Recursos Avançados** (42 páginas). Cada exemplo principal foi separado em uma tela.

## Conteúdo implementado

- `src/components/ComPermissao.js` + `app/permissoes.js`: ciclo de permissão, `useCameraPermissions`, `canAskAgain` e `Linking.openSettings()`.
- `app/notificacao-local.js`: handler, canal Android, pedido de permissão e lembrete local em 5 segundos.
- `app/push.js`: permissão, verificação de aparelho físico e geração do Expo Push Token.
- `src/hooks/useNotificacoes.js`: listeners de chegada e toque; limpeza com `.remove()`; navegação para `data.url`.
- `app/camera.js`: preview traseiro, `useRef`, `takePictureAsync` e miniatura.
- `app/qr-code.js`: leitura somente de QR, trava após a primeira leitura e botão para recomeçar.
- `app/mapa.js`: permissão foreground, coordenadas atuais, `MapView`, `Marker` e ponto azul.
- `backend/server.js`: exemplo mínimo de servidor que encaminha uma notificação ao Expo Push Service.

## Como executar

Recomendado: computador com Node.js LTS e um celular com Expo Go para os exemplos compatíveis.

1. Extraia a pasta do projeto.
2. No terminal, entre na pasta `react-native-recursos-avancados`.
3. Instale as dependências:

   ```bash
   npm install
   npx expo install --fix
   ```

4. Inicie:

   ```bash
   npx expo start
   ```

5. Leia o QR Code com o Expo Go no celular. Câmera, QR Code, localização e notificações locais devem ser testados no aparelho real, concedendo as permissões quando solicitadas.

Se a instalação apontar incompatibilidade de versões, mantenha a versão do Expo criada pelo `create-expo-app` e execute `npx expo install` para as bibliotecas nativas (`expo-camera`, `expo-notifications`, `expo-location`, `expo-device`, `expo-constants`, `react-native-maps` e `expo-router`).

## Notificações push: configuração extra

Push remoto não é demonstrado apenas com Expo Go. Configure um projeto EAS e crie um development build em aparelho físico:

```bash
npx eas-cli@latest login
npx eas-cli@latest init
```

Depois, copie o `projectId` gerado para `expo.extra.eas.projectId` em `app.json`, substituindo `SUBSTITUA_PELO_PROJECT_ID_DO_EAS`. Gere o development build conforme a documentação do Expo. A tela Push gera o token; o servidor de exemplo em `backend/` demonstra o POST ao Expo Push Service.

**Importante:** o exemplo de back-end é didático. Em produção, valide usuários, proteja endpoints, trate recibos/erros do Expo e armazene tokens com segurança.

## Captura do print solicitado

O print de comprovação precisa ser capturado no aplicativo realmente executando em um celular ou emulador compatível. Depois de iniciar o app:
- abra **Notificação local** e toque em **Agendar lembrete**; ou
- abra **Câmera** e tire uma foto (em aparelho físico).

Faça uma captura de tela do aparelho mostrando o resultado e salve na raiz do projeto como `evidencia.png`. Não incluí uma imagem simulada como se fosse uma execução real.

## Publicar no GitHub

Não tenho acesso à sua conta GitHub nesta conversa, então não publiquei o repositório por você. Para enviar:

```bash
git init
git add .
git commit -m "Implementa exemplos de React Native - Recursos Avançados"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/react-native-recursos-avancados.git
git push -u origin main
```

Crie antes um repositório vazio no GitHub com o nome `react-native-recursos-avancados`. Não envie tokens reais nem credenciais.
