# 跨设备访问指南

## 当前服务器状态

- WSL IP: `10.19.135.225`
- 端口: `5173`
- 监听: `0.0.0.0:5173` (所有接口)

## Windows 浏览器访问

### 方法 1: 直接访问 WSL IP (推荐)

在 Windows 浏览器地址栏输入：

```
http://10.19.135.225:5173
```

### 方法 2: localhost (可能不行)

```
http://localhost:5173
```

WSL2 默认会自动转发 localhost，但有时不工作。

### 方法 3: 配置 Windows 端口转发 (一劳永逸)

如果方法 1 打不开，以**管理员身份**打开 PowerShell，执行：

```powershell
netsh interface portproxy add v4tov4 listenport=5173 listenaddress=0.0.0.0 connectport=5173 connectaddress=10.19.135.225
```

配置完后，以下地址都可以访问：
- `http://localhost:5173`
- `http://127.0.0.1:5173`
- `http://10.19.135.225:5173`

查看已配置的转发：
```powershell
netsh interface portproxy show all
```

删除转发：
```powershell
netsh interface portproxy delete v4tov4 listenport=5173 listenaddress=0.0.0.0
```

## 手机端访问

### 前提条件

手机和电脑必须在**同一个 WiFi 网络**下。

### 步骤

1. 在 Windows 命令提示符里查看电脑 IP：
   ```cmd
   ipconfig
   ```
   找到 WiFi 适配器的 IPv4 地址（如 `192.168.1.100`）

2. 确保 WSL 端口转发已配置（见上面的 PowerShell 命令）

3. 手机浏览器访问：
   ```
   http://192.168.1.100:5173
   ```

### 如果手机打不开

可能是 Windows 防火墙拦截了。以管理员身份打开 PowerShell：

```powershell
# 允许 5173 端口通过防火墙
netsh advfirewall firewall add rule name="Vite Dev Server" dir=in action=allow protocol=tcp localport=5173
```

## 部署到公网（让任何人都能访问）

开发服务器只适合本地测试。要让别人访问，需要构建并部署：

### 1. 构建静态文件

```bash
cd ~/cc_work/动画生成
npm run build
```

构建产物在 `dist/` 目录下。

### 2. 部署选项

| 方式 | 步骤 | 适合场景 |
|------|------|---------|
| **Vercel** | 注册 vercel.com → 连接 GitHub → 导入项目 → 自动部署 | 最简单，免费 |
| **GitHub Pages** | 推送到 GitHub → Settings → Pages → 选择分支 | 免费，静态 |
| **Netlify** | 注册 netlify.com → 拖拽 dist 文件夹 | 最简单，免费 |
| **腾讯云 COS** | 上传 dist 到 COS 存储桶 → 开启静态网站 | 国内访问快 |
| **阿里云 OSS** | 上传 dist 到 OSS → 开启静态网站 | 国内访问快 |

### 3. 推荐：Vercel 部署 (最快)

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录并部署
cd ~/cc_work/动画生成
vercel --prod
```

部署后得到一个 `https://xxx.vercel.app` 的地址，任何人、任何设备都能访问。

## 响应式适配说明

项目已经做了移动端适配：

- `index.html` 已设置 viewport: `width=device-width, initial-scale=1.0`
- 所有场景组件使用 Tailwind 响应式前缀：`w-40 md:w-52`（手机用小尺寸，桌面用大尺寸）
- 角色 SVG 使用 viewBox，自动缩放
- 对话 UI 固定底部，适配各种屏幕高度

测试方法：在浏览器里按 F12，切换到手机模式，选择 iPhone 或 Android 设备尺寸。
