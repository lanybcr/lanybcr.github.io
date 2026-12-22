// Gera os quatro currículos em PDF (desenvolvimento e dados, em português e inglês).
// Rodar na raiz do repositório: node scripts/curriculos.mjs
import { execFile } from 'node:child_process';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const roda = promisify(execFile);
const navegador = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!navegador) throw new Error('Chrome ou Edge não encontrado.');

const link = (url, texto = url) => `<a href="https://${url}">${texto}</a>`;

const pt = {
  lang: 'pt-BR',
  cidade: 'Campinas, SP',
  portfolio: 'Portfólio',
  t: { resumo: 'Resumo', exp: 'Experiência', hab: 'Habilidades', proj: 'Projetos', form: 'Formação', cert: 'Certificações', idi: 'Idiomas' },
  formacao: [
    ['Análise e Desenvolvimento de Sistemas, Estácio', '2024 – 2026'],
    ['UX Design, Alura', '2022'],
    ['Bacharelado em Arquitetura e Urbanismo, Universidade da Amazônia', '2016 – 2020'],
  ],
  certificacoes: 'Desenvolva aplicações Web com JavaScript · Lógica de programação: JavaScript · Acessibilidade web: crie designs inclusivos · UX Usability: facilite a vida do seu usuário no mobile',
  idiomas: 'Português (nativo) · Inglês (básico)',
};
const en = {
  lang: 'en',
  cidade: 'Campinas, SP, Brazil',
  portfolio: 'Portfolio',
  t: { resumo: 'Summary', exp: 'Experience', hab: 'Skills', proj: 'Projects', form: 'Education', cert: 'Certifications', idi: 'Languages' },
  formacao: [
    ['Systems Analysis and Development, Estácio', '2024 – 2026'],
    ['UX Design, Alura', '2022'],
    ["Bachelor's in Architecture and Urban Planning, Universidade da Amazônia", '2016 – 2020'],
  ],
  certificacoes: "Build Web applications with JavaScript · Programming logic: JavaScript · Web accessibility: create inclusive designs · UX Usability: make your mobile users' lives easier",
  idiomas: 'Portuguese (native) · English (basic)',
};

