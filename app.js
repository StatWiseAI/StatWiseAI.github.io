'use strict';

const projects = [
  {name:'Business Intelligence & Decision Support Capstone',repo:'-bi-capstone-2026',category:'analytics',label:'Analytics',icon:'↗',description:'A portfolio of applied business intelligence and decision-support work, built around practical questions and measurable outcomes.',tags:['Business intelligence','Decision support'],language:'Portfolio'},
  {name:'Professional AI Agent Blueprint',repo:'ai-agent-professional-blueprint',category:'ai',label:'AI & decisioning',icon:'✳',description:'A no-code-first toolkit for planning, governing, deploying, and operating AI agents in production settings.',tags:['AI agents','Governance'],language:'Blueprint'},
  {name:'Demand Forecasting & Predictive Contact Scoring',repo:'AI-Driven-Demand-Forecasting-and-Predictive-Contact-Scoring-in-Continuing-Education-Supply-Chains',category:'ai',label:'AI & decisioning',icon:'✳',description:'An AI-powered contact-scoring system using gradient-boosted models to prioritize likely bookings for new events.',tags:['Machine learning','Forecasting'],language:'Python'},
  {name:'Whisky & Spirits Sales Forecasting',repo:'Alcohol-Forcasting-in-Africa',category:'analytics',label:'Analytics',icon:'▥',description:'An interactive dashboard for exploring, statistically analyzing, and forecasting whisky and spirits sales across African markets.',tags:['Forecasting','Dashboard'],language:'Python'},
  {name:'AlphaChain',repo:'AlphaChain',category:'markets',label:'Markets & finance',icon:'⌁',description:'An AI-assisted market decision-support tool adapting demand sensing, safety-stock, and bullwhip-effect concepts into explainable signals.',tags:['Market research','Explainable AI'],language:'Python'},
  {name:'AlphaChain Extended',repo:'Alphachainextended',category:'markets',label:'Markets & finance',icon:'⌁',description:'An extended AlphaChain research build exploring supply-chain-inspired market signals with an explanation layer.',tags:['Market research','Decision support'],language:'Python'},
  {name:'AlphaChain Plus',repo:'Alphachainplus',category:'markets',label:'Markets & finance',icon:'⌁',description:'A further AlphaChain iteration combining market analysis concepts with risk-aware, explainable decision support.',tags:['Market research','Risk analysis'],language:'Python'},
  {name:'Sustainability & Carbon Footprint Tracker',repo:'carbon-footprint-tracker',category:'operations',label:'Operations & climate',icon:'◉',description:'A Power BI dashboard and AI companion for monitoring supply-chain emissions across transport, sourcing, and warehouse operations.',tags:['Sustainability','Supply chain'],language:'Python'},
  {name:'Clinical CDISC AI Agent',repo:'clinical-cdisc-ai-agent',category:'ai',label:'AI & decisioning',icon:'✳',description:'A clinical-development assistant for CDISC questions, study-document retrieval, and inspection of common research data formats.',tags:['Clinical AI','RAG'],language:'Python'},
  {name:'Customer Churn Prediction & AI Agent',repo:'customer-Churn-Dashboard',category:'analytics',label:'Analytics',icon:'▥',description:'An end-to-end churn project combining a machine-learning pipeline, natural-language business Q&A, and interactive dashboards.',tags:['Predictive analytics','Dashboard'],language:'Python'},
  {name:'Delivery Risk Dashboard & AI Agent',repo:'delivery-risk-dashboard',category:'operations',label:'Operations & climate',icon:'◉',description:'SKU-level delivery-risk prediction to help supply-chain teams identify potential delays and act before shipments are late.',tags:['Supply chain','Risk modeling'],language:'Jupyter'},
  {name:'Demand Forecasting BI Dashboard',repo:'demand-forecasting-bi-dashboard',category:'operations',label:'Operations & climate',icon:'◉',description:'Time-series forecasting and business intelligence to support inventory planning, reduce stockout risk, and protect working capital.',tags:['Forecasting','Inventory'],language:'Jupyter'},
  {name:'NASDAQ & MES Entry–Exit Dashboard',repo:'Entry-Exit-Dashboard-for-Nasdaq-and-MES',category:'markets',label:'Markets & finance',icon:'⌁',description:'A unified trading-analysis workspace that brings performance data and technical indicators together to support more consistent decisions.',tags:['Trading','Dashboard'],language:'HTML'},
  {name:'Financial Dashboard',repo:'financial-dashboard',category:'analytics',label:'Analytics',icon:'▥',description:'A polished R Shiny application with interactive financial visualizations and responsive reporting for financial analysis.',tags:['Finance','Shiny'],language:'R'},
  {name:'MERIDIAN AI Assistant',repo:'meridian-ai-agent',category:'markets',label:'Markets & finance',icon:'⌁',description:'A research companion for a live market terminal, summarizing market context, supporting factors, risks, and confidence for human review.',tags:['Market research','AI assistant'],language:'Python'},
  {name:'Predictive Scoring for Seminar Marketing',repo:'predictive-scoring-AI-Agent-for-Seminar-Marketing',category:'ai',label:'AI & decisioning',icon:'✳',description:'A customer-prioritization system that helps event teams focus outreach on contacts most likely to book a seminar or conference.',tags:['Predictive scoring','Marketing'],language:'Python'},
  {name:'Shape Trading Habits with Data',repo:'Shape-Trading-Habit-with-Data-System',category:'markets',label:'Markets & finance',icon:'⌁',description:'A data-driven decision-support system for reviewing trading performance, understanding habits, and finding opportunities to improve.',tags:['Trading','Behavior analytics'],language:'Python'},
  {name:'International Retail Sell-Out Reporting',repo:'Standardized-International-Retail-Sell-Out-Report',category:'analytics',label:'Analytics',icon:'▥',description:'A standardized retail reporting framework with governed KPIs, executive and commercial views, drill-downs, and data-quality monitoring.',tags:['Retail analytics','KPI governance'],language:'Python'},
  {name:'StatWise AlphaChain',repo:'StatWise-AlphaChain',category:'markets',label:'Markets & finance',icon:'⌁',description:'An explainable, risk-aware decision-support framework combining supply-chain, macroeconomic, and market signals for gold analysis.',tags:['Gold markets','Explainable AI'],language:'Python'},
  {name:'AI-Powered Supply Chain Control Tower',repo:'Supply-Chain-Control-Tower',category:'operations',label:'Operations & climate',icon:'◉',description:'An end-to-end BI system connecting data pipelines, machine-learning models, dashboards, and an AI companion for operations.',tags:['Supply chain','Control tower'],language:'Python'}
];

