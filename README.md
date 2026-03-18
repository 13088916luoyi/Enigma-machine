# Enigma Machine Complete Replica

一个基于 Web 技术实现的二战时期恩尼格玛密码机完整复刻版。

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

## 项目结构

```
ENGM/
├── index.html      # 主页面
├── style.css       # 样式文件
├── script.js       # 核心逻辑
└── README.md       # 项目文档
```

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
