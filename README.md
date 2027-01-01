# chaoswon-studio

[chaoswon.club](https://chaoswon.club/) 的个人主页与作品目录，使用 React、TypeScript 和 Vite 构建。个人简介、作品和联系方式在 [src/site/profile.ts](src/site/profile.ts) 中维护。

作品目录中的「塑迹」链接到 `/suji`，页面提供正式微信小程序扫码入口，并可用示例数据查看训练计划、组次记录和体态变化。

## 本地开发

```bash
npm ci
npm run dev
```

- 开发服务固定运行在 `http://127.0.0.1:5175`。
- `VITE_FANCYDAYS_URL`：FancyDays 入口地址。本地开发默认 `http://127.0.0.1:5174/fancydays`，生产构建默认 `/fancydays`。
- `VITE_STOCK_ANALYSIS_URL`：仙女座量化终端（stock-analysis 独立站）入口地址，默认 `https://stock.chaoswon.club`。
- `VITE_BEST_WISHES_URL`：Starlit Gift（best-wishes 数字圣诞礼物单页）入口地址，默认 `https://best-wishes.chaoswon.club`。
- `VITE_CCFINGERPRINT_URL`：CCFingerprint（AI 模型指纹检测工作台）入口地址，默认 `https://llm.chaoswon.club`。
- `VITE_API_TARGET`：开发服务器 `/api`、`/fonts` 的代理目标，默认 `http://127.0.0.1:3010`。
- 页脚历法信息来自 `/api/almanac`，接口不可用时显示上海时区的公历日期。像素字标与标题使用 `/portal-static/jersey-10-latin.woff2`（Jersey 10），缺失时回退到系统字体。

只开发个人站时，可使用线上公开历法和作品链接。

```bash
VITE_API_TARGET=https://chaoswon.club VITE_FANCYDAYS_URL=https://chaoswon.club/fancydays npm run dev
```

## 构建与测试

```bash
npm run typecheck   # 类型检查
npm run build       # 类型检查并构建到 dist/
npm test            # Vitest 单元测试
npm run preview     # 本地预览构建产物，http://127.0.0.1:4175
```

构建产物的 JS 等静态资源输出到 `/portal-assets/`，`public/portal-static/` 下的文件原样复制到 `/portal-static/`。

## 部署

```bash
DRY_RUN=1 npm run deploy    # 仅演练，不连接主机，无需本地私有配置
npm run deploy              # 构建、备份、同步、验证
```

- 部署通过两台主机的私有 OpenSSH 别名 `studio-origin` 和 `studio-edge` 完成，SSH 配置位于本地 `.deploy/ssh_config`。
- 环境变量：
  - `PORTAL_ORIGIN_HOSTNAME`：源站主机名。
  - `PORTAL_REMOTE_DIR`：远端目录，必须是以 `/portal-dist` 结尾的绝对路径。
- 上述变量可由本地 `.deploy/env` 文件提供，也可直接通过环境变量传入。
- Git 忽略本地配置目录 `.deploy/` 和 `.env.*` 文件。

脚本使用严格的 SSH 主机密钥校验，检查源站主机名后依次发布到源站和边缘节点。每个节点在同步前备份当前目录，日志会打印备份路径。可分别用 `BACKUP_DIR` 和 `CLOUD_BACKUP_DIR` 指定备份目录。回滚时从两台主机各自的备份恢复同一批次的 `portal-dist`，确认边缘节点文件可读，再运行 `npm run verify`。

## 验证

```bash
npm run verify                          # 默认检查 https://chaoswon.club
BASE_URL=http://127.0.0.1:4175 npm run verify
DRY_RUN=1 npm run verify                # 离线模式：只打印检查项，不发送 HTTP 请求
```

`scripts/verify.sh` 检查三个静态资源入口。

1. 门户根 HTML：HTTP 200 且内容类型为 `text/html`。
2. 根 HTML 中引用的 `/portal-assets/*.js`：逐个检查 HTTP 200 且内容类型为 JavaScript；未发现任何引用视为失败。
3. `/portal-static/favicon.png`：HTTP 200 且内容类型为 `image/png`。
