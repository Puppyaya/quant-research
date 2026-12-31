// Field notes link to the same aggregate experiments as the study pages.
export function fieldNotes(t){
 return [
  {
   id:'ds', study:'ds', topic:t('因子复现','Factor replication'),
   title:t('为什么 27.9% 的 DS 观测值并列第一？','Why did 27.9% of DS observations tie for first?'),
   summary:t('从一个无法区分强弱的分数出发，检验平滑后的改善究竟来自哪里。','A ranking problem led me to question what the smoothed signal actually measures.'),
   lead:t('把海外的偏离显著性因子移到 A 股后，我看到低偏离组（DS1）的动量延续比较明显，但高偏离组（DS4、DS5）的反转弱于预期。我先回到分组之前，检查因子能不能区分这些股票。','In my A-share replication, momentum persisted in the low-deviation group (DS1), but reversals were weaker than expected in DS4 and DS5. Before changing the trading rules, I checked whether the score could distinguish those stocks.'),
   sections:[
    [t('异号时，分数失去了距离信息','Opposite signs erase the distance'),
     t('我用过去 12 个月的共同分析师覆盖关系定义同行，剔除股票自身。记个股和同行当月超额收益为 x 和 y，令 D = |x| + |y|。原始 DS 是 |x − y| / D。只要两者异号，分子就等于分母。个股上涨 1%、同行下跌 1%，与个股上涨 8%、同行下跌 2%，原始分数都是 1。','I used 12 months of shared analyst coverage to identify peers, excluding the stock itself. Let x and y be monthly excess returns on the stock and its peers, with D = |x| + |y|. The original DS is |x − y| / D. For opposite signs the numerator equals the denominator. A pair of +1% and −1% scores exactly the same as +8% and −2%.')],
    [t('只改分母，保留预测口径','Change only the denominator'),
     t('我在 D 上加了当月截面 D 的中位数，保留样本、负偏离方向和次月预测期。2016 年 8 月至 2025 年 12 月，113 个月共 146,768 个股票月，月均 Rank IC 从 0.0142 升至 0.0266。十个年份里有九年改善，例外是 2019 年。2016 年仅覆盖五个月。','I added the monthly cross-sectional median of D to the denominator. I kept the sample, negative sign and next-month horizon fixed. Across 146,768 stock-months from August 2016 to December 2025, mean monthly Rank IC rose from 0.0142 to 0.0266. Nine annual averages improved; 2019 did not. The first year covers only five months.')],
    [t('排名变好，能否归功于同行网络？','What did the network contribute?'),
     t('配对差异的 Newey-West t 值为 2.93，Holm 校正后 p = 0.010。但加入行业、市值、动量和当月绝对超额收益后，差异的 t 值降到 0.60。平滑让排序更细，也重新引入了收益幅度。现有检验还不能把改善归因于分析师网络。','The paired Newey-West t-statistic was 2.93, with a Holm-adjusted p-value of 0.010. After controlling for industry, size, momentum and absolute excess return, the t-statistic fell to 0.60. Smoothing restored ranking resolution but also reintroduced return magnitude. The test does not establish an independent network effect.')]
   ],
   next:t('下一步，我会在同一行业和市值区间内随机替换同行，保留网络规模，再与真实网络比较。','Next I would randomize peers within industry and size groups while preserving peer counts, then compare against the observed network.'),
   action:t('查看各年 Rank IC','Compare yearly Rank IC')
  },
  {
   id:'gate', study:'gate', view:'seeds', topic:t('模型稳定性','Model stability'),
   title:t('十次训练，为什么只有三次跑赢基准？','Why did only three of ten runs beat the baseline?'),
   summary:t('GateAlpha 的集成结果、单次训练和逐年重训，回答的是三个不同的问题。','Ensembling, single runs and annual refits answer different questions about GateAlpha.'),
   lead:t('GateAlpha 的组合表现优于基准 R0，但全市场 Rank IC 反而从 0.1306 降到 0.1253。如果只看其中一个指标，我会给出完全不同的判断。','The GateAlpha portfolio outperformed R0, while its universe-wide Rank IC fell from 0.1306 to 0.1253. Either metric alone would have told an incomplete story.'),
   sections:[
    [t('先看组合到底买了谁','Start with the stocks actually held'),
     t('R0 使用量价、市场特征和岭回归先验，R1 额外引入 128 维 JEPA 表征。GateAlpha 在训练时学习组合权重。每批只持有前 12 只股票，全市场排序相关性却给所有股票计分。两者检验的范围不同。','R0 uses market features and ridge priors. R1 adds a 128-dimensional JEPA representation. GateAlpha learns a blend during training. Each tranche holds only 12 stocks, whereas the rank correlation scores the whole universe. The two tests cover different parts of the ranking.')],
    [t('把随机性拆开看','Separate the random starts'),
     t('把十个随机种子的预测排名合起来，再选前 12 只，与先做十个组合再取平均并不等价。单独训练时只有三组跑赢 R0，因此我会把结果表述为集成方案的表现，不能说任意一次训练都有优势。','Taking the top 12 after combining ten rankings is not the same as averaging ten portfolios. Only three individual runs beat R0, so I attribute the reported result to the ensemble rather than a typical training run.')],
    [t('权重多久更新一次？','How often should the model be updated?'),
     t('固定模型在 2024 年前训练。换成逐年重训后，最大回撤从 14.31% 扩大到 31.89%。评价期内我也迭代过规则，这段历史无法再充当完全未触碰的样本外测试。','The fixed model trained on pre-2024 observations. With annual refits the maximum drawdown rose from 14.31% to 31.89%. I revisited rules during evaluation, so this period is not an untouched holdout.')]
   ],
   next:t('下一轮先固定模型更新规则，再检查换模前后持仓重合度、市值暴露和头部股票的排序变化。','I would freeze the update schedule and compare holdings overlap, size exposure and top-ranked names around each refit.'),
   action:t('查看十组随机种子','Compare the ten seeds')
  },
  {
   id:'f6', study:'f6', view:'capacity', topic:t('组合执行','Execution'),
   title:t('成交限制收紧，为什么回撤反而更小？','Why did tighter volume limits reduce drawdown?'),
   summary:t('把最大回撤和平均仓位放在一起看，重新解释多因子组合的容量测试。','Reading the F6-R1 capacity test alongside its realized exposure.'),
   lead:t('我在 F6-R1 的回放中收紧了单只股票的成交量上限。原本担心交易受限会拖累组合，结果最大回撤反而变小了。关键是两次回测承担的风险也变了。','I expected a tighter stock-level trading cap to hinder F6-R1. Instead, the maximum drawdown shrank. The two portfolios were taking different amounts of risk.'),
   sections:[
    [t('同一只股票只分配一份成交额度','One liquidity budget per stock'),
     t('组合分三批建仓，每批最多 15 只。53 次清仓后重新建仓中，48 次的三批股票名单完全一样。因此同一股票的委托共享按昨日成交股数估算的额度，不能每批都重新计算一遍。','The portfolio uses three tranches of up to 15 names. In 48 of 53 restarts after a full exit, all three tranches selected identical names. Their orders must therefore share one cap based on the prior session’s traded volume.')],
    [t('回撤少了，仓位也少了','Less drawdown, less capital at work'),
     t('当成交上限从昨日成交量的 1% 降到 0.1%，组合有更多资金留在现金里。回撤下降可以包含现金缓冲的作用，不能全部算成风险管理能力的提升。','Reducing the cap from 1% to 0.1% of prior volume left more capital in cash. A cash buffer can explain part of the smaller drawdown without any improvement in stock selection or risk management.')],
    [t('延迟执行是另一类约束','Delay tests a different constraint'),
     t('在独立的一组对照中，交易推迟一天后平均仓位仍接近基准，最大回撤却接近 31%。资金利用率相近不代表成交路径相同。昨日整日成交量也不能直接代表今天集合竞价的盘口深度。','In a separate one-day lag test, exposure stayed close to baseline but drawdown rose to nearly 31%. Similar average exposure does not imply the same trade path. Prior daily volume is not the available depth at today’s auction.')]
   ],
   next:t('下一步可以按相近仓位重建对照组合，再用竞价时段可见的成交数据估算容量。','A useful next test is an exposure-matched baseline and a capacity estimate based on observable auction volume.'),
   action:t('对照成交量上限','Compare volume caps')
  },
  {
   id:'gold', study:'gold', topic:t('成交复盘','Execution review'),
   title:t('卖一价越过止损线的那一刻','The tick that crossed the stop'),
   summary:t('复核一笔黄金空单，比较事后扣除点差与逐笔重放的差别。','A simulated gold short reveals the difference between repricing a trade and replaying it.'),
   lead:t('一笔模拟空单的止损价是 2,798.600 美元。2025 年 1 月 30 日的同一时刻，买一价低于止损线，卖一价却高出了 0.005 美元。止损到底触发了没有？','A simulated short had a stop at USD 2,798.600. On 30 January 2025, the bid was below that level while the ask was USD 0.005 above it. Did the stop trigger?'),
   sections:[
    [t('平空需要买入','Closing a short means buying'),
     t('这笔模拟按可买入的卖一价判断止损。只看买一价，会让本该退出的空单继续留在账上。即使在最后扣除了完整点差，也补不回错误的持仓路径。','This simulation triggers on the ask, the price available to a buyer. A bid-only check would keep the short open. Subtracting the spread later cannot reconstruct the missing exit.')],
    [t('只替换费用，还是重算交易？','Reprice or replay?'),
     t('我先保留 91 笔模拟交易的进出时间，把每盎司 0.30 美元的固定点差替换成当时报价点差。合计盈亏减少 5,055.20 美元。这一步只测费用差异。再逐笔重放买卖报价，允许止损改变退出时间，才看到了这笔空单的结果反转。','For 91 simulated trades I held entry and exit times fixed and replaced a USD 0.30/oz spread with the observed spread. Total P&L fell by USD 5,055.20. That measured costs only. Replaying both sides and allowing the stop to change exit time reversed the outcome for this particular short.')],
    [t('一笔交易能证明什么？','What one trade can establish'),
     t('这个例子能定位触发条件的问题，但不能估计长期胜率。报价越过止损线也不意味着可以按止损价足额成交。','This example isolates a trigger condition. It cannot establish a long-run win rate or guarantee a full fill at the stop price.')]
   ],
   next:t('我会把触发报价、订单发出时间和成交回报分别记录，逐笔核对延迟与可用深度。','I would log the triggering quote, submission time and execution report separately to audit latency and depth.'),
   action:t('查看这笔模拟交易','View the simulated trade')
  }
 ]
}
