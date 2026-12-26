# 酒馆美化管理器 (SillyTavern Theme Manager)

专为 SillyTavern（酒馆）打造的轻量自用美化管理插件，把原生纯文字主题下拉框升级为可视化的卡片皮肤库，并支持 GitHub 私有仓库一键备份与恢复。

## 主要功能

- **卡片化预览与自动配色提取**：即使不上传截图，也会自动读取每个美化 JSON 中的背景、气泡、正文、引号、斜体颜色生成迷你预览卡和色板。
- **分类标签、收藏置顶、搜索与备注**：支持自定义标签（内置常用快捷标签）、一键收藏置顶、按名称/标签/备注实时搜索。
- **自定义预览图**：支持填写图片链接，或直接上传本地截图（自动压缩为轻量图，不撑爆酒馆配置）。
- **批量导入 JSON**：一次选中多个美化 `.json` 文件批量写入酒馆，无需逐个点击导入。
- **GitHub 私有库一键备份/恢复**：将全部美化 JSON 与你的分类、收藏、备注、预览图打包同步到自己的 GitHub 私有仓库；同时提供本地备份包导出/导入。

## 上传到 GitHub 并在酒馆安装

### 1. 创建插件仓库（用于酒馆安装）
1. 在 GitHub 新建一个仓库（例如 `st-theme-manager`），**建议设为 Public（公开）**，这样酒馆可以直接拉取安装。
2. 把本压缩包解压后的 4 个文件（`manifest.json`、`index.js`、`style.css`、`README.md`）直接上传到仓库根目录。
3. 打开 SillyTavern → 右上角 **扩展（Extensions）** → **安装扩展（Install Extension）**。
4. 粘贴你的仓库链接（如 `https://github.com/你的用户名/st-theme-manager`），点击安装即可。

### 2. 打开插件
安装完成后，可以通过以下任意入口打开美化管理器：
- 外观设置（UI Theme）中原生「主题」下拉框下方的 **🎨 打开美化管理器** 按钮；
- 聊天框左侧扩展菜单中的 **美化管理器**；
- 扩展面板里的 **🎨 酒馆美化管理器**。

## 配置 GitHub 私有库备份（可选）

> 建议单独新建一个 **Private（私有）** 仓库（例如 `my-st-themes-backup`）专门存放备份文件，避免个人美化或备注公开。

1. 打开 GitHub 右上角头像 → **Settings** → 最下方 **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**。
2. 在 **Repository access** 中选择 **Only select repositories**，勾选你的私有备份仓库。
3. 在 **Permissions → Repository permissions** 中找到 **Contents**，权限设为 **Read and write**，生成并复制 Token。
4. 在美化管理器里点击 **☁️ GitHub 备份/同步**，填入 `用户名/仓库名`、分支（默认 `main`）和刚刚复制的 Token，即可一键备份或在新设备一键恢复。

> **安全说明**：Token 仅保存在当前浏览器的 `localStorage` 中，不会被写入酒馆配置，也不会包含在备份文件里。
