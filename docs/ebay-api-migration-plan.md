# eBay API 全切方案（2026-12-27 用户批准第一期+第二期）

## 背景与 Reddit 反馈
- 现状（2026-12-26）：66 物种 Browse API 周四自动采样入 `data/ebay-snapshots.json`，但展示数据手抄在 `lib/toolsDemo.ts` SAMPLE；Discount 为搜索链接；稀有状态静态；Hottest 镜像 Most Popular。
- r/fossils 需求帖反馈：价格波动基线（不知高价是制备质量还是卖家试探）、修复程度与背面/基质照片、产地与合法出口、运费税费。原则：不判断真伪/合法性，只给基线与检查清单；无数据源的不做（运费税费）。

## 第一期（已执行 2026-12-27，未 push）
1. 构建时读快照：`lib/ebaySnapshot.ts` 读 `data/ebay-snapshots.json` 最新一周生成 SAMPLE，替代手抄；保留 10 个污染低价剔除（LOW_EXCLUDED）；采样 commit 后自动部署零手抄。
2. Price Checker 强化：典型价 + 在售量 + 采样日期 + 周趋势箭头（两周快照后自动显示，此前标注 trend tracking，不编造趋势）。
3. 物种页买前检查清单（SpeciesEbayCta 内，全类目）：背面/基质照片、修复披露、产地地层、尺寸比例与运费；不判断真伪。

## 第二期（已执行 2026-12-27，未 push）
4. 采样池扩展：核对后 Best Picker 全部展示物种原本已在 66 池内；新增稀有 watchlist（Kootenia/Helicoprion/Terataspis）→ 69 物种，为 0→有货检测铺路。过滤加强：cast/mold/fragment/wholesale/bulk lot 等。
5. Discount listing 级：采样存最低固定价 listing（标题/价格/链接/结束时间）；首页 Discount 卡展示具体 listing 标题，按钮直达商品页带 campid 5339291962；每类目仍最多 2 个、ratio ≤0.35。

## 第三期（未批准/待做）
6. 稀有自动检测上站（watchlist 0→有货自动进 Rare & Listed Now，零在售撤推荐）。
7. 恐龙 132 全量采样（其余 116 在售量仍为 json 类目口径）。
8. Hottest 真排序（4 周序列后，约 2027-01-22）。
9. 人工周四快照任务改核查型或停掉（用户待定）。
