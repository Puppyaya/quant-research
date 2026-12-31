import icons from './icons.js?v=2'
import {ids,labels,categories,tags,tagsEn,zh} from './content.js'
import {en} from './english.js'
import {explore,release,illustrate} from './explore.js?v=3'
import {fieldNotes} from './notes.js?v=3'
const $=s=>document.querySelector(s)
const main=$('main')
const github='https://github.com/Puppyaya'
const mail='mailto:yaoly202412@163.com'
const sym=(name,size=18)=>'<svg class="icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[name].map(([tag,obj])=>'<'+tag+' '+Object.entries(obj).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
let notes,english=localStorage.getItem('locale')==='en',cases,cat,filter=0,search='',route=''
const t=(a,b)=>english?b:a
const org=i=>i===3||i===11?t('个人项目','Personal project'):i===9||i===10?t('拾贝投资','Shibei Investment'):i===5?t('量函科技 · 延伸研究','Lianghan · extension'):t('量函科技','Lianghan Technology')
const link=(path,text,cls='')=>'<a class="'+cls+'" href="#/'+path+'">'+text+'</a>'
const external=(url,txt)=>'<a class="inline" href="'+url+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>'
const pdf=(full=false)=>'<a class="inline" download href="assets/Luyang-Yao-'+(full?'Studies':'Research')+'.pdf?v=2">'+sym('FileText',17)+t(full?'完整作品集':'精选作品集',full?'Full portfolio':'Selected studies')+'</a>'
const cv=()=>'<a class="inline cv" href="assets/Luyang-Yao-CV-'+t('ZH','EN')+'.pdf?v=2" download>'+sym("FileUser",17)+t('简历','CV')+'</a>'
const brand=()=>link('', '<img src="assets/mark.svg" alt="" width="28" height="25">Luyang Yao','brand')
const email=()=>'<a class="inline" href="'+mail+'">'+sym('Mail',17)+t('邮箱','Email')+'</a>'
const git=()=>external(github,sym('Github',17)+'GitHub')
const title=(icon,zh,en)=>'<h2>'+sym(icon,25)+t(zh,en)+'</h2>'
function chrome(){
 const nav=[['',t('精选研究','Selected Research')],['research',labTitle()],['systems',systemsTitle()],['notes',notesTitle()],['about',aboutTitle()]]
 const section=ids.includes(route)?(['gold','book'].includes(route)?'systems':'research'):route
 $('header').innerHTML='<div class="wrap top">'+brand()+'<nav id="nav">'+nav.map(([id,text])=>link(id,text,id===section?'current':'')).join('')+'</nav><div class="tools"><button id="lang" title="'+t('English','简体中文')+'">'+sym('Globe',17)+t('EN','中文')+'</button><button id="hamb" aria-label="'+t("菜单","Menu")+'" aria-controls="nav" aria-expanded="false">'+sym("Menu",24)+'</button></div></div>'
 $('#lang').onclick=()=>{english=!english;localStorage.setItem('locale',english?'en':'zh');render(false)}
 $('#hamb').onclick=()=>menu(!$('#nav').classList.contains('open'))
 $('#nav .current')?.setAttribute('aria-current','page')
 $('header').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu(false)))
 $('footer').innerHTML='<div class="wrap footer-inner"><p>'+t('图表来自历史研究与模拟，不代表实盘业绩。','Charts reflect historical research and simulations, not live performance.')+'</p><p>© 2026 Luyang Yao. '+t('布局改编自 ','Layout adapted from ')+external('https://github.com/academicpages/academicpages.github.io','AcademicPages')+' · '+external('https://github.com/mmistakes/minimal-mistakes','Minimal Mistakes')+' · '+external('assets/academicpages-license.txt','MIT')+'</p></div>'
}
function menu(on){
 $('#nav').classList.toggle('open',on)
 $('#hamb').setAttribute('aria-expanded',on)
 $('#hamb').innerHTML=sym(on?'X':'Menu',24)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 if($('#nav').classList.contains('open')&&!e.composedPath().includes($('header')))menu(false)
})

