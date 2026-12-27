<img src="gallery/world-header.svg" width="100%" alt="hello-world, every letter in a different craft">

<img src="gallery/world-graph.svg" width="100%" alt="One contribution graph shared between nine crafts">

# commitfolk

**1年分のコミットを、手仕事に。** コントリビューションの草はマス目です。編み物も、タイルも、刺繍も、織物もマス目です。commitfolk は草を世界14種類の手仕事で描き直し、GitHubプロフィール用の動くSVGにします。

**[自分の名前で試す →](https://adabana-saki.github.io/commitfolk/)** インストールもログインも不要です。

[English](README.md) · [日本語](README.ja.md) · [繁體中文](README.zh-TW.md)

- 緑の四角が1週ずつ手仕事に変わり、道具は今日のマスで止まります。1年はいつも作りかけだからです。
- 3週間以上休んでから戻ってきた日は、継ぎ目を**金で繕います**。
- サーバーもJavaScriptも追跡もありません。GitHub Actionが1日1回、自分のリポジトリの中で描きます。

## プロフィールに置く

[お試しページ](https://adabana-saki.github.io/commitfolk/)が、下の2つを自動で用意します。手で置く場合はこちらです。

1. プロフィール用リポジトリ（`自分の名前/自分の名前`）に `.github/workflows/commitfolk.yml` を作ります。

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

2. `README.md` に次の1行を足します。`YOU` は2か所とも自分のIDに変えてください。

```markdown
![手仕事になった1年分のコミット](https://raw.githubusercontent.com/YOU/YOU/commitfolk/world-graph.svg)
```

画像は `commitfolk` という専用ブランチに入るので、履歴は汚れません。初回は1分ほどかかります。

## 手仕事ごとに3点セット

名前、草、区切り線がそろいの柄で付いてきます（`hanafuda` は草だけです）。

<img src="gallery/sashiko-header.svg" width="100%" alt="刺し子で縫った名前">

<img src="gallery/sashiko-divider.svg" width="100%" alt="刺し子の区切り線">

## 手仕事の一覧

### セルブ編み

`knitting` · ノルウェー。忙しい日ほど模様が詰まる。休んだ日は無地の編み目。

<img src="gallery/knitting-graph.svg" width="100%" alt="Selbu knitting, Norway">

### デルフトタイル

`delft` · オランダ。花、チューリップ、船、風車の順に絵が豪華になる。

<img src="gallery/delft-graph.svg" width="100%" alt="Delft tiles, Netherlands">

### シック・コーラム

`kolam` · インド・タミルナードゥ。続けた日どうしの線がつながって輪になる。

<img src="gallery/kolam-graph.svg" width="100%" alt="Sikku kolam, Tamil Nadu, India">

### パペル・ピカド

`papel-picado` · メキシコ。1か月が1枚の旗。コミットした日は穴になる。

<img src="gallery/papel-picado-graph.svg" width="100%" alt="Papel picado, Mexico">

### 刺し子

`sashiko` · 日本。忙しい日ほど同じマスに針を重ねる。

<img src="gallery/sashiko-graph.svg" width="100%" alt="Sashiko stitching, Japan">

### タータン

`tartan` · スコットランド。縦糸は月、横糸は日で色が決まる。

<img src="gallery/tartan-graph.svg" width="100%" alt="Tartan weaving, Scotland">

### ゼリージュ

`zellige` · モロッコ。休んだ日は釉薬のない素焼きの星。

<img src="gallery/zellige-graph.svg" width="100%" alt="Zellige mosaic, Morocco">

### クロスステッチ

`cross-stitch` · ウクライナ。赤と黒の糸。休んだ日は麻布のまま。

<img src="gallery/cross-stitch-graph.svg" width="100%" alt="Cross-stitch embroidery, Ukraine">

### チョガッポ

`jogakbo` · 韓国。同じペースの日は1枚の布につながる。

<img src="gallery/jogakbo-graph.svg" width="100%" alt="Jogakbo patchwork, Korea">

### 鉄窓花

`ironwork` · 台湾。休んだ日は格子だけが残る。

<img src="gallery/ironwork-graph.svg" width="100%" alt="Iron window grilles, Taiwan">

### パッチワークキルト

`quilt` · アメリカ。伝統的なブロック4種。

<img src="gallery/quilt-graph.svg" width="100%" alt="Patchwork quilt, United States">

### 窓花（切り紙）

`papercut` · 中国。障子の一コマに赤い切り紙を貼る。

<img src="gallery/papercut-graph.svg" width="100%" alt="Window-flower papercuts, China">

### カルサーダ（石畳）

`calcada` · ポルトガル・ブラジル。1日が石9個。忙しいほど黒い石が増える。

<img src="gallery/calcada-graph.svg" width="100%" alt="Portuguese pavement, Portugal and Brazil">

### 花札の庭

`hanafuda` · 日本。月ごとの花が咲く。昼版は hanafuda-day。

<img src="gallery/hanafuda-graph.svg" width="100%" alt="Hanafuda flowers, Japan">

## 設定

| 項目 | 初期値 | 内容 |
|---|---|---|
| `craft` | `world` | 1種類、複数（`delft,kolam`）、9種類を並べる `world`、毎日変わる `daily`、全部の `all` |
| `user` | リポジトリの持ち主 | 誰の草を描くか |
| `name` | ID | ヘッダーの文字（英数字と `-` `_` `.`） |
| `title` | `{count} contributions, {made}` | 草の上の文字。日本語も使えます。例：`{count}コミットの刺し子` |
| `mend` | `true` | 休み明けを金で繕う。`false` で印なし |
| `branch` | `commitfolk` | 画像の置き場所。**実行のたびに中身が丸ごと入れ替わる**ので、他で使っていない名前にしてください |

非公開リポジトリの活動は、プロフィールで表示する設定にしている場合だけ数えます。

気に入ったら ⭐ を押してもらえると、他の人にも見つかりやすくなります。

## 足りない手仕事があったら

その手仕事を知っている人に足してもらうのが一番です。1種類が [`src/crafts`](src/crafts) の小さなファイル1つです。作り方は [CONTRIBUTING.md](CONTRIBUTING.md) にあります。コードを書かずに[Issueで教えてもらう](../../issues/new/choose)のも歓迎です。

## 伝統の扱いについて

国と手仕事は同じものではなく、どれもその国の人全員を表すものではありません。名前の下の地名は、その伝統が根づいた場所です。絵はどれも手法にならって新しく描いたもので、作家の作品の写しではありません。家や氏族、共同体に固有の意味を持つ柄は避けました。おかしな点があれば[教えてください](../../issues/new/choose)。

## ライセンス

コードは [MIT](LICENSE)。文字は Caprasimo、Karla、Yuji Syuku の輪郭で、[SIL Open Font License](licenses) です。
