# 部署指南 — 腾讯云 COS

## 目标

让国内手机/电脑都能秒开这个故事页面，微信里直接点开就能看。

## 方案：腾讯云 COS 静态网站

| 项目 | 费用 |
|---|---|
| 存储 10MB | ~¥0.0001/月 |
| 流量 1GB | ~¥0.12-0.24 |
| 发给 100 人看完 | 几毛钱 |

---

## 方式一：网页拖拽上传（推荐，最简单）

### Step 1：登录腾讯云

打开 https://console.cloud.tencent.com/cos

用**微信扫码**登录（不需要提前注册，扫码自动创建账号）。

### Step 2：创建存储桶

1. 点击【创建存储桶】
2. 填写：
   - **名称**：`yuanan-story`（自定义，全局唯一）
   - **地域**：选离你最近的（如**广州**、北京、上海）
   - **访问权限**：**公有读私有写**
3. 点击【创建】

### Step 3：开启静态网站

1. 进入刚创建的存储桶
2. 左侧菜单 →【基础配置】→【静态网站】
3. 打开开关：
   - **索引文档**：`index.html`
   - **错误文档**：`index.html`（单页应用用）
4. 保存

### Step 4：上传文件

1. 左侧菜单 →【文件列表】
2. 点击【上传文件】→【选择文件夹】
3. 选择项目里的 `dist/` 文件夹（包含 index.html + 长岛的海.mp3）
4. 等待上传完成

### Step 5：获取链接

1. 回到【静态网站】页面
2. 复制【访问节点】里的 URL
3. 格式类似：
   ```
   http://yuanan-story.cos-website-ap-guangzhou.myqcloud.com
   ```
4. 把这个链接发给她，微信里点开直接看

---

## 方式二：Python 脚本一键上传

### 前提

```bash
pip install cos-python-sdk-v5
```

### 获取密钥

1. 访问 https://console.cloud.tencent.com/cam/capi
2. 点击【新建密钥】
3. 复制 SecretId 和 SecretKey

### 修改配置

打开 `deploy.py`，修改顶部的 CONFIG：

```python
CONFIG = {
    "secret_id": "AKIDxxxxxxxxxxxxxxxx",   # 你的 SecretId
    "secret_key": "xxxxxxxxxxxxxxxx",      # 你的 SecretKey
    "region": "ap-guangzhou",              # 存储桶地域
    "bucket": "yuanan-story",              # 存储桶名称
    "dist_dir": "./dist",
}
```

### 执行上传

```bash
cd ~/cc_work/动画生成
python deploy.py
```

上传完成后，脚本会打印访问链接。

---

## 验证

1. 用**手机浏览器**打开链接，确认能正常显示
2. 点击【开始阅读】进入故事，确认音频能播放
3. 刷新页面，确认回到首页（不自动恢复进度）
4. 测试【上一步】按钮能正常回退

---

## 注意事项

- **音频文件**（8MB）会占用流量，如果访问量很大才需要考虑 CDN
- **HTTPS**：腾讯云 COS 默认支持 HTTPS，链接可以直接用 `https://`
- **自定义域名**（可选）：如果想用好看的域名（如 `yuanan.cc`），可以在 COS 控制台绑定自定义域名
