# 尤湖沿 UZN 猫源

本仓库正在迁移为 **UZN / CatPaw Node.js 服务端订阅包**。实现依据公开的 CatPaw-UZN 社区协议文档，属于独立实现，非 UZN / 猫爪官方项目。

## UZN 订阅包

构建工作流成功后，会在仓库根目录生成：

- ZIP 包：`https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/dist.zip`
- ZIP MD5：`https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/dist.zip.md5`

ZIP 内含 `index.js`、`index.js.md5`、`index.config.js`、`index.config.js.md5`，供支持该 CatPaw Node.js ZIP 格式的 UZN 客户端导入。

## 当前接入源

- FFzy CMS：`https://cj.ffzyapi.com/api.php/provide/vod/from/ffm3u8`
  - 已在 2026-12-10 检查到标准 CMS JSON 响应、分类列表及视频列表。
  - 实际播放链接与 UZN 客户端播放仍需客户端验证。

## 接口能力

- `GET /config`：生成 UZN 视频站点配置。
- Type 3：`/init`、`/home`、`/category`、`/detail`、`/search`、`/play`。
- `/check`：服务存活检查。
- `/spider/youhuyan_cms/3/test`：数据源连通性测试。

## 免责声明与边界

本项目仅独立实现公开协议适配，不复制其他仓库的混淆构建文件。参考站点是否允许访问、转载或播放其内容，应由使用者自行确认。仓库中只启用已检查到有效 JSON 响应的 CMS API；其余参考猫源需要逐一确认真实 API 地址和许可后再接入。

## 本地构建

```bash
cd CatPawOpen/nodejs
npm install
npm run pack
```
