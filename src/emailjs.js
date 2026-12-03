const servico = import.meta.env.VITE_EMAILJS_SERVICO;
const modelo = import.meta.env.VITE_EMAILJS_MODELO;
const chavePublica = import.meta.env.VITE_EMAILJS_CHAVE;

export function emailConfigurado() {
  return Boolean(servico && modelo && chavePublica);
}

export function gerarCodigo() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function enviarModelo(parametros) {
  const enderecoApp = window.location.origin;
  const resposta = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: servico,
      template_id: modelo,
      user_id: chavePublica,
      template_params: {
        botao_texto: "Abrir ajuda",
        botao_destaque: "i",
        botao_link: enderecoApp,
        ...parametros,
      },
    }),
  });
  if (!resposta.ok) throw new Error("Falha ao enviar o e-mail");
}

export function enviarCodigo(emailDestino, codigo) {
  return enviarModelo({
    email: emailDestino,
    assunto: "Seu código de acesso - Ajudaí",
    titulo: "Seu código de verificação",
    mensagem:
      "Recebemos uma tentativa de acesso à sua conta no Ajudaí. Use o código abaixo para concluir o login:",
    destaque: codigo,
    aviso:
      "Este código expira em 5 minutos. Se não foi você, ignore este e-mail e considere trocar sua senha.",
  });
}

export async function enviarBoasVindas(emailDestino, nome) {
  if (!emailConfigurado()) return;
  try {
    await enviarModelo({
      email: emailDestino,
      assunto: "Bem-vindo ao Ajudaí",
      titulo: `Bem-vindo(a), ${nome}!`,
      mensagem: `Sua conta no Ajudaí foi criada com o e-mail ${emailDestino}. Você já pode entrar e abrir seus chamados.`,
      destaque: "",
      aviso: "Se não foi você, ignore este e-mail.",
    });
  } catch {}
}

export function enviarRecuperacao(emailDestino, link) {
  if (!emailConfigurado())
    return Promise.reject(new Error("E-mail não configurado"));
  return enviarModelo({
    email: emailDestino,
    assunto: "Redefinição de senha - Ajudaí",
    titulo: "Redefinição de senha",
    mensagem:
      "Recebemos um pedido para redefinir a senha da sua conta. Clique no botão abaixo para criar uma nova senha:",
    destaque: "",
    botao_texto: "Redefinir senha",
    botao_destaque: "",
    botao_link: link,
    aviso: "O link vale por 1 hora. Se não foi você, ignore este e-mail.",
  });
}
