# 尤湖沿猫源（my-cat-source）

面向 CatVodOpen / 猫爪 NodeJS 运行时的独立多站点猫源适配器。

## 发布地址

- 主程序：https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/index.js
- MD5：https://raw.githubusercontent.com/huqingci1234/my-cat-source/main/index.js.md5

## 当前版本能力

- CatVodOpen Spider 入口：`__jsEvalReturn()`
- 首页分类、首页推荐、分类列表、详情、搜索、播放解析入口。
- 多站点聚合：按站点并发请求标准 MacCMS / 苹果 CMS VOD JSON API。
- 每个站点可单独设置名称、API 地址、请求头和分类。
- 修改根目录 `index.js` 后，GitHub Actions 自动计算并提交 `index.js.md5`。

## 站点配置

在 CatVodOpen 的 Spider 扩展参数（`ext`）中传入 JSON：

```json
{
  "sites": [
    {
      "id": "site1",
      "name": "站点一",
      "api": "https://example.com/api.php/provide/vod/",
      "enabled": true,
      "headers": {
        "User-Agent": "Mozilla/5.0"
      }
    },
    {
      "id": "site2",
      "name": "站点二",
      "api": "https://another.example/api.php/provide/vod/"
    }
  ]
}
```

上面的域名只是配置格式示例，不是已验证可用的资源站。请替换成你有权使用、且提供标准 VOD JSON API 的站点地址。也可以为站点添加 `categories` 数组，格式为 `[{"id":"1","name":"电影"}]`。

## 说明

你提供的 8 个参考地址是其他项目的 MD5 校验文件，不包含其 JavaScript 主程序内容；其中部分来源也没有明确的再分发许可。因此本仓库采用独立实现的兼容适配器，不复制或拼接第三方混淆构建文件。当前程序需要配置实际可访问的 CMS API 站点后，才会返回影视数据。

## 更新与校验

提交新的 `index.js` 后，工作流会生成同目录的 `index.js.md5`。MD5 只用于文件一致性校验，不代表资源站可用性或内容授权。
