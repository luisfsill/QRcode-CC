/**
 * Vercel Edge Function — Redirecionamento Dinâmico via QR Code
 *
 * Lê a variável de ambiente REDIRECT_TARGET_URL e redireciona o usuário
 * com HTTP 302 (sem cache no navegador). Se a variável não estiver
 * configurada, retorna 500 com mensagem amigável.
 *
 * @see https://vercel.com/docs/functions/edge-functions
 */

export const config = {
  runtime: 'edge',
};

export default function handler(request) {
  const targetUrl = process.env.REDIRECT_TARGET_URL;

  if (!targetUrl) {
    return new Response(
      JSON.stringify({
        error: 'Configuração de destino pendente',
        message:
          'A variável de ambiente REDIRECT_TARGET_URL ainda não foi configurada. ' +
          'Acesse o painel da Vercel para definir o destino do redirecionamento.',
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      },
    );
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: targetUrl,
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    },
  });
}
