# ADBlock 参数构建与迁移指南

使用 Node.js 24 和 `npm ci` 安装锁定的 [`@nsnanocat/arguments-builder` 2.0.1](https://github.com/NSNanoCat/engineering-solutions/tree/2157957/packages/arguments-builder)。生成 Egern 时需提供 Puppeteer 可用的 Chrome。

在 `arguments-builder.full.config.ts` 维护共享字段。每个产品在渠道配置中使用一份有序的 `args`。同一键的文案、候选值或控件有差异时，在数组中分别声明，用 `exclude` 互斥，确保每个输出只保留一项。

BoxJs 继续使用 `@Biliverse.ADBlock.Settings`。完整字段写入 `template/boxjs.settings.json`，无需单独生成偏好面板。

| 命令 | 用途 |
| --- | --- |
| `npm run build:args` | 使用 `arguments-builder.release.config.ts` 构建正式版参数产物 |
| `npm run build:dev-args` | 使用 `arguments-builder.dev.config.ts` 构建开发版参数产物 |
| `npm run dts` | 根据完整字段更新业务类型 |
| `npm run build:full-args` | 只生成完整 BoxJs |
| `npm run build:args:rewrite` | 使用独立的 `rewrite` 配置生成订阅 |

## 构建变更记录

### [Unreleased]

#### Changed

- 将参数构建器从 `@iringo/arguments-builder` 1.8.5 迁移至 `@nsnanocat/arguments-builder` 2.0.1 并锁定版本。各命令通过 `-c` 显式指定配置。BoxJs 输出改用 `output.boxjs`。

[Unreleased]: https://github.com/Biliverse/ADBlock/compare/25f224a04cc12ec44696bb05d64fc8e40171e2ea...dev
