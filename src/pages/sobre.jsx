import { useState } from 'react'
import './sobre.css'

/* ── Dados da equipe ── */
const membros = [
  {
    nome: 'Calculadora Inteligente',
    cargo: 'Core Feature',
    descricao: 'Simule CDB, LCI, LCA e Poupança em segundos com dados reais do CDI.',
    icone: '📊',
    cor: 'teal',
  },
  {
    nome: 'Comparação em Tempo Real',
    cargo: 'Destaque',
    descricao: 'Compare rentabilidades lado a lado, com e sem IR, de forma instantânea.',
    icone: '⚡',
    cor: 'blue',
  },
  {
    nome: 'Análise de Impostos',
    cargo: 'Precisão Fiscal',
    descricao: 'Cálculo automático de IR e IOF por prazo, seguindo a tabela regressiva oficial.',
    icone: '🧾',
    cor: 'gold',
  },
  {
    nome: 'Aportes Mensais',
    cargo: 'Planejamento',
    descricao: 'Simule contribuições mensais adicionais e veja o impacto no longo prazo.',
    icone: '📈',
    cor: 'green',
  },
]

/* ── FAQ ── */
const faqs = [
  {
    pergunta: 'O que é CDI?',
    resposta:
      'O CDI (Certificado de Depósito Interbancário) é a taxa de referência do mercado financeiro brasileiro. Ele representa o custo do dinheiro entre os bancos e serve como benchmark para investimentos de renda fixa como o CDB.',
  },
  {
    pergunta: 'Qual a diferença entre CDB e LCI/LCA?',
    resposta:
      'O CDB (Certificado de Depósito Bancário) sofre incidência de IR e IOF. Já a LCI (Letras de Crédito Imobiliário) e LCA (Letras de Crédito do Agronegócio) são isentas de IR para pessoa física, tornando-se mais atrativas em prazos curtos.',
  },
  {
    pergunta: 'Como funciona a tabela regressiva de IR?',
    resposta:
      'O IR em renda fixa é cobrado de forma regressiva: 22,5% para até 180 dias, 20% de 181 a 360 dias, 17,5% de 361 a 720 dias, e 15% acima de 720 dias. Quanto mais tempo investido, menor o imposto.',
  },
  {
    pergunta: 'Os cálculos são precisos?',
    resposta:
      'Sim. Utilizamos a fórmula de juros compostos diários proporcional à taxa anual. Os valores de CDI e Poupança são atualizados manualmente conforme as taxas vigentes divulgadas pelo Banco Central.',
  },
  {
    pergunta: 'Posso usar para aporte mensal?',
    resposta:
      'Sim! O campo "Aporte Mensal" simula contribuições mensais adicionais ao capital inicial. O cálculo acumula os aportes com capitalização proporcional ao período restante de cada aporte.',
  },
]

/* ── Stats ── */
const stats = [
  { valor: '4', label: 'Tipos de Investimento', sufixo: '' },
  { valor: '100', label: 'Cálculos por segundo', sufixo: '%' },
  { valor: '0', label: 'Sem cadastro necessário', sufixo: '%' },
  { valor: '∞', label: 'Simulações gratuitas', sufixo: '' },
]

export default function Sobre() {
  const [faqAberto, setFaqAberto] = useState(null)

  const toggleFaq = (index) => {
    setFaqAberto(faqAberto === index ? null : index)
  }

  return (
    <div className="sobre-page">

      {/* ════ HERO ════ */}
      <section className="sobre-hero">
        <div className="sobre-hero-badge">
          <span className="badge-dot" />
          Calculadora de Renda Fixa
        </div>
        <h1 className="sobre-hero-titulo">
          Decisões financeiras
          <span className="sobre-hero-destaque"> mais inteligentes</span>
        </h1>
        <p className="sobre-hero-subtitulo">
          Uma ferramenta moderna para comparar rendimentos de investimentos em renda fixa
          com precisão, transparência e clareza — sem complicação.
        </p>
        <div className="sobre-hero-acoes">
          <a href="/" className="btn btn-primary">
            <span>Abrir Calculadora</span>
          </a>
          <a
            href="https://www.bcb.gov.br"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <span>Banco Central</span>
          </a>
        </div>

        {/* Orbs decorativos */}
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />
      </section>

      {/* ════ STATS ════ */}
      <section className="sobre-stats">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <span className="stat-valor">
              {s.valor}<span className="stat-sufixo">{s.sufixo}</span>
            </span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ════ FUNCIONALIDADES ════ */}
      <section className="sobre-secao">
        <div className="secao-header">
          <span className="secao-tag">Recursos</span>
          <h2 className="secao-titulo">O que a calculadora oferece</h2>
          <p className="secao-subtitulo">
            Cada funcionalidade foi pensada para dar clareza máxima ao seu investimento.
          </p>
        </div>

        <div className="features-grid">
          {membros.map((m, i) => (
            <div className={`feature-card feature-card--${m.cor}`} key={i}>
              <div className="feature-icone">{m.icone}</div>
              <div className="feature-tag">{m.cargo}</div>
              <h3 className="feature-nome">{m.nome}</h3>
              <p className="feature-descricao">{m.descricao}</p>
              <div className="feature-glow" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      {/* ════ COMO FUNCIONA ════ */}
      <section className="sobre-secao">
        <div className="secao-header">
          <span className="secao-tag">Processo</span>
          <h2 className="secao-titulo">Como funciona em 3 passos</h2>
        </div>

        <div className="steps-container">
          <div className="step">
            <div className="step-numero">01</div>
            <div className="step-conteudo">
              <h3>Informe os dados</h3>
              <p>Capital inicial, aporte mensal, período e taxas do investimento desejado.</p>
            </div>
            <div className="step-connector" aria-hidden="true" />
          </div>
          <div className="step">
            <div className="step-numero">02</div>
            <div className="step-conteudo">
              <h3>Cálculo automático</h3>
              <p>A calculadora processa juros compostos, IR regressivo e IOF em tempo real.</p>
            </div>
            <div className="step-connector" aria-hidden="true" />
          </div>
          <div className="step">
            <div className="step-numero">03</div>
            <div className="step-conteudo">
              <h3>Compare e decida</h3>
              <p>Visualize e compare os resultados líquidos de cada tipo de investimento.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ════ FAQ INTERATIVO ════ */}
      <section className="sobre-secao">
        <div className="secao-header">
          <span className="secao-tag">Dúvidas</span>
          <h2 className="secao-titulo">Perguntas frequentes</h2>
          <p className="secao-subtitulo">
            Tudo que você precisa saber sobre renda fixa e a calculadora.
          </p>
        </div>

        <div className="faq-lista">
          {faqs.map((faq, i) => (
            <div
              className={`faq-item ${faqAberto === i ? 'faq-item--aberto' : ''}`}
              key={i}
              onClick={() => toggleFaq(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && toggleFaq(i)}
              aria-expanded={faqAberto === i}
            >
              <div className="faq-pergunta">
                <span>{faq.pergunta}</span>
                <div className="faq-icone">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5"
                    strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
              <div className="faq-resposta">
                <p>{faq.resposta}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════ CTA FINAL ════ */}
      <section className="sobre-cta">
        <div className="cta-orb" aria-hidden="true" />
        <span className="secao-tag">Comece agora</span>
        <h2 className="cta-titulo">Pronto para simular?</h2>
        <p className="cta-subtitulo">
          Acesse a calculadora e descubra qual investimento rende mais para você.
        </p>
        <a href="/" className="btn btn-primary btn-lg">
          <span>Ir para a Calculadora →</span>
        </a>
      </section>

    </div>
  )
}