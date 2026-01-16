import { Place, AccessibilityLevel, Event } from './types';

export const MOCK_PLACES: Place[] = [
  {
    id: '1',
    name: '中央艺术博物馆',
    category: '文化',
    address: '市中心艺术大道 101 号',
    coordinates: { x: 45, y: 30 },
    image: 'https://picsum.photos/400/300?random=1',
    accessibilityLevel: AccessibilityLevel.EXCELLENT,
    facilities: ['直梯', '无障碍卫生间', '宽敞通道'],
    description: '完全无障碍的博物馆，设有专用停车位和宽敞的观展区域。',
    rating: 4.8
  },
  {
    id: '2',
    name: '滨河公园',
    category: '户外',
    address: '滨河路 200 号',
    coordinates: { x: 20, y: 55 },
    image: 'https://picsum.photos/400/300?random=2',
    accessibilityLevel: AccessibilityLevel.GOOD,
    facilities: ['铺装步道', '坡道入口'],
    description: '美丽的公园，铺设了适合电动轮椅通行的平坦步道。',
    rating: 4.5
  },
  {
    id: '3',
    name: '蓝瓶子咖啡',
    category: '餐饮',
    address: '咖啡巷 55 号',
    coordinates: { x: 70, y: 40 },
    image: 'https://picsum.photos/400/300?random=3',
    accessibilityLevel: AccessibilityLevel.MODERATE,
    facilities: ['移动坡道'],
    description: '舒适的咖啡馆。入口有一个小台阶，但工作人员可提供移动坡道。',
    rating: 4.0
  },
  {
    id: '4',
    name: '市立图书馆',
    category: '公共设施',
    address: '知识路 88 号',
    coordinates: { x: 50, y: 50 },
    image: 'https://picsum.photos/400/300?random=4',
    accessibilityLevel: AccessibilityLevel.EXCELLENT,
    facilities: ['自动门', '直梯', '无障碍卫生间'],
    description: '现代化的图书馆，为各类人群提供完善的无障碍设施。',
    rating: 4.9
  },
  {
    id: '5',
    name: '天际购物中心',
    category: '购物',
    address: '零售大道 500 号',
    coordinates: { x: 60, y: 70 },
    image: 'https://picsum.photos/400/300?random=5',
    accessibilityLevel: AccessibilityLevel.EXCELLENT,
    facilities: ['直梯', '停车位', '卫生间'],
    description: '大型购物中心，完全符合无障碍标准。',
    rating: 4.6
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: '城市无障碍设施普查',
    date: '2023年10月25日',
    type: 'Recruiting',
    image: 'https://picsum.photos/400/200?random=10',
    location: '市中心区域'
  },
  {
    id: 'e2',
    title: '无障碍出行工作坊',
    date: '2023年9月10日',
    type: 'Past',
    image: 'https://picsum.photos/400/200?random=11',
    location: '社区中心'
  }
];

export const CATEGORIES = [
  { id: 'culture', name: '文化' },
  { id: 'outdoors', name: '户外' },
  { id: 'food', name: '餐饮' },
  { id: 'shopping', name: '购物' },
  { id: 'hotel', name: '酒店' },
  { id: 'transport', name: '交通' },
];