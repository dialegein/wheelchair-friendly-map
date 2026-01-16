# 组件结构说明

## 📁 项目结构

```
wheelchair-friendly-map/
├── components/
│   ├── common/              # 公共可复用组件
│   │   ├── FilterPanel.tsx      # 筛选面板组件
│   │   ├── LocationSelector.tsx # 位置选择器组件
│   │   ├── MegaHeader.tsx       # 大型页面头部组件
│   │   ├── SearchHeader.tsx     # 搜索头部组件
│   │   └── index.ts             # 公共组件导出
│   │
│   ├── pages/               # 页面组件
│   │   ├── HomePage.tsx         # 首页
│   │   ├── MapPage.tsx          # 地图页面
│   │   ├── PlaceDetailPage.tsx  # 地点详情页
│   │   ├── ExplorePage.tsx      # 发现页面
│   │   ├── MePage.tsx           # 个人中心页面
│   │   ├── FilterListPage.tsx   # 筛选结果列表页
│   │   ├── ReportFormPage.tsx   # 上报表单页
│   │   └── index.ts             # 页面组件导出
│   │
│   └── TabBar.tsx           # 底部导航栏
│
├── App.tsx                  # 主应用（已重构，仅负责状态管理和路由）
├── types.ts                 # TypeScript 类型定义
├── constants.ts             # 常量和模拟数据
└── services/
    └── geminiService.ts     # AI搜索服务
```

## 🎨 公共组件说明

### 1. **LocationSelector** - 位置选择器
- 显示当前位置信息
- 可在首页和地图页复用
- Props: `location`, `subLocation`, `onClick`, `className`

### 2. **FilterPanel** - 筛选面板
- 统一的筛选UI组件
- 支持距离和无障碍等级筛选
- 在首页和地图页都可使用
- Props: `filters`, `onFilterChange`, `onApply`, `onReset`, `onClose`

### 3. **SearchHeader** - 搜索头部
- 集成搜索框、位置选择器和筛选按钮
- 灵活配置是否显示各个部分
- Props: `searchQuery`, `onSearchChange`, `onSearchSubmit`, `isSearching`, `showFilter`, `showLocationSelector`

### 4. **MegaHeader** - 大型页面头部
- 带装饰性背景的页面头部
- 支持自定义内容或标题/副标题
- Props: `title`, `subtitle`, `height`, `showBack`, `onBack`, `children`

## 📄 页面组件说明

### HomePage - 首页
- 使用 `SearchHeader` 组件（带位置选择器和筛选器）
- 显示分类网格和推荐地点列表
- 集成 `FilterPanel` 组件

### MapPage - 地图页面
- 完整的地图交互功能（拖拽、缩放）
- 使用 `LocationSelector` 和 `FilterPanel`
- 地图标点、缩放控制、筛选功能

### PlaceDetailPage - 地点详情
- 展示地点完整信息
- 无障碍设施展示
- 导航功能

### ExplorePage - 发现页面
- 活动和新闻展示
- 城市计划卡片

### MePage - 个人中心
- 用户统计信息
- 菜单项列表

### FilterListPage - 筛选结果列表
- 展示筛选后的地点列表
- 卡片式布局

### ReportFormPage - 上报表单
- 新地点上报功能
- 表单输入组件

## ✨ 重构优势

1. **代码复用** - `LocationSelector` 和 `FilterPanel` 在首页和地图页都有使用
2. **关注点分离** - App.tsx 只负责状态管理，UI 逻辑在各个页面组件中
3. **可维护性** - 每个组件职责单一，易于维护和测试
4. **可扩展性** - 新增页面或功能更加容易
5. **类型安全** - 完整的 TypeScript 类型定义

## 🚀 功能特性

### 地图功能
- ✅ 无限拖拽的虚拟地图
- ✅ 手机端双指缩放（Pinch to Zoom）
- ✅ 桌面端滚轮缩放
- ✅ 标点在缩放时保持标准大小
- ✅ 缩放指示器和控制按钮

### 筛选功能
- ✅ 距离范围筛选（全部、1km、3km、5km）
- ✅ 无障碍等级筛选
- ✅ 首页和地图页都支持筛选
- ✅ 统一的筛选面板 UI

### 搜索功能
- ✅ AI 智能搜索（Gemini API）
- ✅ 分类浏览
- ✅ 筛选结果展示

## 📝 使用示例

```tsx
// 使用公共组件
import { LocationSelector, FilterPanel } from './components/common';

// 使用页面组件
import { HomePage, MapPage } from './components/pages';
```
