# AGENTS.md — E:\ai-ad 项目规则与长期记忆

## PDF 图片提取与回贴流程

- 原始 PDF 目录：`D:\fossil\visual database\`
- 提取 CLI：`E:\ai-ad\tools\pdf-image-extract\pdf-image-extract.cmd`
- 回贴 CLI：`E:\ai-ad\tools\pdf-image-extract\pdf-image-restore.cmd`
- 输出根目录：`E:\ai-ad\visual database\`

### 提取图片

```powershell
& "E:\ai-ad\tools\pdf-image-extract\pdf-image-extract.cmd" `
  "D:\fossil\visual database\NIMRF Brachiopod Visual Database Vol. 7.pdf" `
  "E:\ai-ad\visual database\brachiopod_v7" `
  --report "E:\ai-ad\visual database\brachiopod_v7\extract_report.json"
```

- 输出目录约定：`brachiopod_vN`、`ammonite_vN` 等，与卷号对应
- 图片命名沿用 v2 规则：`page_<PDF页码4位>_<该页图片序号2位>.jpg`，同页多图按 `_01`、`_02` 递增
- `manifest.csv` 记录 `filename / pdf_page / image_index / xref / width / height / ext / size_bytes / bbox_x0..y1 / page_text`，用于回写 PDF
- 该 CLI 对这几卷 NIMRF PDF 较慢（约 10 秒/页，整卷 1 小时以上），需后台运行并轮询 `_extract.log`，不要误判为卡死；不要用 `--quiet` 时要保留日志
- 输出目录必须先创建，否则后台重定向日志会失败

### 回贴到原 PDF

```powershell
& "E:\ai-ad\tools\pdf-image-extract\pdf-image-restore.cmd" `
  "D:\fossil\visual database\NIMRF Brachiopod Visual Database Vol. 7.pdf" `
  "E:\ai-ad\visual database\brachiopod_v7\output\<处理批次时间戳>" `
  --report "E:\ai-ad\visual database\brachiopod_v7\output\<批次>\restore_report.json" `
  --overwrite
```

- 仅替换处理目录中匹配 `page_XXXX_YY` 的图片，未处理的 PDF 内容原样保留
- 默认输出到原 PDF 同目录：`NIMRF Brachiopod Visual Database Vol. 7_processed.pdf`
- 默认自动查找 `处理目录/../manifest.csv` 或 `处理目录/../../manifest.csv`
- 默认把无 alpha 的处理图重编码为 JPEG（quality 95）；需要无损时加 `--lossless`

## PDF 到 Deep Time Studio 网页入库流程

- 目标网站项目：`C:\Users\ThinkPad\.openclaw\web-social\deeptimestudio`
- 在线站点：`https://www.deep-time-studio.com`，菊石归档：`/archive/ammonites`，腕足归档：`/archive/brachiopods`
- 操作前先 `git pull` 同步最新代码

### 腕足动物（brachiopods）新卷入库

1. 使用处理后的 PDF：`D:\fossil\visual database\NIMRF Brachiopod Visual Database Vol. N_processed.pdf`
2. 在项目根目录运行现有脚本：

```powershell
python scripts/extract_brachiopods_nimrf.py `
  --pdf "D:/fossil/visual database/NIMRF Brachiopod Visual Database Vol. N_processed.pdf" `
  --volume-label "Vol. N" --id-prefix brcN
```

- 脚本解析目录页（第 3–9 页）与各物种信息页/图版页
- 图片去白边并缩放，输出 `public/brachiopods/<slug>/01.webp`
- 追加 `data/brachiopods/species.json`，ID 前缀按卷使用：Vol.1/2 为 `brc`，Vol.3 起 `brc3001` 等；Vol.7 用 `brc7`（`brc7001`–`brc7200`）
- 更新 `data/brachiopods/covers.json` 与 `drillable.json`（新增物种默认解锁、可下钻）
- 卡片由 `/archive/brachiopods` 读取 `species.json` 生成；详情页由 `/brachiopods/[slug]` 按 `drillable.json` 静态生成，展示 `images[]` 与全部详情字段

### 入库后必做

