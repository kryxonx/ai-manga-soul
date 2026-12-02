#!/usr/bin/env python3
"""把 dist/ 构建产物部署到 GitHub Pages 的 gh-pages 分支。
Token 从项目外的配置文件读取，不写入仓库。
用法: python3 scripts/deploy.py
"""
import base64
import json
import os
import subprocess
import sys
import urllib.request
import urllib.error

TOKEN_FILE = r"C:\Users\13642\.workbuddy\secrets\ai-manga-github-pat.txt"
REPO = "kryxonx/ai-manga-soul"
BRANCH = "gh-pages"
API = "https://api.github.com"
PROJECT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(PROJECT, "dist")


def read_token():
    if not os.path.exists(TOKEN_FILE):
        sys.exit(f"Token 文件不存在: {TOKEN_FILE}")
    with open(TOKEN_FILE, encoding="utf-8") as f:
        token = f.read().strip()
    if not token.startswith("github_pat_") and not token.startswith("gho_"):
        sys.exit("Token 格式异常")
    return token


def api(method, path, payload=None, token=None):
    url = f"{API}{path}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("User-Agent", "ai-manga-auto-update")
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    if data:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            body = resp.read().decode("utf-8")
            return resp.status, json.loads(body) if body else None
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        return e.code, body[:500]


def main():
    token = read_token()
    if not os.path.isdir(DIST):
        sys.exit("dist/ 不存在，请先 npm run build")

    # 1. 列出 gh-pages 现有文件，收集 sha
    status, tree = api("GET", f"/repos/{REPO}/git/trees/{BRANCH}?recursive=1", token=token)
    if status != 200:
        sys.exit(f"读取 gh-pages 树失败: {status} {tree}")
    old_files = {x["path"]: x["sha"] for x in tree.get("tree", []) if x["type"] == "blob"}

    # 2. 收集本地 dist 文件
    local_files = {}
    for root, _, files in os.walk(DIST):
        for name in files:
            full = os.path.join(root, name)
            rel = os.path.relpath(full, DIST).replace("\\", "/")
            with open(full, "rb") as f:
                local_files[rel] = base64.b64encode(f.read()).decode("ascii")

    # 3. 删除 gh-pages 上不再需要的文件（保留 .nojekyll）
    to_delete = set(old_files) - set(local_files) - {".nojekyll"}
    for path in sorted(to_delete):
        status, _ = api(
            "DELETE", f"/repos/{REPO}/contents/{path}",
            {"message": "chore: remove stale asset", "sha": old_files[path], "branch": BRANCH},
            token,
        )
        print(f"  DEL {path}: {status}")

    # 4. 上传/更新文件（用 curl subprocess 避免 urllib 代理问题）
    ok = 0
    for path, b64 in sorted(local_files.items()):
        payload = {"message": "chore: weekly data update", "content": b64, "branch": BRANCH}
        if path in old_files:
            payload["sha"] = old_files[path]
        proc = subprocess.run(
            ["curl", "-s", "-o", os.devnull, "-w", "%{http_code}", "-X", "PUT",
             f"{API}/repos/{REPO}/contents/{path}",
             "-H", f"Authorization: Bearer {token}",
             "-H", "Accept: application/vnd.github+json",
             "-H", "Content-Type: application/json",
             "--data-binary", "@-", "--max-time", "60"],
            input=json.dumps(payload).encode("utf-8"),
            capture_output=True,
        )
        code = proc.stdout.decode("utf-8", errors="replace").strip()
        if code not in ("200", "201"):
            print(f"  FAIL {path}: {code}")
            sys.exit(f"上传失败: {path}")
        ok += 1
        print(f"  PUT {path}: {code}")

    # 5. 触发 Pages 重建
    api("POST", f"/repos/{REPO}/pages/builds", token=token)
    print(f"部署完成: {ok} 个文件, 删除 {len(to_delete)} 个旧文件")
    print(f"页面: https://kryxonx.github.io/ai-manga-soul/")


if __name__ == "__main__":
    main()
