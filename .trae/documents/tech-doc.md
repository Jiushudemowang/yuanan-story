## 1. Architecture Design
```mermaid
flowchart LR
    A[Frontend] --> B[React Components]
    B --> C[Scene Components]
    B --> D[UI Components]
    B --> E[Animation Hooks]
    C --> F[HomePage]
    C --> G[StoryPage]
    C --> H[Scene1-5]
    D --> I[StartButton]
    D --> J[Navigation]
    D --> K[TextOverlay]
    E --> L[useSceneTransition]
    E --> M[useAnimation]
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + Vite
- **Styling**: TailwindCSS@3 + Custom CSS for pixel art effects
- **Animation**: CSS Animations + Framer Motion (for complex animations)
- **Icons**: Custom pixel art icons
- **Fonts**: Google Fonts (Pixelify Sans for pixel style)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with title and start button |
| /story | Main animation page with all scenes |

## 4. Component Structure
```
src/
├── components/
│   ├── Home/
│   │   ├── TitleSection.tsx
│   │   ├── IntroSection.tsx
│   │   └── StartButton.tsx
│   ├── Story/
│   │   ├── Scene1.tsx     # 初次相遇
│   │   ├── Scene2.tsx     # 数学课堂
│   │   ├── Scene3.tsx     # 深夜安慰
│   │   ├── Scene4.tsx     # 蝴蝶蜕变
│   │   ├── Scene5.tsx     # 结尾祝福
│   │   ├── TextOverlay.tsx
│   │   └── Navigation.tsx
│   └── Common/
│       ├── PixelText.tsx
│       ├── PixelButton.tsx
│       └── FloatingPetals.tsx
├── hooks/
│   ├── useSceneTransition.ts
│   └── useScrollAnimation.ts
├── data/
│   └── storyData.ts       # 故事文本数据
├── pages/
│   ├── HomePage.tsx
│   └── StoryPage.tsx
└── App.tsx
```

## 5. Data Model

### 5.1 Story Data Structure
```typescript
interface Scene {
  id: number;
  title: string;
  content: string[];
  background: string;      // CSS class name for background
  characters: string[];    // character names to display
}

interface StoryData {
  title: string;
  author: string;
  scenes: Scene[];
}
```

### 5.2 Story Content
故事文本已从docx文件提取，包含5个主要场景的完整内容。

## 6. Animation Effects

### 6.1 Scene Transitions
- **淡入淡出**: CSS opacity + transition
- **场景滑动**: transform: translateX/Y + transition
- **缩放效果**: transform: scale + transition

### 6.2 Element Animations
- **呼吸动画**: CSS keyframes for subtle scale changes
- **蝴蝶飞舞**: SVG animation + CSS transforms
- **花瓣飘落**: CSS animation with random delays
- **文字渐入**: opacity + translateY transition

### 6.3 Interactive Elements
- **点击前进**: onClick handler with transition trigger
- **键盘导航**: Arrow keys for scene navigation
- **Touch support**: Touch events for mobile

## 7. Styling Guidelines

### 7.1 Color Palette
```css
:root {
  --color-cream: #FDF6E3;
  --color-pink: #FFE4E1;
  --color-blue: #E0F7FA;
  --color-brown: #8B7355;
  --color-gold: #D4AF37;
  --color-green: #98FB98;
  --color-purple: #E6E6FA;
}
```

### 7.2 Pixel Art Effect
- 使用 `image-rendering: pixelated`
- 自定义像素字体或像素化效果
- 边框使用粗线条模拟像素风格

### 7.3 Responsive Design
- 桌面端: 1200px+ 宽屏展示
- 平板端: 768px-1199px 自适应布局
- 移动端: <768px 单列布局，触摸优化

## 8. Performance Considerations
- 使用 React.memo 优化组件渲染
- 动画使用 will-change 属性
- 图片使用合适尺寸，避免加载过大资源
- 场景切换时清理未使用的动画
