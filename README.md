# AURA 3D 官网

这个项目已配置为可通过 `GitHub Pages`（`main/docs`）发布。

## 本地开发

1. 安装依赖：`npm install`
2. 启动开发：`npm run dev`

## 发布到 GitHub（可公开访问）

1. 把代码推送到 GitHub 仓库的 `main` 分支（包含 `docs/` 目录）。
2. 打开仓库 `Settings -> Pages`。
3. 在 `Build and deployment` 中选择：
   - `Source: Deploy from a branch`
   - `Branch: main`
   - `Folder: /docs`
4. 保存后等待 1-5 分钟。
5. 访问公网地址：`https://<你的用户名>.github.io/<仓库名>/`

说明：
- 如果仓库名是 `<你的用户名>.github.io`，则访问地址是根域名 `https://<你的用户名>.github.io/`。
- 如果你后续要改回 `GitHub Actions` 自动构建，请使用具备 `workflow` 权限的令牌推送 workflow 文件。
