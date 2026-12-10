# 尤湖沿猫源（my-cat-source）

这是个人维护的 CatVod / CatPaw Node.js 猫源项目。

## 文件约定

- `index.js`：实际运行的 Node.js 主程序（必须是可运行的完整构建产物）。
- `index.js.md5`：`index.js` 的 32 位 MD5 校验值，由 GitHub Actions 自动生成。

## 发布地址

```text
https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/index.js
https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/index.js.md5
```

## 更新方式

将经过构建和测试的完整 `index.js` 上传到仓库根目录。GitHub Actions 会自动计算 MD5，并提交更新后的 `index.js.md5`。

注意：仅有 MD5 文件并不能构成猫源；必须先提供与目标客户端运行时兼容的完整 `index.js`。本仓库不会把不同项目的构建产物简单拼接，以免造成启动失败。