// AcademicPages' author profile and paper list, adapted for the static portfolio.
function author(){
 return `<aside class="sidebar" aria-label="${t('个人信息','Profile')}" itemscope itemtype="https://schema.org/Person">
  <div class="author__avatar"><img src="assets/ridge.webp" alt="" width="175" height="175"></div>
  <div class="author__content">
    <div class="author__name" itemprop="name"><span class="mobile-name">姚路阳</span>Luyang Yao</div>
    <p class="author__bio" itemprop="jobTitle">${t('量化研究员','Quantitative Researcher')}</p>
  </div>
  <ul class="author__urls">
    <li>${sym('MapPin',16)}${t('中国，广州','Guangzhou, China')}</li>
    <li>${sym('Building2',16)}${t('量函科技','Lianghan Technology')}</li>
    <li>${email()}</li>
    <li>${git()}</li>
    <li>${cv()}</li>
    <li>${link('about',sym('BriefcaseBusiness',16)+t('工作经历','Experience'),'inline')}</li>
  </ul>
 </aside>`
}
function experience(){
 const entries=[
  ['ChartNoAxesCombined','量函科技','Lianghan Technology','量化研究员','Quantitative Researcher','2026.08',t('至今','Present'),
   '研究 A 股行业龙头、多因子选股与 ETF 轮动，检验因子筛选和交易执行对组合的影响。',
   'I work on industry leaders, multi-factor portfolios and ETF rotation, from signal design through execution.'],
  ['ChartCandlestick','拾贝投资','Shibei Investment','量化研究实习生','Quantitative Research Intern','2025.01','2025.08',
   '构建大小盘与成长价值轮动信号，研究黄金期货跨市场价差与跨境 ETF 折溢价。',
   'Built equity style rotation signals and studied gold futures spreads and cross-border ETF premiums.'],
  ['Landmark','中信证券','CITIC Securities','投资银行 IPO 实习生','Investment Banking Intern','2024.10','2024.12',
   '参与制造业企业 IPO 现场尽调，核查业务合同与财务凭证。',
   'Reviewed commercial contracts and financial records during due diligence for a manufacturing IPO.'],
  ['Database','德勤华永','Deloitte','IT 审计实习生','IT Audit Intern','2023.07','2023.08',
   '整理 IT 审计底稿，梳理财务流程自动化需求。',
   'Prepared IT audit working papers and mapped requirements for finance automation.']
 ]
 return '<section id="experience">'+title('BriefcaseBusiness','工作与实习经历','Experience')+
  '<ul class="experience">'+entries.map(([icon,cn,en,jobCN,jobEN,start,end,detailCN,detailEN])=>
   `<li><div class="experience-entry">${sym(icon,18)}<strong>${t(cn,en)}</strong><span class="role">${t(jobCN,jobEN)}</span><span class="dates">${start} – ${end}</span></div><p class="experience-detail">${t(detailCN,detailEN)}</p></li>`
  ).join('')+'</ul></section>'
}
function selected(){
 const studies=[
  [0,'Alpha-R1',2,'correlation','因子家族的五日 IC 相关性','Five-day IC correlation by family',
   '各模型每天从同一因子池选出 12 项。LambdaRank 更常选中排名靠前的因子，但在个股排序上，正交多周期模型的日 ICIR 最高。',
   'With 12 factors selected per day, LambdaRank picked more top-quartile factors, but the orthogonal model had the highest daily ICIR for stock rankings.'],
  [2,'GateAlpha',4,'refit','四种模型的收益与回撤对照','Return and drawdown across four models',
   '引入 JEPA 特征后，集成模型的前 12 只股票组合优于基准，但拆开十组随机种子，只有三组跑赢。',
   'The top-12 portfolio using an ensemble of JEPA blends beat the baseline. Just three of ten individual runs did.'],
  [1,'F6-R1',3,'lag','基准与延迟一日的回测净值','Baseline and delayed portfolio NAV',
   '回放 1,937 个交易日，分别测试交易成本、执行延迟和资金规模。仅把交易推迟一天，最大回撤就从 19.30% 升至 30.87%。',
   'Replaying 1,937 sessions with a one-day execution lag increased drawdown from 19.30% to 30.87%.'],
  [9,'A-Share',8,'disagree','沪深 300 与中证 1000 的 40 日收益差绝对值','Absolute 40-day return spread between the CSI 300 and CSI 1000',
   '估值和拥挤度两种修正规则在 240 个月中有 224 个月给出相同方向。其余 16 个月都是一方中性，没有一次方向相反。',
   'Valuation and crowding adjustments agreed in 224 of 240 months. I examined their disagreements for incremental information.']
 ]
 return `<section id="selected"><div class="section-heading">${title('FlaskConical','精选研究','Selected Research')}${link('research',t('全部研究','All research')+' (12)','all')}</div>
  ${studies.map(([i,badge,page,key,altCN,altEN,noteCN,noteEN])=>{
    const id=ids[i],label=cases[i][0]
    const extra=link(id+'/'+key,sym('ChartLine',16)+({correlation:t('相关性','Correlations'),lag:t('延迟测试','Execution lag'),refit:t('重训检验','Refits'),disagree:t('信号分歧','Disagreements')})[key],'inline')
    return `<article class="paper-box">
      <a class="paper-box-image" href="#/${id}" tabindex="-1">
       <span class="badge">${badge}</span>
       <img src="assets/figures/${id}.png" alt="${t(altCN,altEN)}" loading="${i<2?'eager':'lazy'}">
      </a>
      <div class="paper-box-text"><h3>${link(id,label)}</h3>
       <p class="meta">${org(i)} <span>·</span> ${cat[categories[i]]}</p>
       <div class="paper-links">${link(id,sym('BookOpen',16)+t('研究详情','Study'),'inline')}${extra}${notes.some(n=>n.study===id)?link('notes/'+id,sym('NotepadText',16)+t('笔记','Note'),'inline'):''}${external('assets/Luyang-Yao-Studies.pdf?v=2#page='+page,sym('FileText',16)+'PDF')}</div>
       <p class="abstract">${t(noteCN,noteEN)}</p>
      </div></article>`
  }).join('')}
  <div class="end-links">${link('research',sym('Library',18)+t('浏览全部 12 个研究专题','Browse all 12 studies'),'inline')}${pdf(true)}</div>
 </section>`
}
function noteRows(entries){
 return '<div class="note-list">'+entries.map(n=>link('notes/'+n.id,`
   <span class="topic">${n.topic}</span>
   <div><h3>${n.title}</h3><p>${n.summary}</p></div>
   ${sym('BookOpenText',20)}`,'note-row')).join('')+'</div>'
}
const notesTitle=()=>t('研究笔记','Research Notes')
const labTitle=()=>t('研究实验室','Research Lab')
const systemsTitle=()=>t('交易系统','Trading Systems')
const aboutTitle=()=>t('关于我','About')
const copyButton=()=>'<button class="copylink" aria-label="'+t('复制链接','Copy link')+'">'+sym('Link2',17)+t('复制链接','Copy link')+'</button>'
function notesIndex(){
 return '<div class="wrap column notes-index"><h1>'+notesTitle()+'</h1><p class="deck">'+t('从复现与回测中遇到的具体问题出发，记录我的检验过程和仍未解决的疑问。','Questions from replications and backtests, the checks I ran and what is still open.')+'</p>'+noteRows(notes)+'</div>'
}
function notePage(n){
 const j=ids.indexOf(n.study),next=notes[(notes.indexOf(n)+1)%notes.length]
 return `<article class="wrap column essay">
  <div class="crumb">${link('notes',notesTitle())}<span>/</span>${n.topic}${copyButton()}</div>
  <h1>${n.title}</h1>
  <p class="byline">${t('姚路阳','Luyang Yao')} <span>·</span> ${link(n.study,cases[j][0])}</p>
  <p class="lead">${n.lead}</p>
  ${n.sections.map(([heading,body],i)=>`<section><h2>${heading}</h2><p>${body}</p>
   ${i===0?'<div id="exhibit"></div>':''}</section>`).join('')}
  <p class="next-test"><strong>${t('下一项检验','Next test')}</strong>${n.next}</p>
  <div class="actions">${link(n.study+(n.view?'/'+n.view:''),sym('ChartLine')+n.action,'inline')}${link(n.study,sym('BookOpen')+t('研究详情','Full study'),'inline')}</div>
  <div class="pager">${link('notes',sym('NotebookText')+notesTitle(),'inline')}${link('notes/'+next.id,'<small>'+t('下一篇','Next')+'</small> '+next.title,'inline')}</div>
 </article>`
}
function systems(){
 const demo='orderbook/index.html'
 return `<div class="wrap systems"><h1>${systemsTitle()}</h1>
  <section class="system-lead">
   <div>
    <p class="topic">C++20 &nbsp; / &nbsp; WebAssembly</p>
    <h2>Orderflow Lab</h2>
    <p>${t('我用 C++20 搭建了价格优先、同价时间优先的限价订单簿。模拟器用合成订单流回放排队和成交，逐笔跟踪做市库存、现金与盯市盈亏。','I built a C++20 limit order book with price-time priority. Synthetic order flow drives queueing, fills and inventory-aware quoting, with cash and mark-to-market P&L tracked after each trade.')}</p>
    <div class="actions">
     ${external(demo,sym('Monitor')+t('打开模拟器','Open simulator (中文)'))}
     ${external(github+'/low-latency-order-book-lab',sym('Github')+'GitHub')}
     <a class="inline" download href="orderbook/orderflow-lab-source.zip">${sym('Download')}${t('源码','ZIP')}</a>
    </div>
   </div>
   ${external(demo,'<img width="1014" height="559" src="assets/figures/orderflow.png" alt="'+t('打开模拟器：合成盘口深度和订单队列','Open simulator: synthetic depth and order queues')+'">')}
  </section>
  <section class="benchmark">
   ${title('Activity','原生撮合性能','Native matching performance')}
   <p>${t('Apple M1 上每轮 20 万个合成事件，以下为三轮测试各指标的中位数。计时包括随机数生成与订单索引维护，不含网络、风控或浏览器界面。','Medians of three synthetic runs of 200,000 events each on Apple M1. The timer includes random inputs and index maintenance, excluding network, risk and browser rendering.')}</p>
   <div class="stats">${[['4.69M',t('每秒事件数','Events/s')],['125 ns','p50'],['417 ns','p95'],['708 ns','p99']].map(([v,k])=>'<div><strong>'+v+'</strong><span>'+k+'</span></div>').join('')}</div>
   ${link('book',sym('ChartColumn')+t('查看三轮数据与撮合规则','View individual runs and matching rules'),'inline')}
  </section>
  <section class="execution">${title('ChartCandlestick','成交复盘','Execution review')}${noteRows(notes.filter(n=>n.study==='gold'))}
   ${link('gold',sym('ChartLine')+cases[11][0],'inline')}</section>
 </div>`
}
function quickLab(){
 const shortcuts=[
  ['Database','alpha/library','因子库','Factor library','13 个因子家族','13 factor families'],
  ['ChartSpline','alpha/rolling','滚动 IC','Rolling IC','60 日滚动均值','60-session average'],
  ['Network','gate/refit','逐年重训','Annual refits','固定模型对照','Fixed vs refit'],
  ['Layers3','f6/capacity','交易容量','Trading capacity','成交上限对照','Volume cap test']
 ]
 return '<div class="wrap shortcuts">'+shortcuts.map(([icon,path,zh,en,sub,subEn])=>link(path,sym(icon,23)+'<div><strong>'+t(zh,en)+'</strong><small>'+t(sub,subEn)+'</small></div>')).join('')+'</div>'
}
function home(about){
 const intro=`<section class="intro">
  <h1>${t('姚路阳','Luyang Yao')} <span>${t('Luyang Yao','姚路阳')}</span></h1>
  <p>${t('我在<strong>量函科技</strong>研究 A 股选股与多资产配置，此前在<strong>拾贝投资</strong>研究风格轮动与跨市场价差。','I study stock selection and multi-asset portfolios at <strong>Lianghan Technology</strong>. Previously I researched style rotation and cross-market spreads at <strong>Shibei Investment</strong>.')}</p>
  <p>${t('一个信号从预测到成交，还能保留多少优势？我用因子检验、组合回测和订单簿模拟来回答这个问题。','How much of a signal survives execution? I study this through factor tests, portfolio backtests and order book simulations.')}</p>
  <div class="contacts">${[email(),git(),cv(),pdf()].join('<span aria-hidden="true">/</span>')}</div>
 </section>`
 const notebook=`<section class="notebook"><div class="section-heading">${title('BookOpenText','研究笔记','Research Notes')}${link('notes',t('全部笔记','All notes'),'all')}</div>${noteRows(notes.slice(0,3))}</section>`
 const work=about?experience()+'<div class="end-links">'+link('research',sym('FlaskConical')+labTitle(),'inline')+pdf(true)+'</div>':selected()+notebook
 return '<div class="wrap profile-layout">'+author()+'<div class="homepage">'+intro+work+'</div></div>'
}
function listing(i){
 return link(ids[i],'<div class="source"><b>'+cat[categories[i]]+'</b><small>'+org(i)+'</small></div><div><h3>'+cases[i][0]+'</h3><p>'+cases[i][1]+'</p></div><span class="openlabel">'+sym(i===3?'Monitor':'BookOpen',17)+t(i===3?'模拟器':'阅读研究',i===3?'Simulator':'Read study')+'</span>','listing')
}
const banner=(a,b,desc)=>'<section class="subhero"><div class="wrap"><h1>'+t(a,b)+'</h1><p>'+desc+'</p></div></section>'
function library(){
 return banner('研究实验室','Research Lab',t("从因子构建到交易执行，收录量函科技、拾贝投资及个人研究。","Studies from Lianghan, Shibei and my independent projects."))+quickLab()+'<section class="wrap archive"><div class="controls"><div class="filters">'+cat.map((s,i)=>'<button data-filter="'+i+'">'+s+'</button>').join('')+'</div><label class="search">'+sym('Search')+'<input type="search" aria-label="'+t('搜索研究','Search studies')+'" placeholder="'+t('搜索研究','Search studies')+'"></label></div><div id="results"></div></section>'
}
function list(){
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.filter)===filter))
 const results=ids.map((_,i)=>i).filter(i=>(!filter||categories[i]===filter)&&[...zh[i],...en[i],org(i),labels[i],tags[categories[i]],tagsEn[categories[i]]].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
 $('#results').innerHTML='<div class="count" role="status">'+t(results.length+' 项研究',results.length+' studies')+'</div>'+(results.length?results.map(listing).join(''):'<div class="empty">'+t('未找到相关研究。','No matching studies.')+' <button id="reset">'+t('查看全部','Clear filters')+'</button></div>')
 if($('#reset'))$('#reset').onclick=()=>{filter=0;search=$('input').value='';list()}
}
const dates=['2022.01 – 2026.12','2019.01 – 2026.12','2024.01 – 2026.12','C++20 · WebAssembly','2021.01 – 2024.12','2016.08 – 2025.12','2019.02 – 2026.12','2019.01 – 2026.12','A 股 · Python','2005.01 – 2024.12','AU · GC · ETF','2025.01 – 2026.11']
function detail(i){
 const c=cases[i],next=(i+1)%cases.length,note=notes.find(n=>n.study===ids[i])
 return '<div class="wrap detail"><div class="crumb">'+link('research',labTitle())+'<span>/</span>'+cat[categories[i]]+'</div><article><div class="case-head"><div><div class="case-meta">'+org(i)+'<span>·</span>'+(english&&i===8?'A-shares · Python':dates[i])+'</div><h1>'+c[0]+'</h1><p>'+c[2]+'</p></div>'+copyButton()+'</div><div id="experiment"></div><section class="notes">'+[t('研究设计','Method'),t('主要发现','Findings'),t('适用边界','Limitations')].map((h,j)=>'<div><h3>'+h+'</h3><p>'+c[j+3]+'</p></div>').join('')+'</section>'+(note?noteRows([note]):'')+'</article><div class="pager">'+link('research',sym('Library')+t('全部研究','All research'),'inline')+link(ids[next],'<small>'+t('下一篇','Next')+'</small> '+cases[next][0],'inline')+'</div></div>'
}
function render(top=true){
 release()
 const [page,view]=location.hash.replace(/^#\//,'').split('/')
 const i=ids.indexOf(page)
 route=i>=0||['about','notes','research','systems'].includes(page)?page:''
 cases=english?en:zh;cat=english?tagsEn:tags
 notes=fieldNotes(t)
 const note=route==='notes'&&notes.find(n=>n.id===view)
 const titles={about:aboutTitle(),research:labTitle(),systems:systemsTitle(),notes:note?note.title:notesTitle()}
 document.documentElement.lang=english?'en':'zh-CN'
 document.title=(i>=0?cases[i][0]:titles[route]||t('量化研究','Quantitative Research'))+' | Luyang Yao 姚路阳'
 chrome()
 if(route==='research'){
   main.innerHTML=library()
   $('.search input').value=search
   $('.search input').oninput=e=>{search=e.target.value;list()}
   document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;list()})
   list()
 }else if(route==='systems'){
   main.innerHTML=systems()
 }else if(route==='notes'){
   main.innerHTML=note?notePage(note):notesIndex()
   if(note)illustrate(note.id,t)
 }else if(i>=0){
   main.innerHTML=detail(i)
   explore(i,t,sym,view)
 }else{
   main.innerHTML=home(route==='about')
 }
 const b=$('.copylink')
 if(b)b.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(location.href)
    b.innerHTML=sym('Check')+t('已复制','Copied')
    setTimeout(()=>b.innerHTML=sym('Link2',17)+t('复制链接','Copy link'),2000)
   }catch{prompt(t('专题链接','Study URL'),location.href)}
 }
 if(top)window.scrollTo(0,0)
}
window.addEventListener('hashchange',()=>render())
render()