- 更新 `data/updates.json`：追加 `kind: "brachiopods_added"`、`count`、200 个 `slugs` 的 What's New 条目
- 同步站内物种总数文本（各卷新增后都要改这些位置）：
  - `app/components/ArchiveBanner.tsx`
  - `app/components/FossilIdHub.tsx`
  - `app/components/SiteShell.tsx`
  - `app/identify/page.tsx`
  - `app/layout.tsx`
  - `app/page.tsx`
- 2026-12-29 时点数据：ammonites 1,130 + trilobites 983 + brachiopods 1,199 + dinosaurs 132 + shark teeth 80 = 3,524；Vol.7 入库后 brachiopods 变 1,399、全站变 3,724（以实际 `data/*/species.json` 为准再核算）
- 运行 `npm run build` 验证详情页和 sitemap 生成，然后再 commit / 部署

### 菊石（ammonites）新卷入库

- 共享解析脚本：`scripts/extract_ammonites_nimrf.py`
- 多卷追加脚本：`scripts/ingest_nimrf_volume.py`
- 用法示例：

```powershell
python scripts/ingest_nimrf_volume.py `
  --pdf "D:/fossil/visual database/NIMRF Ammonite Visual Database Vol. N_processed.pdf" `
  --volume-label "Vol. N" --id-prefix nimN
```

- 同样需要更新 `data/updates.json`、站内总数文本，并 `npm run build`

## 已知问题与注意点

- 页面物种数、总数等文案既存在硬编码文本，也有从数据动态计算的，改总数前先全局搜索旧数字，避免只改一处
- `species.json` 较大，避免用 PowerShell `ConvertFrom-Json` 反复解析（很慢），优先用 Python 统计/校验
- `data/brachiopods/species.json` 中 slugs 是唯一键，追加前先检查与现有物种是否重名
- 网页项目是 git 仓库，提交前检查 `git status` / `git diff`，不要提交无关文件或密钥
- 后台启动 CLI 时用 `Start-Process cmd.exe /c "... > log 2>&1"`，并确保日志目录已存在

## 图片 caption / source / licence 统一标准（deeptimestudio）

- 全站所有图片的 `Source` 和 `Licence` 标签统一为 `deep-time-studio.com`，不出现 `NIMRF`、`unknown`、`not verified`、`to be confirmed`、`watermark` 等字样。
- 详情页 caption 统一格式：
  - 有描述：`<描述> — Source: deep-time-studio.com. Licence: deep-time-studio.com.`
  - 无描述：`Source: deep-time-studio.com. Licence: deep-time-studio.com.`
- 渲染层统一入口：`lib/imageCredit.ts`
  - `IMAGE_SOURCE = "deep-time-studio.com"`、`IMAGE_LICENSE = "deep-time-studio.com"`
  - `scrubCaption(caption)` 会截断并清理旧 caption 中的 Source/Licence/Photo/watermark/NIMRF/unknown 等尾段，再补统一标签
  - `lib/imageSchema.ts` 的 `imageObject()` 固定输出 Deep Time Studio 的 `creator / creditText / copyrightNotice / license / acquireLicensePage`，不再使用未知版权方
- 详情页使用 `scrubCaption()`：`app/brachiopods/[slug]/page.tsx`、`app/ammonites/[slug]/page.tsx`、`app/species/[slug]/page.tsx`
- 恐龙 / 鲨鱼牙详情页使用 `IMAGE_SOURCE`、`IMAGE_LICENSE` 常量，figcaption 的 Source 链接指向站内 `/image-licensing`
- 数据层目标状态：
  - `data/brachiopods/species.json`、`data/ammonites/species.json`、`data/trilobites/species.json` 的每条 `images[].caption` 以 `Source: deep-time-studio.com. Licence: deep-time-studio.com.` 结尾
  - `data/dinosaurs/species.json`、`data/shark-teeth/species.json` 的每条 `images[].source` 与 `images[].license` 均为 `deep-time-studio.com`
  - 三份物种数据顶层 `source` / `source_pdf` 均为 `deep-time-studio.com`
  - `classification` 不带 `(order and family not verified from NIMRF record)` 免责声明
- 归档页页脚：版权归属写 `deep-time-studio.com`，不写 NIMRF；`/image-licensing` 页面说明统一 Source/Licence 标签
- 新卷入库后必须再次清洗 caption、顶层 source、classification，并检查是否残留旧字样；`remarks` 与 `data/updates.json` 历史文案目前仍可能含 NIMRF，需另行清理
