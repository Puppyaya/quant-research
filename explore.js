const colors=['#1f62ae','#158278','#8a6ab2','#c37c40']
const $=s=>document.querySelector(s)
const pct=x=>(x*100).toFixed(2)+'%'
const decimal=x=>x.toFixed(4)
const section=s=>'<h3 class="figureTitle">'+s+'</h3>'
const caption=s=>'<p class="caption">'+s+'</p>'
const stats=items=>'<div class="stats">'+items.map(([n,k])=>'<div><strong>'+n+'</strong><span>'+k+'</span></div>').join('')+'</div>'
const table=(heads,rows,cls='')=>'<div class="scroll" tabindex="0"><table class="'+cls+'"><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const group=(id,options,active=0)=>'<div class="switch" id="'+id+'">'+options.map((v,j)=>'<button aria-pressed="'+(j===active)+'">'+v+'</button>').join('')+'</div>'
// Keep published experiment URLs stable, including secondary chart controls.
const panels={
 0:[['views',['models','rolling','library','correlation']],['measures',['ic','top','bottom','stock','icir']]],
 1:[['scenarios',['base','cost','lag','capital','capacity']],['mode',['nav','drawdown','monthly','annual','exposure']]],
 2:[['study',['ablation','year','refit','seeds']]],
 9:[['styleview',['spread','disagree']]]
}
function shareView(box,index,view){
 const groups=panels[index]
 if(!groups)return
 const selected=(id)=>Array.from(box.querySelectorAll('#'+id+' button'))
 const parts=(view||'').split('.')
 if(view&&groups[0][1].includes(parts[0])){
  groups.forEach(([id,keys],j)=>{
   const choice=keys.indexOf(parts[j])
   if(choice>0)selected(id)[choice]?.click()
  })
  box.scrollIntoView({block:'start'})
 }
 const root=location.hash.split('/').slice(0,2).join('/')
 box.onclick=e=>{
  if(!e.target.closest('.switch button'))return
  const active=groups.map(([id,keys])=>{
   const k=selected(id).findIndex(b=>b.getAttribute('aria-pressed')==='true')
   return keys[Math.max(k,0)]
  })
  if(groups.length>1&&active[1]===groups[1][1][0])active.pop()
  const suffix=active.length===1&&active[0]===groups[0][1][0]?'':'/'+active.join('.')
  history.replaceState(history.state,'',root+suffix)
 }
}
function attach(id,fn){
 const buttons=[...document.querySelectorAll('#'+id+' button')]
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(v=>v.setAttribute('aria-pressed',v===b));fn(i)})
}
const space=(id='plot')=>'<div class="plot" id="'+id+'"></div>'
let seq=0,instances=[],load
const observer=new ResizeObserver(es=>es.forEach(e=>window.echarts?.getInstanceByDom(e.target)?.resize()))
export function release(){
 seq++;observer.disconnect()
 instances.forEach(x=>x.dispose());instances=[]
}
function loadData(){
 if(!load)load=Promise.all([fetch('assets/aggregate.json').then(r=>r.json()),new Promise((resolve,reject)=>{
   const s=document.createElement('script')
   s.src='assets/echarts.min.js';s.onload=resolve;s.onerror=reject;document.head.append(s)
 })]).then(a=>a[0])
 return load
}
function chart(id,option){
 const el=$('#'+id)
 let instance=echarts.getInstanceByDom(el)
 if(!instance){instance=echarts.init(el,null,{renderer:'canvas'});instances.push(instance);observer.observe(el)}
 instance.setOption({color:colors,animation:false,textStyle:{fontFamily:'Inter, PingFang SC, sans-serif',color:'#415167'},aria:{enabled:true},...option},true)
}
function graph(x,series,{id='plot',type='bar',suffix='',scale=false,precision=2,zoom=false}={}){
 const dark='#52637b',light='#e4eaf3'
 chart(id,{legend:{top:0,left:0,itemWidth:15,itemHeight:8,icon:'roundRect',textStyle:{fontSize:13,color:dark}},
 grid:{left:5,right:12,top:55,bottom:zoom?62:14,containLabel:true},
 xAxis:{type:'category',data:x,boundaryGap:type!=='line',axisTick:{show:false},axisLine:{lineStyle:{color:'#bfcada'},onZero:false},axisLabel:{color:dark,hideOverlap:true,margin:13,formatter:v=>String(v).length===10?v.slice(0,7):v}},
 yAxis:{type:'value',scale,axisLabel:{color:dark,formatter:v=>v+suffix},splitLine:{lineStyle:{color:light}}},
 tooltip:{trigger:'axis',confine:true,textStyle:{fontSize:13},valueFormatter:v=>Number(v).toFixed(precision)+suffix,axisPointer:{type:type==='line'?'line':'shadow'}},
 dataZoom:zoom?[{type:'slider',bottom:8,height:21,borderColor:light,brushSelect:false,showDetail:false,fillerColor:'rgba(41,106,173,.14)'}]:[],
 series:series.map(([name,data])=>({name,type,data,barMaxWidth:46,itemStyle:{borderRadius:[2,2,0,0]},lineStyle:{width:1.7},showSymbol:false,emphasis:{focus:'series'}}))})
}
const seedIds=[11,23,37,41,53,67,71,83,97,109]
const seedDeltas=[-4.45964,-.87164,-.33543,4.22094,-3.23969,-.51609,-5.75608,.81478,-.10554,3.94704]
const goldReplay=[1289.30,1193.40,-4149.70]
function dsDemo(box,t){
 const fields=[['x',t('个股超额收益','Stock excess return'),8,-12],['y',t('同行超额收益','Peer excess return'),-2,-12],['median',t('截面 D 中位数','Median D'),4,0]]
 box.innerHTML=section(t('分母平滑 · 数值示例','Denominator smoothing · example'))+
  '<div class="formulas"><span>DS = |x − y| / D</span><span>Smooth = |x − y| / (D + median D)</span></div>'+
  fields.map(([id,name,v,min])=>`<label class="slider" for="${id}">${name}<input type="range" id="${id}" min="${min}" max="12" value="${v}" step="0.5"><output for="${id}"></output></label>`).join('')+
  '<div class="demo-results" aria-live="polite"><span>DS <b id="raw"></b></span><span>Smooth <b id="smooth"></b></span></div>'+
  caption(t('示例参数，不对应真实个股。分母为零时不计算分数。','Illustrative inputs, not observed stock data. A zero denominator leaves the score undefined.'))
 const calculate=()=>{
  const [x,y,median]=fields.map(([id])=>{
   const control=box.querySelector('#'+id)
   control.nextElementSibling.value=control.value+'%'
   return control.valueAsNumber
  })
  const D=Math.abs(x)+Math.abs(y)
  const ratio=d=>d?(Math.abs(x-y)/d).toFixed(4):'N/A'
  $('#raw').textContent=ratio(D)
  $('#smooth').textContent=ratio(D+median)
 }
 box.oninput=calculate
 calculate()
}
export async function illustrate(id,t){
 const box=$('#exhibit'),current=seq
 if(id==='ds')return dsDemo(box,t)
 if(id==='gold'){
  box.innerHTML=section(t('同一时刻的双边报价 · 美元 / 盎司','Snapshot · USD per ounce'))+
   table(['Bid',t('空头止损价','Stop price'),'Ask'],[['2,798.155','2,798.600','2,798.605']])+
   section(t('这笔空单的模拟盈亏 · 美元','Simulated P&L for this short · USD'))+
   table(t(['固定点差','仅替换点差','双边报价重放'],['Fixed spread','Repriced','Replayed']),[goldReplay.map(n=>n.toFixed(2))])
  return
 }
 box.innerHTML=caption(t('正在载入对照数据…','Loading comparison…'))
 try{
  const d=await loadData()
  if(seq!==current)return
  if(id==='gate'){
   box.innerHTML=section(t('十次训练与 R0 的年化收益差','Annualized spread against R0 by seed'))+space()+
    caption(t('2024.01 至 2026.12，横轴为随机种子，纵轴为年化净收益差（百分点）。历史模拟。','January 2024 to December 2026. Seed on the horizontal axis; annualized net return difference in percentage points. Simulation.'))
   graph(seedIds,[['GateAlpha − R0',seedDeltas]])
  }else if(id==='f6'){
   const names=t(['基准','延迟一天','成交量限 0.1%'],['Baseline','One-day lag','0.1% cap'])
   box.innerHTML=section(t('三种执行条件下的组合','Three execution scenarios'))+
    table(t(['情景','平均仓位','最大回撤'],['Scenario','Exposure','Drawdown']),[0,2,4].map((j,i)=>[names[i],pct(d.summary[j][3]),pct(-d.summary[j][1])]))+
    caption(t('2019.01.02 至 2026.12.25，1,937 个交易日。各情景相对基准只改一个条件。历史回测。','2 Jan 2019 to 25 Dec 2026, 1,937 sessions. Each backtest changes a single assumption.'))
  }
 }catch{
  if(seq!==current)return
  box.innerHTML=caption(t('数据加载失败。','Could not load comparison.'))+'<button>'+t('重试','Retry')+'</button>'
  load=null
  box.querySelector('button').onclick=()=>illustrate(id,t)
 }
}
export async function explore(index,t,sym,view){
 const box=$('#experiment'),current=seq
 const isZh=t(true,false)
 const methods=[t('同池基准','Baseline'),t('正交多周期','Orthogonal'),t('LambdaRank 混合','LambdaRank')]
 const annual=t('年化净收益','Net CAGR'),draw=t('最大回撤幅度','Max drawdown'),sharpe=t('夏普比率','Sharpe'),exp=t('平均仓位','Avg. exposure')
 const sim=t('历史回测，不代表实盘业绩。','Backtest, not live performance.')
 box.innerHTML='<div role="status" class="loading">'+t('载入研究数据…','Loading research data…')+'</div>'
 try{
 const d=await loadData()
 if(current!==seq)return
 const num=(a,n=2)=>a.toFixed(n)
 const years=Array.from({length:5},(_,j)=>2022+j)
 const modelLabels=[t('入选 IC','Selected IC'),t('前四分位','Top quartile'),t('末四分位','Bottom quartile'),t('个股 IC','Stock IC'),t('日 ICIR','Daily ICIR')]
 switch(index){
 case 0:{
  const pool=t({alpha:'Alpha101',auction:'集合竞价',events:'事件',financial:'财报',flow:'资金流',industry:'行业',liquidity:'流动性',margin:'融资融券',mined:'挖掘变体',minute:'分钟',momentum:'动量',tech:'技术指标',valuation:'估值'},
  {alpha:'Alpha101',auction:'Auction',events:'Events',financial:'Financials',flow:'Flow',industry:'Industry',liquidity:'Liquidity',margin:'Margin',mined:'Variants',minute:'Intraday',momentum:'Momentum',tech:'Technical',valuation:'Valuation'})
  box.innerHTML=stats([['422',t('已计算因子及变体','Factors & variants')],['1,202',t('有效信号日','Signal days')],['12',t('每日入选因子','Picks per day')],['5',t('预测期（交易日）','Horizon (days)')]])+group('views',t(['模型对照','滚动 IC','因子库','相关性'],['Models','Rolling IC','Library','Correlations']))+'<div id="panes"></div>'
  const show=k=>{
    release()
    const panel=$('#panes')
    if(k===0){
      panel.innerHTML=section(t('三种筛选模型的年度表现','Model comparison by year'))+group('measures',modelLabels)+space()+section(t('全期均值 · 2022 至 2026','Full sample · 2022–2026'))+table([t('筛选模型','Model'),...modelLabels,t('正向占比','Positive share')],methods.map((m,j)=>[m,...d.models[0][j].map((v,h)=>[1,2].includes(h)?pct(v):v.toFixed(h===4?3:5)),['58.51%','58.58%','58.47%'][j]]))+caption(t('入选 IC 是当日 12 项因子 IC 的均值。个股 IC 衡量合成分数与未来五日收益的秩相关。日 ICIR 未年化。','Selected IC averages 12 factor ICs. Stock IC is rank correlation of composite scores with forward five-day returns. Daily ICIR is not annualized.'))
      const comp=n=>graph(years,methods.map((m,j)=>[m,d.models.slice(1).map(row=>row[j][n]*([1,2].includes(n)?100:1))]),{suffix:[1,2].includes(n)?'%':'',precision:[1,2].includes(n)?2:5})
      attach('measures',comp);comp(0)
    }else if(k===1){
      panel.innerHTML=section(t('个股 Rank IC · 60 个交易日滚动均值','Stock Rank IC · trailing 60 sessions'))+space()+caption(t('股票池为沪深 300 历史成分。预测区间重叠，不能将连续观测视作独立样本。','Historical CSI 300 membership. Forward returns overlap, so adjacent observations are not independent.'))
      graph(d.series[0],methods.map((m,j)=>[m,d.series[j+1]]),{type:'line',precision:4,zoom:true})
    }else if(k===2){
      const status=t({eligible:'候选',research:'单独研究',experimental:'实验变体',blocked:'隔离'},{eligible:'Eligible',research:'Research only',experimental:'Experimental',blocked:'Blocked'})
      panel.innerHTML=section(t('13 类登记项 · 446 项','446 entries across 13 families'))+caption(t('446 项中 24 项财务数据因时点待核实而隔离。其余 422 项并非全部进入主模型。','24 financial features were blocked pending disclosure checks. Only eligible families enter the main candidate pool.'))+table(t(['因子家族','数量','研究状态'],['Family','Count','Eligibility']),Object.entries(d.families).sort((a,b)=>b[1][0]-a[1][0]).map(([id,[n,s]])=>[pool[id],n,status[s]]))
    }else{
      panel.innerHTML=section(t('因子家族的日 IC 相关性','Daily IC correlation by family'))+'<div class="scroll"><div id="matrix"></div></div>'+caption(t('2022 至 2026 年共 1,151 个共同有效日。对每类原始五日 Rank IC 取日均，再计算家族之间的时间序列相关性。未事后调整正负方向。','1,151 common dates during 2022–2026. Pearson correlations of daily family averages of raw five-day Rank ICs. No ex post sign flipping.'))
      const names=d.familyKeys.map(k=>pool[k]),axis={type:'category',data:names,axisLine:{show:false},axisTick:{show:false},axisLabel:{interval:0,fontSize:12}}
      chart('matrix',{tooltip:{confine:true,formatter:({data:[x,y,c]})=>names[x]+' × '+names[y]+' : '+c},grid:{left:70,right:10,bottom:85,top:10},xAxis:axis,yAxis:{...axis,inverse:true},visualMap:{min:-1,max:1,orient:'horizontal',left:'center',bottom:5,calculable:false,inRange:{color:['#cf7943','#f8fbff','#2a62a6']}},series:[{type:'heatmap',data:d.corr.flatMap((a,j)=>a.map((n,i)=>({value:[i,j,n],label:{color:n>.64?'white':'#172a45'}}))),label:{show:true,formatter:p=>p.value[2].toFixed(2)},itemStyle:{borderColor:'white',borderWidth:2}}]})
    }
  }
  attach('views',show);show(0);break
 }
 case 1:{
   const scenarios=t(['基准','单边加 30 bp','延迟一日','本金 500 万','成交量限 0.1%'],['Base','+30 bp per side','One-day lag','CNY 5M','0.1% volume cap'])
   let selected=0,metric=0
   box.innerHTML=group('scenarios',scenarios)+'<div id="numbers"></div>'+group('mode',t(['累计净值','动态回撤','月度收益','年度收益','仓位与换手'],['NAV','Drawdown','Monthly','Annual','Exposure']))+'<div id="panel"></div>'+caption(t('2019.01.02 至 2026.12.25 · 1,937 个交易日。基准初始资金 100 万元，已扣模拟成本。对照组每次改变一个条件。','1,937 sessions from 2 Jan 2019 to 25 Dec 2026. Base capital CNY 1M, simulated costs included. Each stress case changes one condition.')+' '+sim)
   function refresh(){
     release()
     const [a,b,c,e]=d.summary[selected]
     $('#numbers').innerHTML=stats([[pct(a),annual],[pct(-b),draw],[num(c),sharpe],[pct(e),exp]])
     const p=$('#panel'),eq=d.nav[selected],list=selected?[selected,0]:[0]
     if(metric<2){
       p.innerHTML=space()
       graph(d.days,list.map(j=>{
         let peak=1
         return [scenarios[j],metric?d.nav[j].map(v=>{peak=Math.max(v,peak);return 100*(v/peak-1)}):d.nav[j]]
       }),{type:'line',zoom:true,suffix:metric?'%':'',scale:true,precision:metric?2:3})
     }else if(metric===4){
       p.innerHTML=section(t('基准账户 · 每日股票仓位','Base account · daily equity exposure'))+space()+caption(t('日度仓位明细仅保留基准账户。下表为所有情景全期统计。双边换手为每日买卖金额之和除以前日净资产，再按年折算。','Daily positions are available only for the base case. Annualized turnover sums daily traded notional over previous account equity.'))+table([t('情景','Case'),exp,t('年均双边换手','Two-way turnover')],scenarios.map((name,i)=>[name,pct(d.summary[i][3]),num(d.turnover[i])+'×']))
       graph(d.days,[[scenarios[0],d.exposure.map(v=>v*100)]],{type:'line',suffix:'%',zoom:true})
     }else{
       const byPeriod=(arr,size)=>{
        const end={}
        d.days.forEach((v,i)=>end[v.slice(0,size)]=arr[i])
        let previous=1
        return Object.values(end).map(value=>{const v=value/previous-1;previous=value;return v})
       }
       const year=Array.from({length:8},(_,j)=>j+2019)
       if(metric===3){
         p.innerHTML=space()
         graph(year,list.map(j=>[scenarios[j],byPeriod(d.nav[j],4).map(v=>v*100)]),{suffix:'%'})
       }else{
         const months=byPeriod(eq,7)
         p.innerHTML=section(scenarios[selected]+' · '+t('月末净值环比','Calendar month returns'))+caption(t('蓝色为正，棕色为负。2026 年 12 月截至 25 日。','Blue: positive. Brown: negative. December 2026 ends on 25 Dec.'))+table([t('年份','Year'),...Array.from({length:12},(_,j)=>('0'+(j+1)).slice(-2))],year.map((yr,j)=>[yr,...months.slice(j*12,j*12+12).map(x=>'<span style="background:rgba('+(x>=0?'37,109,196':'194,117,66')+','+Math.min(.46,.04+Math.abs(x)*2.1)+')">'+(x*100).toFixed(1)+'%</span>')]),'heat')
       }
     }
   }
   attach('scenarios',j=>{selected=j;refresh()});attach('mode',j=>{metric=j;refresh()});refresh();break
 }
 case 2:{
  const models=['R0','R1',t('等权混合','Equal blend'),'GateAlpha']
  box.innerHTML=stats([['702',t('有效信号日','Signal days')],['21',t('预测期限（天）','Forecast days')],['10',t('随机种子','Seeds')],['5',t('调仓起点','Start dates')]])+group('study',t(['特征消融','年度拆解','重训检验','随机种子'],['Ablation','Yearly','Retraining','Seeds']))+space()+table([t('固定模型','Fixed fit'),'Rank IC',annual,draw,sharpe],models.map((v,i)=>[v,['0.1306','0.1056','0.1231','0.1253'][i],num(d.gate[i][0])+'%',num(d.gate[i][1])+'%',num(d.gate[i][2])]))+caption(t('2024.01.03 至 2026.12.25 · 每五个交易日建仓一批，持有 20 个交易日，取五个起点均值。','3 Jan 2024 to 25 Dec 2026. A tranche every five sessions held for 20 days, averaged across five starts.')+' '+sim)
  const g=k=>k===3?graph(seedIds,[[t('各随机种子年化差 · GateAlpha 减 R0（百分点）','CAGR difference by seed · GateAlpha less R0 (pp)'),seedDeltas]]):k===0?graph(models,[annual,draw].map((n,i)=>[n,d.gate.map(row=>row[i])]),{suffix:'%'}):k===1?graph(['2024','2025','2026'],models.map((name,i)=>[name,d.gate[i].slice(3)]),{suffix:'%'}):graph(t(['固定 GateAlpha','逐年重训'],['Fixed GateAlpha','Annual refit']),[[annual,[45.88,23.09]],[draw,[14.31,31.89]]],{suffix:'%'})
  attach('study',g);g(0);break
 }
 case 3:{
  box.innerHTML=stats([['4.69M',t('原生事件 / 秒','Native events/s')],['708 ns',t('原生 p99 中位数','Median native p99')],['600k',t('合成事件','Synthetic events')],['FIFO',t('同价时间优先','At equal prices')]])+'<div class="actions"><a class="primary inline" href="./orderbook/index.html" target="_blank" rel="noopener">'+sym('Monitor')+t('打开撮合模拟器','Open simulator (中文)')+'</a><a class="inline" download href="orderbook/orderflow-lab-source.zip">'+sym('Code2')+t('项目源码','Source ZIP')+'</a></div>'+section(t('Apple M1 · 三轮原生基准','Apple M1 · three native runs'))+table([t('轮次','Run'),t('百万事件 / 秒','M events/s'),'p50 (ns)','p95 (ns)','p99 (ns)'],[[1,'4.87',125,375,666],[2,'4.55',125,458,833],[3,'4.69',125,417,708]])+caption(t('每轮 20 万事件：70% 限价单、20% 市价单、10% 撤单尝试。','200k events per run: 70% limit, 20% market, 10% cancel attempts.'))
  break
 }
 default: extra(index,box,d,t,annual,draw,sim)
 }
 shareView(box,index,view)
 }catch(e){console.error(e);box.innerHTML='<p>'+t('数据未能载入。','Unable to load study.')+' <button>'+t('重试','Retry')+'</button></p>';load=null;box.querySelector('button').onclick=()=>explore(index,t,sym,view)}
}
function extra(i,box,d,t,annual,draw,sim){
 const col=t('方案','Model')
 if(i===4){
   const names=['Ridge','LightGBM','LambdaRank']
   box.innerHTML=section(t('相同准入条件 · 年度收益','Annual returns with identical eligibility'))+space()+section(t('固定 Ridge 排序后的仓位对照','Sizing comparison with fixed Ridge ranking'))+table([col,t('平均仓位','Exposure'),t('累计净收益','Cumulative'),draw],[[t('原始','Original'),'97.77%','252.84%','15.85%'],[t('固定降仓','Matched static'),'87.06%','211.48%','14.18%'],[t('波动率预算','Volatility budget'),'87.05%','233.84%','13.64%']])+caption(sim)
   graph([2021,2022,2023,2024],names.map((n,j)=>[n,[[36.79,-8.63,21.05,133.23],[17.91,-14.43,9.34,83.38],[-1.99,-14.85,14.15,36.73]][j]]),{suffix:'%'})
 }else if(i===5){
   box.innerHTML='<div class="formula">DS = |x − y| / D<br>Smooth = |x − y| / [D + median(D)]<br>D = |x| + |y|</div>'+section(t('各年度月均 Rank IC','Mean monthly Rank IC by year'))+space()+table([col,'Rank IC','ICIR',t('正 IC 月份','Positive IC'), 'NW t'],[['DS','0.0142','0.64','59.3%','2.19'],['Smooth','0.0266','1.19','61.9%','3.63']])+caption(t('2016 年从 8 月开始。ICIR 年化，Newey-West 六阶标准误。','From August 2016. Annualized ICIR, six-lag Newey-West standard errors.'))
   graph(Array.from({length:10},(_,j)=>2016+j),[['DS',d.ds[0]],['Smooth',d.ds[1]]],{precision:4})
 }else if(i===6||i===7){
   const names=i===6?t(['原始基准','期限曲线','手数优化','两者结合'],['Base','Curve','Sizing','Both']):t(['微盘股','三类等权','双弱减仓'],['Microcaps','Equal','Overlay'])
   const series=i===6?[[4,6.52,5.64,10.42],[15.87,10.96,17.64,13.56]]:[[22.78,20.09,20.02],[46.67,21.30,16.71]]
   box.innerHTML=section(i===6?t('四组期货组合对照','Four futures portfolios'):t('五个调仓起点的中位数','Median over five start dates'))+space()+table([col,annual,draw],names.map((n,j)=>[n,...series.map(v=>v[j].toFixed(2)+'%')]))+caption(sim)
   graph(names,[[annual,series[0]],[draw,series[1]]],{suffix:'%'})
 }else if(i===8){
   box.innerHTML=stats([['87',t('通过的单元测试','Unit tests passed')],['T+1',t('交易时点约束','Execution lag')]])+section(t('数据可用性检查','Data availability checks'))+table(t(['触发条件','研究处理'],['Condition','Action']),t([['修订版本可核实','按实际披露日更新，不回填报告期'],['最新版本存在错误','暂停使用该字段，不回退旧值'],['缺少前一交易日成交量','阻断委托，不推定可无限成交'],['行业记录缺失','保留缺口，不用当前成分回填']],[['Verified revision','Use actual release date'],['Latest version invalid','Block field, no fallback'],['Missing reference volume','Block order'],['Missing industry','No backfill from current constituents']]))
 }else if(i===9){
   box.innerHTML=stats([['240',t('对照月份','Months')],['224',t('方向一致','Agreements')],['16',t('单侧中性','One neutral')],['0',t('方向相反','Opposing')]])+group('styleview',t(['40 日收益差绝对值','年度分歧月数'],['Absolute 40-day spread','Disagreements per year']))+space()+caption(t('收益差单位为百分点，节选 2020 至 2024 年。修正信号按 2005 至 2024 年月度档案复核。','Spread in percentage points, 2020–2024 excerpt. Monthly signal audit spans 2005–2024.'))
   const drawStyle=k=>k?graph(Array.from({length:20},(_,j)=>2005+j),[[t('分歧月数','Disagreements'),d.styleDiff]],{precision:0}):graph(d.style[0],[[t('沪深 300 与中证 1000','CSI 300 vs CSI 1000'),d.style[1]]],{type:'line',zoom:true})
   attach('styleview',drawStyle);drawStyle(0)
 }else if(i===10){
   box.innerHTML=section(t('黄金报价单位换算','Gold quote conversion'))+'<div class="formula">'+t('GC 折算价（元 / 克） = GC × 美元兑离岸人民币汇率 ÷ 31.1035','GC in CNY/g ≈ GC in USD/oz × USD/CNH ÷ 31.1035')+'</div>'+section(t('跨境 ETF 定价路径','ETF pricing paths'))+table(t(['情景','可比价格','主要约束'],['Case','Comparison','Constraint']),t([['溢价','买一价与每份申购成本','申购额度、份额到账'],['折价','每份赎回净值与卖一价','结算周期、汇率风险'],['海外休市','对冲报价与滞后估值','跟踪误差与基差']],[['Premium','Bid vs creation cost','Quota, settlement'],['Discount','Redemption value vs ask','FX and timing'],['Overseas closed','Hedge vs stale NAV','Tracking error']]))
 }else if(i===11){
   box.innerHTML=stats([['2,798.155','Bid'],['2,798.600',t('空头止损','Short stop')],['2,798.605','Ask']])+section(t('同一笔空头交易 · 不同成交假设','Same short, different fill assumptions'))+space()+caption(t('2025.01.30 · 单笔模拟盈亏，美元。','30 Jan 2025 · simulated trade P&L, USD.'))
   graph(t(['固定点差','替换点差','双边重放'],['Fixed','Repriced','Replay']),[['USD',goldReplay]])
 }
}
