import icons from './icons.js?v=2'
import {ids,labels,categories,tags,tagsEn,zh} from './content.js'
import {en} from './english.js'
import {explore,release} from './explore.js?v=2'
const $=s=>document.querySelector(s)
const main=$('main')
const github='https://github.com/Puppyaya'
const mail='mailto:yaoly202412@163.com'
const sym=(name,size=18)=>'<svg class="icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[name].map(([tag,obj])=>'<'+tag+' '+Object.entries(obj).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
let english=localStorage.getItem('locale')==='en',cases,cat,filter=0,search='',route=''
const t=(a,b)=>english?b:a
const org=i=>i===3||i===11?t('个人项目','Personal project'):i===9||i===10?t('拾贝投资','Shibei Investment'):i===5?t('量函科技 · 延伸研究','Lianghan · extension'):t('量函科技','Lianghan Technology')
const link=(path,text,cls='')=>'<a class="'+cls+'" href="#/'+path+'">'+text+'</a>'
const external=(url,txt)=>'<a class="inline" href="'+url+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>'
const pdf=(full=false)=>'<a class="inline" download href="assets/Luyang-Yao-'+(full?'Studies':'Research')+'.pdf?v=2">'+sym('FileText',17)+t(full?'完整作品集':'精选作品集',full?'Full portfolio':'Selected studies')+'</a>'
const cv=()=>'<a class="inline cv" href="assets/Luyang-Yao-CV-'+t('ZH','EN')+'.pdf?v=2" download>'+sym("FileUser",17)+t('简历','CV')+'</a>'
const brand=()=>link('',"Luyang Yao’s Homepage",'brand')
const email=()=>'<a class="inline" href="'+mail+'">'+sym('Mail',17)+t('邮箱','Email')+'</a>'
const git=()=>external(github,sym('Github',17)+'GitHub')
const title=(icon,zh,en)=>'<h2>'+sym(icon,25)+t(zh,en)+'</h2>'
function chrome(){
 const nav=[['research',t('全部研究','Research')],['alpha',t('因子实验室','Factor Lab')],['book',t('交易系统','Trading Lab')]]
 $('header').innerHTML='<div class="wrap top">'+brand()+'<nav id="nav">'+nav.map(([id,text])=>link(id,text,id===route?'current':'')).join('')+'</nav><div class="tools"><button id="lang" title="'+t('English','简体中文')+'">'+sym('Globe',17)+t('EN','中文')+'</button><button id="hamb" aria-label="'+t("菜单","Menu")+'" aria-controls="nav" aria-expanded="false">'+sym("Menu",24)+'</button></div></div>'
 $('#lang').onclick=()=>{english=!english;localStorage.setItem('locale',english?'en':'zh');render(false)}
 $('#hamb').onclick=()=>menu(!$('#nav').classList.contains('open'))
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
  [1,'F6-R1',3,'lag','基准与延迟一日的回测净值','Baseline and delayed portfolio NAV',
   '回放 1,937 个交易日，分别测试交易成本、执行延迟和资金规模。仅把交易推迟一天，最大回撤就从 19.30% 升至 30.87%。',
   'Replaying 1,937 sessions with a one-day execution lag increased drawdown from 19.30% to 30.87%.'],
  [2,'GateAlpha',4,'refit','四种模型的收益与回撤对照','Return and drawdown across four models',
   '对比引入 JEPA 特征前后的选股表现，用十组随机种子与逐年重训检验模型的稳定性。',
   'I tested JEPA features with ten training seeds and annual refits to check how reliably the model ranked stocks.'],
  [3,'C++20',10,'','订单簿模拟器中的双边市场深度','Bid and ask depth in the simulated book',
   '按价格和时间优先撮合订单，跟踪做市库存和逐笔盈亏。撮合引擎通过 WebAssembly 在浏览器中运行。',
   'A price-time priority matching engine with inventory-aware quoting and mark-to-market P&L, running in WebAssembly.'],
  [5,'DS',6,'','平滑前后的月均 Rank IC','Annual comparison of monthly Rank IC',
   '原始因子有 27.9% 的观测值并列第一。我对分母做了平滑处理，十年中有九年的平均 IC 提高，但控制行业、市值等因素后，改善不再显著。',
   'Smoothing broke ties at the maximum and improved mean IC in nine of ten years. The gain was no longer significant after controlling for other exposures.'],
  [9,'A-Share',8,'disagree','沪深 300 与中证 1000 的 40 日收益差绝对值','Absolute 40-day return spread between the CSI 300 and CSI 1000',
   '估值和拥挤度两种修正规则在 240 个月中有 224 个月给出相同方向。其余 16 个月都是一方中性，没有一次方向相反。',
   'Valuation and crowding adjustments agreed in 224 of 240 months. I examined their disagreements for incremental information.']
 ]
 return `<section id="selected"><div class="section-heading">${title('NotebookText','精选研究','Selected Research')}${link('research',t('全部研究','All research')+' (12)','all')}</div>
  ${studies.map(([i,badge,page,key,altCN,altEN,noteCN,noteEN])=>{
    const id=ids[i],label=cases[i][0]
    const extra=i===3 ? external('orderbook/index.html',sym('Monitor',16)+t('模拟器','Demo'))+external(github+'/low-latency-order-book-lab',sym('Github',16)+t('源码','Code')) :
      key ? link(id+'/'+key,sym('ChartLine',16)+({correlation:t('相关性','Correlations'),lag:t('延迟测试','Execution lag'),refit:t('重训检验','Refits'),disagree:t('信号分歧','Disagreements')})[key],'inline') : ''
    return `<article class="paper-box">
      <a class="paper-box-image" href="#/${id}" tabindex="-1">
       <span class="badge">${badge}</span>
       <img src="assets/figures/${id}.png" alt="${t(altCN,altEN)}" loading="${i<2?'eager':'lazy'}">
      </a>
      <div class="paper-box-text"><h3>${link(id,label)}</h3>
       <p class="meta">${org(i)} <span>·</span> ${cat[categories[i]]}</p>
       <div class="paper-links">${link(id,sym('BookOpen',16)+t('研究详情','Study'),'inline')}${extra}${external('assets/Luyang-Yao-Studies.pdf?v=2#page='+page,sym('FileText',16)+'PDF')}</div>
       <p class="abstract">${t(noteCN,noteEN)}</p>
      </div></article>`
  }).join('')}
  <div class="end-links">${link('research',sym('Library',18)+t('浏览全部 12 个研究专题','Browse all 12 studies'),'inline')}${pdf(true)}</div>
 </section>`
}
function home(){
 return `<div class="wrap profile-layout">${author()}<div class="homepage">
   <section class="intro">
    <h1>${t('姚路阳','Luyang Yao')} <span>${t('Luyang Yao','姚路阳')}</span></h1>
    <p>${t('我在<strong>量函科技</strong>研究 A 股选股与多资产配置，此前在<strong>拾贝投资</strong>研究风格轮动与跨市场价差。','I am a quantitative researcher at <strong>Lianghan Technology</strong>, working on stock selection and multi-asset portfolios. Previously, I studied style rotation and cross-market spreads at <strong>Shibei Investment</strong>.')}</p>
    <p>${t('一个信号从预测到成交，还能保留多少优势？我用因子检验、组合回测和订单簿模拟来回答这个问题。','How much of a signal survives execution? I study that question through factor tests, portfolio backtests and order book simulations.')}</p>
    <div class="contacts">${[email(),git(),cv(),pdf()].join('<span aria-hidden="true">/</span>')}</div>
   </section>
   ${experience()}${selected()}
  </div></div>`
}
function listing(i){
 return link(ids[i],'<div class="source"><b>'+cat[categories[i]]+'</b><small>'+org(i)+'</small></div><div><h3>'+cases[i][0]+'</h3><p>'+cases[i][1]+'</p></div><span class="openlabel">'+sym(i===3?'Monitor':'BookOpen',17)+t(i===3?'模拟器':'阅读研究',i===3?'Simulator':'Read study')+'</span>','listing')
}
const banner=(a,b,desc)=>'<section class="subhero"><div class="wrap"><h1>'+t(a,b)+'</h1><p>'+desc+'</p></div></section>'
function library(){
 return banner("研究项目","Research",t("从因子构建到交易执行，收录量函科技、拾贝投资及个人研究。","Studies from Lianghan, Shibei and my independent projects."))+'<section class="wrap archive"><div class="controls"><div class="filters">'+cat.map((s,i)=>'<button data-filter="'+i+'">'+s+'</button>').join('')+'</div><label class="search">'+sym('Search')+'<input type="search" aria-label="'+t('搜索研究','Search studies')+'" placeholder="'+t('搜索研究','Search studies')+'"></label></div><div id="results"></div></section>'
}
function list(){
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.filter)===filter))
 const results=ids.map((_,i)=>i).filter(i=>(!filter||categories[i]===filter)&&[...zh[i],...en[i],org(i),labels[i],tags[categories[i]],tagsEn[categories[i]]].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
 $('#results').innerHTML='<div class="count" role="status">'+t(results.length+' 项研究',results.length+' studies')+'</div>'+(results.length?results.map(listing).join(''):'<div class="empty">'+t('未找到相关研究。','No matching studies.')+' <button id="reset">'+t('查看全部','Clear filters')+'</button></div>')
 if($('#reset'))$('#reset').onclick=()=>{filter=0;search=$('input').value='';list()}
}
const dates=['2022.01 – 2026.12','2019.01 – 2026.12','2024.01 – 2026.12','C++20 · WebAssembly','2021.01 – 2024.12','2016.08 – 2025.12','2019.02 – 2026.12','2019.01 – 2026.12','A 股 · Python','2005.01 – 2024.12','AU · GC · ETF','2025.01 – 2026.11']
function detail(i){
 const c=cases[i],next=(i+1)%cases.length
 return '<div class="wrap detail"><div class="crumb">'+link('research',t('研究项目','Research'))+'<span>/</span>'+cat[categories[i]]+'</div><article><div class="case-head"><div><div class="case-meta">'+org(i)+'<span>·</span>'+(english&&i===8?'A-shares · Python':dates[i])+'</div><h1>'+c[0]+'</h1><p>'+c[2]+'</p></div><button class="copylink">'+sym("Link2",17)+t('复制链接','Copy link')+'</button></div><div id="experiment"></div><section class="notes">'+[t('研究设计','Method'),t('主要发现','Findings'),t('适用边界','Limitations')].map((h,j)=>'<div><h3>'+h+'</h3><p>'+c[j+3]+'</p></div>').join('')+'</section></article><div class="pager">'+link('research',sym('Library')+t('全部研究','All research'),'inline')+link(ids[next],'<small>'+t('下一篇','Next')+'</small> '+cases[next][0],'inline')+'</div></div>'
}
function render(top=true){
 release()
 const [page,view]=location.hash.replace(/^#\//,'').split('/')
 route=page==='about'?'':page
 const i=ids.indexOf(route)
 if(i<0&&route!=='research')route=''
 cases=english?en:zh;cat=english?tagsEn:tags
 document.documentElement.lang=english?'en':'zh-CN'
 document.title=(i>=0?cases[i][0]:route==='research'?t('研究项目','Research'):t('量化研究','Quantitative Research'))+' | Luyang Yao 姚路阳'
 chrome()
 main.innerHTML=route==='research'?library():i>=0?detail(i):home()
 if(route==='research'){
   $('.search input').value=search
   $('.search input').oninput=e=>{search=e.target.value;list()}
   document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;list()})
   list()
 }
 if(i>=0){
   const b=$('.copylink')
   b.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);b.innerHTML=sym('Check')+t('已复制','Copied');setTimeout(()=>b.innerHTML=sym("Link2")+t('复制链接','Copy link'),2000)}catch{prompt(t('专题链接','Study URL'),location.href)}}
   explore(i,t,sym,view)
 }
 if(top)window.scrollTo(0,0)
}
window.addEventListener('hashchange',()=>render())
render()
