# 30 Segundos — Jogo de Equipas

Aplicação web do jogo **30 Segundos**. Duas equipas competem para adivinhar o maior número de palavras possível antes de terminar a contagem de 30 segundos.

## Funcionalidades

- Criar uma sala e partilhar o código com outro dispositivo.
- Entrar numa sala existente através de um código.
- Equipas Azul e Amarela.
- Cartas de palavras em português.
- Temporizador de 30 segundos com aviso sonoro no final.
- Pontuação sincronizada em tempo real entre dispositivos através do Supabase Realtime.
- Reiniciar rondas e pontuação.

## Tecnologias

- React + TypeScript
- Vite
- Supabase Realtime
- Lucide React

## Executar localmente

```bash
npm install
npm run dev
```

Validar a compilação:

```bash
npm run build
```

## Configuração Supabase

Para jogar em dois dispositivos, configurar no ambiente de publicação:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

A aplicação utiliza apenas a chave pública/anon do Supabase no cliente. Nunca colocar a chave `service_role` no frontend.

Sem estas variáveis, a interface abre, mas a criação/entrada em salas partilhadas não funciona.

## Publicação

O projecto pode ser ligado ao Lovable através da sincronização GitHub e publicado como aplicação web através do fluxo de deploy configurado no repositório.
