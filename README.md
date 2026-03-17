# Enigma Machine Complete Replica

一个基于 Web 技术实现的二战时期恩尼格玛密码机完整复刻版。

## 项目简介

本项目是对二战时期著名的恩尼格玛密码机的完整模拟实现。通过现代 Web 技术，还原了这台传奇加密设备的核心机制和操作体验。用户可以通过浏览器体验真实的 Enigma 加密过程。

## 功能特性

### 核心加密功能

- **完整的转子系统**
  - 8 个历史标准转子（I、II、III、IV、V、VI、VII、VIII）
  - 2 个希腊转子（Beta、Gamma）
  - 支持转子型号选择、初始位置设置和环设置
  - 真实的转子步进机制（包括双步进）

- **反射器**
  - B thin 薄反射器
  - C thin 薄反射器

- **插线板**
  - 支持最多 13 对字母交换
  - 可视化连线显示
  - 彩色区分不同配对

### 用户界面

- **键盘区域** - 模拟真实 Enigma 键盘布局
- **灯板区域** - 显示加密结果，带点亮动画效果
- **转子显示** - 实时显示转子当前位置
- **控制面板** - 转子型号、位置、环设置选择器
- **记录本** - 记录加密/解密结果
- **3D 翻转动画** - 键盘与插线板视图切换

### 操作功能

| 按钮 | 功能 |
|------|------|
| 插线板 | 切换到插线板视图进行配线设置 |
| 清空记录 | 清除记录本中的所有内容 |
| 空格 | 在记录本中插入空格 |
| 删除 | 删除记录本中最后一个字符 |

## 技术栈

- **HTML5** - 页面结构
- **CSS3** - 样式设计、动画效果、响应式布局
- **JavaScript** - 核心加密逻辑与交互实现

## 项目结构

```
ENGM/
├── index.html      # 主页面
├── style.css       # 样式文件
├── script.js       # 核心逻辑
└── README.md       # 项目文档
```

## 快速开始

### 本地运行

1. 克隆或下载项目到本地
2. 直接在浏览器中打开 `index.html` 文件

```bash
# 或者使用本地服务器
# Python 3
python -m http.server 8080

# Node.js (需安装 http-server)
npx http-server -p 8080
```

3. 在浏览器中访问 `http://localhost:8080`

### 使用说明

1. **设置转子配置**
   - 为每个转子选择型号（左、中、右转子需选择不同型号）
   - 设置每个转子的初始字母位置
   - 设置每个转子的环设置

2. **选择反射器**
   - 在反射器下拉菜单中选择 B thin 或 C thin

3. **配置插线板（可选）**
   - 点击"插线板"按钮切换视图
   - 点击一个字母，再点击另一个字母完成配对
   - 点击已配对的字母可取消配对

4. **加密/解密**
   - 点击键盘上的字母进行输入
   - 灯板会亮起对应的加密结果
   - 结果自动记录在右侧记录本中

## 加密原理

Enigma 机的加密过程：

```
输入字母 → 插线板 → 右转子 → 中转子 → 左转子 → 希腊转子 → 反射器 → 
希腊转子 → 左转子 → 中转子 → 右转子 → 插线板 → 输出字母
```

每次按键后，最右侧转子前进一位。当转子到达缺口位置时，会带动左侧转子前进（双步进机制）。

## 转子规格

| 转子 | 接线 | 缺口位置 |
|------|------|----------|
| I | EKMFLGDQVZNTOWYHXUSPAIBRCJ | Q |
| II | AJDKSIRUXBLHWTMCQGZNPYFVOE | E |
| III | BDFHJLCPRTXVZNYEIWGAKMUSQO | V |
| IV | ESOVPZJAYQUIRHXLNFTGKDCMWB | J |
| V | VZBRGITYUPSDNHLXAWMJQOFECK | Z |
| VI | JPGVOUMFYQBENHZRDKASXLICTW | Z, M |
| VII | NZJHGRCXMYSWBOUFAIVLPEKQDT | Z, M |
| VIII | FKQHTLXOCBJSPDZRAMEWNIUYGV | Z, M |
| Beta | LEYJVCNIXWPBQMDRTAKZGFUHOS | - |
| Gamma | FSOKANUERHMBTIYCWLQPZXVGJD | - |

## 浏览器兼容性

- Chrome（推荐）
- Firefox
- Safari
- Edge
