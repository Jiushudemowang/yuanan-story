#!/usr/bin/env python3
"""
腾讯云 COS 部署脚本
用法:
  1. pip install cos-python-sdk-v5
  2. 修改下方 CONFIG 配置
  3. python deploy.py
"""

import os
import sys
import mimetypes

# ═══════════════════════════════════════════════════════
# 配置区 — 按实际情况修改
# ═══════════════════════════════════════════════════════

CONFIG = {
    # 腾讯云 SecretId（从 https://console.cloud.tencent.com/cam/capi 创建）
    "secret_id": "YOUR_SECRET_ID",
    # 腾讯云 SecretKey
    "secret_key": "YOUR_SECRET_KEY",
    # 存储桶地域，例如：ap-guangzhou, ap-beijing, ap-shanghai
    "region": "ap-guangzhou",
    # 存储桶名称，例如：yuanan-story-1234567890
    "bucket": "YOUR_BUCKET_NAME",
    # 本地 dist 目录路径
    "dist_dir": "./dist",
    # COS 上的目标路径（留空表示根目录）
    "cos_prefix": "",
}

# ═══════════════════════════════════════════════════════


def upload_to_cos(config):
    try:
        from qcloud_cos import CosConfig, CosS3Client
    except ImportError:
        print("❌ 缺少依赖：pip install cos-python-sdk-v5")
        sys.exit(1)

    # 初始化客户端
    cos_config = CosConfig(
        Region=config["region"],
        SecretId=config["secret_id"],
        SecretKey=config["secret_key"],
    )
    client = CosS3Client(cos_config)
    bucket = config["bucket"]
    dist_dir = config["dist_dir"]
    prefix = config["cos_prefix"]

    if not os.path.isdir(dist_dir):
        print(f"❌ 目录不存在：{dist_dir}")
        sys.exit(1)

    # 遍历上传
    uploaded = 0
    for root, _, files in os.walk(dist_dir):
        for filename in files:
            local_path = os.path.join(root, filename)
            rel_path = os.path.relpath(local_path, dist_dir)
            cos_key = (prefix + "/" + rel_path).replace("\\", "/").strip("/")

            # 跳过系统文件
            if filename.startswith(".") or ":Zone.Identifier" in filename:
                continue

            content_type = mimetypes.guess_type(local_path)[0] or "application/octet-stream"

            print(f"📤 上传 {rel_path} ...", end=" ")
            try:
                with open(local_path, "rb") as f:
                    client.put_object(
                        Bucket=bucket,
                        Body=f,
                        Key=cos_key,
                        ContentType=content_type,
                    )
                print("✅")
                uploaded += 1
            except Exception as e:
                print(f"❌ 失败：{e}")

    print(f"\n📦 上传完成：{uploaded} 个文件")
    print(f"\n🌐 访问地址（静态网站）：")
    print(f"   http://{bucket}.cos-website-{config['region']}.tqcloudcdn.com")
    print(f"\n⚠️  首次访问前，请确认已在 COS 控制台开启【静态网站】功能")


if __name__ == "__main__":
    # 检查配置是否已修改
    if CONFIG["secret_id"] == "YOUR_SECRET_ID" or CONFIG["bucket"] == "YOUR_BUCKET_NAME":
        print("⚠️  请先修改脚本顶部的 CONFIG 配置！")
        print("   需要：SecretId, SecretKey, Region, Bucket")
        sys.exit(1)

    upload_to_cos(CONFIG)