const grid = document.querySelector('#project-grid');
const search = document.querySelector('#project-search');
const results = document.querySelector('#results-line');
const emptyState = document.querySelector('#empty-state');
const filterButtons = [...document.querySelectorAll('.filter-button')];
let activeFilter = 'all';

function renderProjects() {
  const query = search.value.trim().toLowerCase();
  const visible = projects.filter(project => {
    const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
    const searchable = `${project.name} ${project.description} ${project.tags.join(' ')} ${project.language}`.toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  grid.innerHTML = visible.map(project => `
    <article class="project-card">
      <div class="card-top">
        <span class="card-category"><span class="category-mark" aria-hidden="true">${project.icon}</span>${project.label}</span>
        <a class="card-link" href="https://github.com/StatWiseAI/${encodeURIComponent(project.repo)}" target="_blank" rel="noreferrer" aria-label="View ${escapeHtml(project.name)} repository on GitHub">↗</a>
      </div>
      <h3>${escapeHtml(project.name)}</h3>
      <p class="card-description">${escapeHtml(project.description)}</p>
      <div class="card-bottom">
        <div class="card-tags">${project.tags.map(tag => `<span class="card-tag">${escapeHtml(tag)}</span>`).join('')}</div>
        <span class="card-language">${escapeHtml(project.language)}</span>
      </div>
    </article>`).join('');

  results.textContent = query ? `Showing ${visible.length} ${visible.length === 1 ? 'project' : 'projects'} matching “${search.value.trim()}”` : activeFilter === 'all' ? `Showing all ${projects.length} projects` : `Showing ${visible.length} ${visible.length === 1 ? 'project' : 'projects'} in ${filterButtons.find(button => button.dataset.filter === activeFilter).childNodes[0].textContent.trim()}`;
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
}

function updateCounts() {
  document.querySelector('#project-count').textContent = String(projects.length).padStart(2, '0');
  document.querySelector('[data-count="all"]').textContent = String(projects.length);
  for (const category of ['ai', 'analytics', 'markets', 'operations']) {
    document.querySelector(`[data-count="${category}"]`).textContent = String(projects.filter(project => project.category === category).length);
  }
  document.querySelector('#year').textContent = String(new Date().getFullYear());
}

filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('is-active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  renderProjects();
}));
search.addEventListener('input', renderProjects);
document.querySelector('#reset-search').addEventListener('click', () => {
  search.value = '';
  activeFilter = 'all';
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === 'all';
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderProjects();
  search.focus();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});

updateCounts();
renderProjects();
