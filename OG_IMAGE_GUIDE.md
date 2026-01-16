# Open Graph (OG) 图片说明

## 📋 OG 标签已添加

已成功为项目添加完整的 Open Graph 和 Twitter Card 元标签，包括：

### ✅ 已添加的标签

#### 基础 Meta 标签
- **标题**: 无障碍友好地图 - 探索无障碍世界
- **描述**: 发现和分享无障碍友好的地点，让每个人都能自由探索城市
- **关键词**: 无障碍,轮椅友好,无障碍地图,无障碍设施,城市导航
- **语言**: zh-CN (简体中文)

#### Open Graph 标签
- `og:type` - website
- `og:url` - https://wheelchair-friendly-map.app/
- `og:title` - 页面标题
- `og:description` - 页面描述
- `og:image` - 分享预览图 (1200x630px)
- `og:locale` - zh_CN
- `og:site_name` - 无障碍友好地图

#### Twitter Card 标签
- `twitter:card` - summary_large_image
- `twitter:title` - 页面标题
- `twitter:description` - 页面描述
- `twitter:image` - 分享预览图

#### 移动端优化
- `theme-color` - #1F2937 (深色主题)
- Apple Web App 支持
- PWA 支持标签

## 🖼️ 需要创建 OG 图片

### 图片规格要求

#### Facebook / Open Graph
- **尺寸**: 1200 x 630 像素
- **格式**: PNG 或 JPG
- **大小**: < 8MB
- **比例**: 1.91:1

#### Twitter
- **尺寸**: 1200 x 675 像素
- **格式**: PNG, JPG, WEBP
- **大小**: < 5MB

### 推荐设计内容

建议 OG 图片包含以下元素：

1. **背景色**: 使用应用主色 #1F2937 (深灰色)
2. **Logo/图标**: 轮椅友好图标或地图图标
3. **标题文字**: "无障碍友好地图"
4. **副标题**: "探索无障碍世界"
5. **装饰元素**:
   - 橙色 (#F59E0B) 和绿色 (#10B981) 的装饰圆圈
   - 地图图标
   - 无障碍设施图标

### 文件位置

创建图片后，放置在以下位置：

```
/public/og-image.png
```

### 在线设计工具推荐

可以使用以下工具创建 OG 图片：

1. **Canva** - https://www.canva.com/
   - 搜索 "Open Graph" 模板
   - 尺寸: 1200 x 630 px

2. **Figma** - https://www.figma.com/
   - 创建新画布: 1200 x 630 px
   - 设计后导出 PNG

3. **OG Image Generator** - https://og-image.vercel.app/
   - 快速生成基础 OG 图片

### 设计示例布局

```
┌─────────────────────────────────────────────┐
│  深灰色背景 (#1F2937)                        │
│                                              │
│  🔶 [装饰圆圈]          🟢 [装饰圆圈]        │
│                                              │
│         🗺️ [地图图标]                        │
│                                              │
│      无障碍友好地图                          │
│      探索无障碍世界                          │
│                                              │
│  ♿ 直梯  🚪 宽门  🚻 无障碍卫生间            │
│                                              │
└─────────────────────────────────────────────┘
```

## 🧪 测试 OG 标签

创建图片后，可以使用以下工具测试：

1. **Facebook Sharing Debugger**
   - https://developers.facebook.com/tools/debug/

2. **Twitter Card Validator**
   - https://cards-dev.twitter.com/validator

3. **LinkedIn Post Inspector**
   - https://www.linkedin.com/post-inspector/

## 📝 临时方案

如果暂时没有自定义图片，可以：

1. 使用占位图服务（不推荐用于生产环境）:
   ```html
   <meta property="og:image" content="https://via.placeholder.com/1200x630/1F2937/F59E0B?text=无障碍友好地图" />
   ```

2. 或者暂时移除 og:image 标签，社交平台会使用默认行为

## ✅ 验证清单

- [x] 添加 Open Graph 标签
- [x] 添加 Twitter Card 标签
- [x] 添加基础 meta 标签
- [x] 添加移动端优化标签
- [x] 构建成功验证
- [ ] 创建 OG 图片 (og-image.png)
- [ ] 测试 Facebook 分享预览
- [ ] 测试 Twitter 分享预览

---

**注意**: 记得将 `og:url` 中的 URL 替换为实际的域名地址！
