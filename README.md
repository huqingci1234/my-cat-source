# 尤湖沿 UZN 猫源

本仓库为独立实现的 **UZN / CatPaw Node.js 订阅包**，依据公开的 CatPaw-UZN 社区协议开发，非 UZN / 猫爪官方项目。

## 订阅包

- ZIP：`https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/dist.zip`
- ZIP MD5：`https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/dist.zip.md5`

ZIP 内含 `index.js`、`index.js.md5`、`index.config.js`、`index.config.js.md5`。

## 首页与交流群

首页公告只展示一个交流群：**QQ群 571111598**。各影视资源站名称保持原本名称，不会给每个站点名称都添加“QQ群”。

## 当前接入源

- FFzy CMS：`https://cj.ffzyapi.com/api.php/provide/vod/from/ffm3u8`
- 已确认接口能返回 CMS JSON、分类和视频列表；实际客户端播放仍需 UZN 中实测。

## 接口

- `GET /config`：UZN 配置。
- Type 3：`/init`、`/home`、`/category`、`/detail`、`/search`、`/play`。
- Type 7：尤湖沿公告首页，展示QQ群信息。
- `/check`：服务存活检查。
- `/spider/youhuyan_cms/3/test`：CMS 数据源连通性测试。

## 本地构建

```bash
cd CatPawOpen/nodejs
npm install
npm run pack
```
