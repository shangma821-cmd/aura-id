# AURA 3D 官网

这个项目已配置为可通过 `GitHub Pages` 自动发布。

## 本地开发

1. 安装依赖：`npm install`
2. 启动开发：`npm run dev`

## 发布到 GitHub（可公开访问）

1. 把代码推送到 GitHub 仓库的 `main` 分支。
2. 打开仓库 `Settings -> Pages`。
3. 在 `Build and deployment` 中选择 `Source: GitHub Actions`。
4. 等待仓库中的 `Deploy GitHub Pages` 工作流执行完成。
5. 访问生成的公网地址：`https://<你的用户名>.github.io/<仓库名>/`

说明：
- 如果仓库名是 `<你的用户名>.github.io`，则访问地址是根域名 `https://<你的用户名>.github.io/`。
- 项目已自动适配 GitHub Pages 子路径，无需手动改 `base`。