const curriculos = [
  {
    ...pt,
    arquivo: 'curriculo-alany-cruz-dev.pdf',
    cargo: 'Desenvolvedora de Software · C# · .NET · JavaScript · Azure',
    resumo: 'Desenvolvedora de software na Deflagra Tecnologia desde 2023, com formação em Análise e Desenvolvimento de Sistemas e em Arquitetura e Urbanismo. Trabalho do servidor à tela, com testes automatizados e publicação na nuvem. O UX me ensinou a começar por quem vai usar, e também analiso dados com Python e SQL.',
    experiencia: ['Desenvolvedora de Software, Deflagra Tecnologia', '2023 – atual', [
      'Desenvolvimento de software sob medida para nuvem, desktop, mobile, embarcados e IoT.',
      `<b>Brio</b> (${link('briojogos.com.br')}): sistema para competições entre delegações, com notas dos jurados pelo celular, contestação e julgamento de ocorrências e ranking ao vivo no telão. Atuo na API, nas regras de negócio, nas telas e nos testes. C#, .NET, Blazor, Azure.`,
    ]],
    habilidades: [
      ['Linguagens e frameworks', 'C#, .NET, Blazor, JavaScript, Node.js, React, HTML, CSS, Python, SQL'],
      ['Nuvem e entrega', 'Azure, Docker, GitHub Actions, Git e GitHub, testes automatizados'],
      ['Produto', 'UX design, acessibilidade web, design para celular'],
      ['Dados', 'Pandas, MySQL, BigQuery, dbt, Power BI'],
    ],
    projetos: [
      ['Bilontra: jogo de festa em tempo real (2026)', 'Jogo multijogador pelo celular, de 3 a 12 pessoas, com salas, modo em times e votação ao vivo. Node.js, Express, Socket.IO, Docker, GitHub Actions, Azure Container Apps.', 'alany.dev.br/bilontra'],
      ['Rankeada: jogo de festa em tempo real (2026)', 'Jogo multijogador de 2 a 12 pessoas, com salas, reconexão no meio da partida, apostas e mapa de afinidade da turma. Node.js, Socket.IO, Azure.', 'alany.dev.br/rankeada'],
      ['Emprego formal no Pará: pipeline de dados (2026)', 'Do dado bruto da RAIS (478 GB) ao dashboard, com modelo estrela e 24 testes de dados. BigQuery, dbt, SQL, Power BI.', 'alany.dev.br/rais-para-analytics'],
    ],
  },
  {
    ...pt,
    arquivo: 'curriculo-alany-cruz.pdf',
    cargo: 'Analista de Dados · Python · SQL · dbt · Power BI',
    resumo: 'Analista de dados e desenvolvedora de software, na Deflagra Tecnologia desde 2023. Construo pipelines e dashboards de ponta a ponta: coleta, tratamento, validação e visualização. A arquitetura me deu um olhar para território e comportamento das pessoas, e o UX me ensinou a apresentar números para quem decide. Documento cada ajuste, para que qualquer número possa ser conferido.',
    experiencia: ['Desenvolvedora de Software, Deflagra Tecnologia', '2023 – atual', [
      'Desenvolvimento de software sob medida para nuvem, desktop, mobile, embarcados e IoT.',
      `<b>Brio</b> (${link('briojogos.com.br')}): sistema para competições entre delegações, com regras de pontuação, apuração e ranking ao vivo. C#, .NET, Blazor, Azure.`,
    ]],
    habilidades: [
      ['Análise e linguagens', 'Python, Pandas, SQL, MySQL, Jupyter'],
      ['Engenharia de dados', 'BigQuery, dbt, modelagem dimensional, testes de dados'],
      ['Visualização', 'Power BI (DAX), Streamlit, Matplotlib, dashboards em HTML'],
      ['Desenvolvimento e UX', 'C#, .NET, JavaScript, Git e GitHub, UX design, acessibilidade web'],
    ],
    projetos: [
      ['Emprego formal no Pará (2026)', 'Pipeline da RAIS (478 GB) ao dashboard: 144 municípios, modelo estrela e 24 testes de dados. Os vínculos formais foram de 1,13 mi em 2015 para 1,45 mi em 2024 (+28%). BigQuery, dbt, SQL, Power BI.', 'alany.dev.br/rais-para-analytics'],
      ['Agro no Pará (2026)', 'Dashboard com dados do IBGE de 2016 a 2025: 44 culturas e 143 municípios, com valores corrigidos pelo IPCA. A preços de 2025, a produção foi de R$ 15,4 bi para R$ 38,4 bi. Python, Pandas, HTML.', 'github.com/lanybcr/Analise-de-dados-sobre-o-agro-no-estado-do-Para-'],
      ['Boto Café: segmentação de clientes (2026, dados fictícios)', 'Análise RFM em Python e em SQL, com simulação de lucro das campanhas e 16 testes automáticos. Python, SQL, Streamlit, Power BI.', 'github.com/lanybcr/boto-cafe'],
      ['Zoop Megastore: vendas de e-commerce (2026, dados fictícios)', 'Do CSV à recomendação para a diretoria. Mostrou que assinantes gastam 28% menos por cliente, ao contrário da hipótese inicial. Python, MySQL, Power BI.', 'alany.dev.br/zoop-megastore-analise'],
    ],
  },
  {
    ...en,
    arquivo: 'resume-alany-cruz-en-dev.pdf',
    cargo: 'Software Developer · C# · .NET · JavaScript · Azure',
    resumo: 'Software developer at Deflagra Tecnologia since 2023, with degrees in Systems Analysis and Development and in Architecture and Urban Planning. I work from server to screen, with automated tests and cloud deployment. UX taught me to start from the people who will use the product, and I also analyze data with Python and SQL.',
    experiencia: ['Software Developer, Deflagra Tecnologia', '2023 – present', [
      'Custom software development for cloud, desktop, mobile, embedded and IoT.',
      `<b>Brio</b> (${link('briojogos.com.br')}): a system for competitions between delegations, with judges scoring on their phones, incident appeals and rulings, and a live ranking on the big screen. I work on the API, business rules, interface and tests. C#, .NET, Blazor, Azure.`,
    ]],
    habilidades: [
      ['Languages and frameworks', 'C#, .NET, Blazor, JavaScript, Node.js, React, HTML, CSS, Python, SQL'],
      ['Cloud and delivery', 'Azure, Docker, GitHub Actions, Git and GitHub, automated testing'],
      ['Product', 'UX design, web accessibility, mobile design'],
      ['Data', 'Pandas, MySQL, BigQuery, dbt, Power BI'],
    ],
    projetos: [
      ['Bilontra: real-time party game (2026)', 'Multiplayer phone game for 3 to 12 people, with rooms, a team mode and live voting. Node.js, Express, Socket.IO, Docker, GitHub Actions, Azure Container Apps.', 'alany.dev.br/bilontra'],
      ['Rankeada: real-time party game (2026)', "Multiplayer game for 2 to 12 people, with rooms, mid-game reconnection, betting and a map of the group's affinities. Node.js, Socket.IO, Azure.", 'alany.dev.br/rankeada'],
      ['Formal employment in Pará: data pipeline (2026)', 'From raw RAIS labor records (478 GB) to the dashboard, with a star schema and 24 data tests. BigQuery, dbt, SQL, Power BI.', 'alany.dev.br/rais-para-analytics'],
    ],
  },
  {
    ...en,
    arquivo: 'resume-alany-cruz-en.pdf',
    cargo: 'Data Analyst · Python · SQL · dbt · Power BI',
    resumo: 'Data analyst and software developer, at Deflagra Tecnologia since 2023. I build end-to-end pipelines and dashboards: collection, processing, validation and visualization. Architecture gave me an eye for territory and how people behave, and UX taught me to present numbers to decision-makers. I document every adjustment so that any number can be checked.',
    experiencia: ['Software Developer, Deflagra Tecnologia', '2023 – present', [
      'Custom software development for cloud, desktop, mobile, embedded and IoT.',
      `<b>Brio</b> (${link('briojogos.com.br')}): a system for competitions between delegations, with scoring rules, result tallying and a live ranking. C#, .NET, Blazor, Azure.`,
    ]],
    habilidades: [
      ['Analysis and languages', 'Python, Pandas, SQL, MySQL, Jupyter'],
      ['Data engineering', 'BigQuery, dbt, dimensional modeling, data tests'],
      ['Visualization', 'Power BI (DAX), Streamlit, Matplotlib, HTML dashboards'],
      ['Development and UX', 'C#, .NET, JavaScript, Git and GitHub, UX design, web accessibility'],
    ],
    projetos: [
      ['Formal employment in Pará, Brazil (2026)', 'Pipeline from RAIS labor records (478 GB) to the dashboard: 144 municipalities, a star schema and 24 data tests. Formal jobs grew from 1.13 million in 2015 to 1.45 million in 2024 (+28%). BigQuery, dbt, SQL, Power BI.', 'alany.dev.br/rais-para-analytics'],
      ['Agribusiness in Pará, Brazil (2026)', 'Dashboard built on IBGE data from 2016 to 2025: 44 crops and 143 municipalities, adjusted for inflation. At 2025 prices, production grew from R$ 15.4 bn to R$ 38.4 bn. Python, Pandas, HTML.', 'github.com/lanybcr/Analise-de-dados-sobre-o-agro-no-estado-do-Para-'],
      ['Boto Café: customer segmentation (2026, fictional data)', 'RFM analysis in Python and SQL, with campaign profit simulation and 16 automated tests. Python, SQL, Streamlit, Power BI.', 'github.com/lanybcr/boto-cafe'],
      ['Zoop Megastore: e-commerce sales (2026, fictional data)', 'From CSV to a recommendation for the board. Showed that subscribers spend 28% less per customer, contrary to the initial hypothesis. Python, MySQL, Power BI.', 'alany.dev.br/zoop-megastore-analise'],
    ],
  },
];

