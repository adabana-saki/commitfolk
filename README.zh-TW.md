<img src="gallery/world-header.svg" width="100%" alt="hello-world, every letter in a different craft">

<img src="gallery/world-graph.svg" width="100%" alt="One contribution graph shared between nine crafts">

# commitfolk

**把一年的 commit，做成手工藝。** 貢獻圖是格子，編織、瓷磚、刺繡也是格子。commitfolk 用世界各地 14 種手工藝重新繪製你的貢獻圖，輸出可放在 GitHub 個人檔案的動態 SVG。

**[用你的帳號試試看 →](https://adabana-saki.github.io/commitfolk/)** 不需安裝，也不需登入。

[English](README.md) · [日本語](README.ja.md) · [繁體中文](README.zh-TW.md)

- 綠色方格會一週一週變成手工藝，工具停在今天那一格，因為一年永遠還沒做完。
- 休息三週以上再回來的那天，接縫會用**金線修補**。
- 沒有伺服器、沒有 JavaScript、沒有追蹤。GitHub Action 每天在你自己的儲存庫裡繪製一次。

## 放到個人檔案

[試用頁面](https://adabana-saki.github.io/commitfolk/)會自動幫你準備好以下兩項。手動設定的話：

1. 在個人檔案儲存庫（`你的帳號/你的帳號`）新增 `.github/workflows/commitfolk.yml`：

```yaml
name: commitfolk
on:
  schedule: [{ cron: "17 3 * * *" }]
  workflow_dispatch:
  push: { paths: [.github/workflows/commitfolk.yml] }
permissions:
  contents: write
jobs:
  make:
    runs-on: ubuntu-latest
    steps:
      - uses: adabana-saki/commitfolk@v1
        with:
          craft: world
```

2. 在 `README.md` 加上這一行，兩個 `YOU` 都換成你的帳號：

```markdown
![一年的 commit，手工製作](https://raw.githubusercontent.com/YOU/YOU/commitfolk/world-graph.svg)
```

喜歡的話，按個 ⭐ 可以讓更多人找到它。

## 手工藝一覽

### 塞爾布編織

`knitting` · 挪威

<img src="gallery/knitting-graph.svg" width="100%" alt="Selbu knitting, Norway">

### 台夫特瓷磚

`delft` · 荷蘭

<img src="gallery/delft-graph.svg" width="100%" alt="Delft tiles, Netherlands">

### Sikku kolam 米粉地畫

`kolam` · 印度泰米爾納德邦

<img src="gallery/kolam-graph.svg" width="100%" alt="Sikku kolam, Tamil Nadu, India">

### Papel picado 剪紙旗

`papel-picado` · 墨西哥

<img src="gallery/papel-picado-graph.svg" width="100%" alt="Papel picado, Mexico">

### 刺子繡

`sashiko` · 日本

<img src="gallery/sashiko-graph.svg" width="100%" alt="Sashiko stitching, Japan">

### 蘇格蘭格紋

`tartan` · 蘇格蘭

<img src="gallery/tartan-graph.svg" width="100%" alt="Tartan weaving, Scotland">

### Zellige 馬賽克

`zellige` · 摩洛哥

<img src="gallery/zellige-graph.svg" width="100%" alt="Zellige mosaic, Morocco">

### 十字繡

`cross-stitch` · 烏克蘭

<img src="gallery/cross-stitch-graph.svg" width="100%" alt="Cross-stitch embroidery, Ukraine">

### 拼布褓（Jogakbo）

`jogakbo` · 韓國

<img src="gallery/jogakbo-graph.svg" width="100%" alt="Jogakbo patchwork, Korea">

### 鐵窗花

`ironwork` · 台灣

<img src="gallery/ironwork-graph.svg" width="100%" alt="Iron window grilles, Taiwan">

### 拼布被

`quilt` · 美國

<img src="gallery/quilt-graph.svg" width="100%" alt="Patchwork quilt, United States">

### 窗花

`papercut` · 中國

<img src="gallery/papercut-graph.svg" width="100%" alt="Window-flower papercuts, China">

### 葡式碎石路

`calcada` · 葡萄牙、巴西

<img src="gallery/calcada-graph.svg" width="100%" alt="Portuguese pavement, Portugal and Brazil">

### 花札庭園

`hanafuda` · 日本

<img src="gallery/hanafuda-graph.svg" width="100%" alt="Hanafuda flowers, Japan">

設定與其他說明請見 [English README](README.md)。如果有不恰當或錯誤的地方，歡迎[開 issue 告訴我們](../../issues/new/choose)。
