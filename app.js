import icons from './icons.js'
import {ids,labels,categories,tags,tagsEn,zh} from './content.js'
import {en} from './english.js'
import {explore,release} from './explore.js'
const $=s=>document.querySelector(s)
const main=$('main')
const github='https://github.com/Puppyaya'
const mail='mailto:yaoly202412@163.com'
const sym=(name,size=18)=>'<svg class="icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[name].map(([tag,obj])=>'<'+tag+' '+Object.entries(obj).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
let english=localStorage.getItem('locale')==='en', T,cases,cat,filter=0,search='',route=''
const t=(a,b)=>english?b:a
const heading=(a,b)=>'<h2>'+t(a,b)+'</h2>'+t('<span class="parallel">'+b+'</span>','')
const org=i=>i===3||i===11?t('个人项目','Personal project'):i===9||i===10?t('拾贝投资','Shibei Investment'):i===5?t('量函科技 · 延伸研究','Lianghan · extension'):t('量函科技','Lianghan Technology')
const link=(path,text,cls='')=>'<a class="'+cls+'" href="#/'+path+'">'+text+'</a>'
const pdf=(full=false)=>'<a class="inline" download href="assets/Luyang-Yao-'+(full?'Studies':'Research')+'.pdf">'+sym('FileText')+t(full?'完整作品集':'研究作品集',full?'All studies':'Portfolio')+'<small>PDF</small></a>'
const external=(url,txt)=>'<a class="inline" href="'+url+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>'
const cv=()=>'<a class="cv" href="assets/Luyang-Yao-CV-'+t('ZH','EN')+'.pdf" download>'+sym("Download",17)+t('下载简历','Resume')+'</a>'
const contact=()=>'<div class="contact"><a class="inline" href="'+mail+'">'+sym('Mail',19)+t('联系我','Email')+'</a>'+external(github,sym('Github',19)+'GitHub')+pdf()+'</div>'
const brand=()=>link('','<img src="assets/mark.svg" alt="">Luyang Yao','brand')
function chrome(){
 const nav=[['',t('首页','Home')],['research',t('研究项目','Research')],['alpha',t('因子实验室','Factor Lab')],['book',t('交易系统','Trading Lab')],['about',t('关于我','About')]]
 const key=nav.some(n=>n[0]===route)?route:'research'
 $('header').innerHTML='<div class="wrap top">'+brand()+'<nav id="nav">'+nav.map(([id,text])=>link(id,text,key===id?'current':'')).join('')+'</nav><div class="tools"><button id="lang" title="'+t('English','简体中文')+'">'+sym('Globe',17)+t('EN','中文')+'</button>'+cv()+'<button id="hamb" aria-label="'+t("菜单","Menu")+'" aria-controls="nav" aria-expanded="false">'+sym("Menu",24)+'</button></div></div>'
 $('#nav').insertAdjacentHTML('beforeend',cv())
 $('#lang').onclick=()=>{english=!english;localStorage.setItem('locale',english?'en':'zh');render(false)}
 $('#hamb').onclick=()=>menu(!$('#nav').classList.contains('open'))
 $('header').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu(false)))
 $('footer').innerHTML='<div class="wrap"><div class="bottom">'+brand()+contact()+'</div><div class="fine"><span>'+t('历史回测与模拟仅用于研究展示，不代表真实账户业绩。','Historical simulations are research exhibits, not live account results.')+'</span><span>© 2026 Luyang Yao</span></div></div>'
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
const art=i=>'<div class="art a'+i+'"><div></div></div>'
function home(){
 return '<section class="hero"><div class="wrap"><div class="intro"><div class="eyebrow">Quantitative Researcher</div><h1>Luyang Yao <span lang="zh-CN">姚路阳</span></h1><p>'+t('新加坡国立大学量化金融硕士在读。<br>研究股票因子、系统化投资组合与交易执行。','MSc in Quantitative Finance at NUS.<br>Equity factors, systematic portfolios and trade execution.')+'</p>'+contact()+'</div></div></section><section class="wrap featured"><div class="rowhead"><div>'+heading("精选研究","Selected Research")+'</div>'+link("research",t('全部研究','All research')+sym('Library',17),'inline all')+'</div><div class="features">'+[0,1,2].map(i=>link(ids[i],art(i)+'<div class="copy"><div class="tag">'+sym(['Layers3','ChartLine','FlaskConical'][i],16)+cat[categories[i]]+'</div><h3>'+cases[i][0]+'</h3><p>'+cases[i][1]+'</p></div>','feature')).join('')+'</div></section><section class="wrap further"><div class="rowhead"><div>'+heading("交易与市场","Execution & Markets")+'</div></div>'+[3,9,10,11].map(i=>listing(i)).join('')+'</section>'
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
function profile(){
 const a=t([['量函科技','量化研究员 · 股票研究与多资产策略','2026.08 至今'],['拾贝投资','量化研究实习 · 风格轮动与跨市场价差','2025.01 – 2025.08'],['中信证券','投资银行 · IPO 项目实习','2024.10 – 2024.12'],['德勤华永','信息技术审计实习','2023.07 – 2023.08'],['新加坡国立大学','理学院 · 量化金融硕士在读','2025.07 – 2027.01'],['浙江大学','经济学院 · 金融学学士','2020.09 – 2024.06']],[['Lianghan Technology','Quantitative research · equities & multi-asset','Aug 2026 – Present'],['Shibei Investment','Research intern · style rotation & relative value','Jan – Aug 2025'],['CITIC Securities','Investment banking · IPO intern','Oct – Dec 2024'],['Deloitte','IT audit intern','Jul – Aug 2023'],['National University of Singapore','MSc in Quantitative Finance · in progress','Jul 2025 – Jan 2027'],['Zhejiang University','Bachelor’s degree in Finance','Sep 2020 – Jun 2024']])
 return banner("姚路阳","Luyang Yao",t("量化研究员 · 新加坡国立大学","Quantitative Researcher · National University of Singapore"))+'<div class="wrap bio"><p>'+t('我在浙江大学读金融学，毕业后用一年时间探索金融行业的不同方向。在中信参与 IPO 尽调后，我发现自己更喜欢用代码和数据验证想法。这让我走进拾贝的量化研究团队，之后在新加坡国立大学继续学习量化金融。','I studied finance at Zhejiang University and spent a year exploring different roles. After working on IPO due diligence at CITIC Securities, I found I preferred testing ideas with code and data. That took me to quantitative research at Shibei and then to graduate study at NUS.')+'</p><p>'+t('我现在关注从预测到交易的差距。比如，筛出更多强因子是否一定改善股票排名？一笔模拟交易换成真实买卖报价，结论还成立吗？这些问题贯穿了我的因子、组合和交易系统研究。','My work follows the gap between prediction and execution. Does selecting more strong factors improve stock rankings? Does a simulated trade still work when bid and ask are replayed? These questions connect my work in factors, portfolios and trading systems.')+'</p>'+contact()+a.map(([k,v,d],i)=>([0,4].includes(i)?'<h2>'+(i?t('教育背景','Education'):t('研究与实习','Experience'))+'</h2>':'')+'<div class="past"><b>'+k+'</b><span>'+v+'</span><small>'+d+'</small></div>').join('')+'<div class="downloads">'+cv()+pdf()+pdf(true)+'</div></div>'
}
function render(top=true){
 release()
 route=location.hash.replace(/^#\//,'').split('/')[0]
 const i=ids.indexOf(route)
 if(i<0&&!['about','research'].includes(route))route=''
 cases=english?en:zh;cat=english?tagsEn:tags
 document.documentElement.lang=english?'en':'zh-CN'
 document.title=(i>=0?cases[i][0]:route==='research'?t('研究项目','Research'):route==='about'?t('关于我','About'):t('量化研究','Quantitative Research'))+' | Luyang Yao 姚路阳'
 chrome()
 main.innerHTML=route==='research'?library():route==='about'?profile():i>=0?detail(i):home()
 if(route==='research'){
   $('.search input').value=search
   $('.search input').oninput=e=>{search=e.target.value;list()}
   document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;list()})
   list()
 }
 if(i>=0){
   const b=$('.copylink')
   b.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);b.innerHTML=sym('Check')+t('已复制','Copied');setTimeout(()=>b.innerHTML=sym("Link2")+t('复制链接','Copy link'),2000)}catch{prompt(t('专题链接','Study URL'),location.href)}}
   explore(i,t,sym)
 }
 if(top)window.scrollTo(0,0)
}
window.addEventListener('hashchange',()=>render())
render()