const css = `
@page{size:A4;margin:12mm 13mm}
*{box-sizing:border-box}
body{margin:0;font:10pt/1.42 Arial,sans-serif;color:#1f2937}
a{color:inherit;text-decoration:none}
h1{font-size:23pt;line-height:1.1;margin:0 0 4px}
.cargo{font-weight:700;color:#1d4ed8;margin:0 0 5px}
.contato{color:#4b5563;margin:0}
.contato b{color:#1f2937}
h2{font-size:10.5pt;letter-spacing:.08em;text-transform:uppercase;color:#1d4ed8;border-bottom:1px solid #c7ccd4;padding-bottom:3px;margin:12px 0 6px;break-after:avoid}
p{margin:0 0 3px}
.item{margin-bottom:6px;break-inside:avoid}
.linha{display:flex;justify-content:space-between;gap:16px}
.linha span{color:#4b5563}
ul{margin:3px 0 0;padding-left:17px}
li{margin-bottom:2px}`;

const html = c => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>Alany Cruz · ${c.cargo.split(' · ')[0]}</title><style>${css}</style></head><body>
<h1>Alany Cruz</h1>
<p class="cargo">${c.cargo}</p>
<p class="contato">${c.cidade} · <a href="mailto:lanybcr@gmail.com">lanybcr@gmail.com</a> · ${link('www.linkedin.com/in/alany-cruz-1a3837191', 'linkedin.com/in/alany-cruz-1a3837191')} · ${link('github.com/lanybcr')}</p>
<p class="contato"><b>${c.portfolio}: ${link('alany.dev.br')}</b></p>
<h2>${c.t.resumo}</h2><p>${c.resumo}</p>
<h2>${c.t.exp}</h2><div class="item"><div class="linha"><b>${c.experiencia[0]}</b><span>${c.experiencia[1]}</span></div><ul>${c.experiencia[2].map(x => `<li>${x}</li>`).join('')}</ul></div>
<h2>${c.t.hab}</h2>${c.habilidades.map(([a, b]) => `<p><b>${a}:</b> ${b}</p>`).join('')}
<h2>${c.t.proj}</h2>${c.projetos.map(([a, b, u]) => `<div class="item"><div class="linha"><b>${a}</b><span>${link(u)}</span></div><p>${b}</p></div>`).join('')}
<h2>${c.t.form}</h2>${c.formacao.map(([a, b]) => `<div class="linha"><b>${a}</b><span>${b}</span></div>`).join('')}
<h2>${c.t.cert}</h2><p>${c.certificacoes}</p>
<h2>${c.t.idi}</h2><p>${c.idiomas}</p>
</body></html>`;

const pasta = await mkdtemp(join(tmpdir(), 'curriculos-'));
try {
  await Promise.all(curriculos.map(async (c, i) => {
    const fonte = join(pasta, `${i}.html`);
    const saida = resolve('assets', c.arquivo);
    await writeFile(fonte, html(c), 'utf8');
    await roda(navegador, ['--headless', '--disable-gpu', '--no-first-run', `--user-data-dir=${join(pasta, `perfil-${i}`)}`,
      '--no-pdf-header-footer', `--print-to-pdf=${saida}`, pathToFileURL(fonte).href], { timeout: 50000 });
    console.log('ok', c.arquivo);
  }));
} finally {
  await rm(pasta, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
