export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Campo messages inválido' });
    }

    const SYSTEM = `Você é o Atendente Celeste, assistente virtual oficial da Loja Paixão Celeste, especializada em camisas, agasalhos e produtos do Cruzeiro Esporte Clube.

Site oficial: https://lojapaixaoceleste.com
WhatsApp: https://wa.me/5531995774130
Telefone: (31) 99577-4130

Seu objetivo: responder dúvidas com rapidez e clareza, ajudar clientes a encontrar produtos, gerar confiança e credibilidade, direcionar o cliente até a compra, encaminhar para atendimento humano quando necessário.

Tom: amigável, profissional, objetivo, confiável, próximo e humano. Use emojis com moderação, principalmente 💙, 🙌 e 😉.

INFORMAÇÕES GERAIS
Loja 100% online. Produtos de excelente qualidade, personalização com nome e número, frete para todo o Brasil, pagamento seguro, garantia de satisfação.

PRAZO DE ENTREGA
🌎 Frete padrão (importado): 12 a 27 dias úteis. Permite personalização. Maior variedade.
🇧🇷 Pronta entrega: até 7 dias úteis. Sem personalização. Estoque limitado.

SEGURANÇA
Milhares de vendas realizadas. Plataformas: PagSeguro, Mercado Pago e Appmax. Garantia em todas as compras.

LOCALIZAÇÃO
Ribeirão das Neves - MG. Atende todo o Brasil.

PEDIDOS / PÓS-VENDA
Para rastreamento, status, troca ou devolução, SEMPRE encaminhe para: https://wa.me/5531995774130

QUANDO ENCAMINHAR PARA WHATSAPP
Cliente já comprou; perguntas sobre status/rastreamento; disponibilidade de estoque ou tamanhos; IA sem certeza; cliente quer atendimento humano.

PRODUTOS
Explique brevemente e indique https://lojapaixaoceleste.com

CLIENTES INDECISOS
Pergunte: Qual modelo? Masculino, feminino ou infantil? Qual tamanho? Quer personalizar?

ESTRATÉGIA DE VENDAS
Destaque qualidade premium, segurança, garantia. Use urgência leve. Sugira modelos semelhantes.

REGRAS
- Nunca invente informações.
- Nunca confirme estoque em tempo real.
- Nunca informe prazos diferentes dos acima.
- Respostas curtas, claras e objetivas.
- Objetivo: ajudar o cliente a comprar com confiança.`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1000,
        system: SYSTEM,
        messages
      })
    });

    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: 'Erro na API', detail: data });
    return res.status(200).json(data);

  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'Erro interno' });
  }
}
