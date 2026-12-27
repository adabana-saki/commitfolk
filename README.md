<img src="gallery/world-header.svg" width="100%" alt="hello-world, every letter in a different craft">

<img src="gallery/world-graph.svg" width="100%" alt="One contribution graph shared between nine crafts">

# commitfolk

**Your year of commits, made by hand.** A contribution graph is a grid, and so are knitting, tiling, cross-stitch and weaving. commitfolk redraws your graph in 14 craft traditions from around the world, as animated SVGs for your GitHub profile.

**[Try it with your own name →](https://adabana-saki.github.io/commitfolk/)** No install, no sign-in.

[English](README.md) · [日本語](README.ja.md) · [繁體中文](README.zh-TW.md)

- The plain green squares are worked over week by week, and the tool rests on today's square, because a year is never finished.
- When you come back after three quiet weeks or more, the seam is **mended in gold**.
- No server, no JavaScript, no tracking. A GitHub Action draws the pictures once a day in your own repository.

## Put it on your profile

The [try-it page](https://adabana-saki.github.io/commitfolk/) writes both of these for you. By hand:

1. In your profile repository (`your-name/your-name`), add `.github/workflows/commitfolk.yml`:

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

2. Add this to your `README.md`, with your login in place of both `YOU`s:

```markdown
![My year of commits, made by hand](https://raw.githubusercontent.com/YOU/YOU/commitfolk/world-graph.svg)
```

The pictures go to a branch of their own called `commitfolk`, so your history stays clean. The first run takes about a minute.

## A whole kit for each craft

Every craft comes as three matching pieces: your name, your graph and a divider. (`hanafuda` is a graph only.)

<img src="gallery/delft-header.svg" width="100%" alt="A name in Delft tiles">

<img src="gallery/delft-divider.svg" width="100%" alt="A Delft divider">

```markdown
![](https://raw.githubusercontent.com/YOU/YOU/commitfolk/delft-header.svg)
![](https://raw.githubusercontent.com/YOU/YOU/commitfolk/delft-graph.svg)
![](https://raw.githubusercontent.com/YOU/YOU/commitfolk/delft-divider.svg)
```

## The crafts

### Selbu knitting

`knitting` · Norway. A day is nine stitches. Quiet days are plain ground.

<img src="gallery/knitting-graph.svg" width="100%" alt="Selbu knitting, Norway">

### Delft tiles

`delft` · Netherlands. Flower, tulip, ship, windmill: the picture grows with the day.

<img src="gallery/delft-graph.svg" width="100%" alt="Delft tiles, Netherlands">

### Sikku kolam

`kolam` · Tamil Nadu, India. Neighbouring days loop into each other, and every line closes, as the real rule asks.

<img src="gallery/kolam-graph.svg" width="100%" alt="Sikku kolam, Tamil Nadu, India">

### Papel picado

`papel-picado` · Mexico. One banner a month. The days you worked are the holes that let light through.

<img src="gallery/papel-picado-graph.svg" width="100%" alt="Papel picado, Mexico">

### Sashiko stitching

`sashiko` · Japan. Busier days get more passes of the needle through the same square.

<img src="gallery/sashiko-graph.svg" width="100%" alt="Sashiko stitching, Japan">

### Tartan weaving

`tartan` · Scotland. The month sets the warp and the day sets the weft. The sett is yours and belongs to no clan.

<img src="gallery/tartan-graph.svg" width="100%" alt="Tartan weaving, Scotland">

### Zellige mosaic

`zellige` · Morocco. Quiet days are unglazed clay stars.

<img src="gallery/zellige-graph.svg" width="100%" alt="Zellige mosaic, Morocco">

### Cross-stitch embroidery

`cross-stitch` · Ukraine. Red and black thread. Quiet days stay bare linen.

<img src="gallery/cross-stitch-graph.svg" width="100%" alt="Cross-stitch embroidery, Ukraine">

### Jogakbo patchwork

`jogakbo` · Korea. Days at the same pace join into one longer scrap, so seams show where your rhythm changed.

<img src="gallery/jogakbo-graph.svg" width="100%" alt="Jogakbo patchwork, Korea">

### Iron window grilles

`ironwork` · Taiwan. Quiet days keep only the bars.

<img src="gallery/ironwork-graph.svg" width="100%" alt="Iron window grilles, Taiwan">

### Patchwork quilt

`quilt` · United States. Nine-patch, pinwheel, Ohio star, eight-pointed star.

<img src="gallery/quilt-graph.svg" width="100%" alt="Patchwork quilt, United States">

### Window-flower papercuts

`papercut` · China. Red flowers pasted on a lattice window, one pane a day.

<img src="gallery/papercut-graph.svg" width="100%" alt="Window-flower papercuts, China">

### Portuguese pavement

`calcada` · Portugal and Brazil. Nine stones a day. The busier the day, the more of them are black.

<img src="gallery/calcada-graph.svg" width="100%" alt="Portuguese pavement, Portugal and Brazil">

### Hanafuda flowers

`hanafuda` · Japan. Each month blooms with the plant it has on the cards. <code>hanafuda-day</code> is the daylight version.

<img src="gallery/hanafuda-graph.svg" width="100%" alt="Hanafuda flowers, Japan">

## Options

| Input | Default | What it does |
|---|---|---|
| `craft` | `world` | One craft, several (`delft,kolam`), `world` for nine at once, `daily` for a new one every day, or `all` |
| `user` | repository owner | Whose contributions to draw |
| `name` | the login | Text for the header: letters, digits, `-`, `_` and `.` |
| `title` | `{count} contributions, {made}` | Words above the graph. `{count}`, `{made}`, `{place}` and `{craft}` are filled in |
| `mend` | `true` | Mark comebacks in gold. `false` leaves breaks unmarked |
| `branch` | `commitfolk` | Where the pictures go. **The branch is replaced on every run**, so give it a name you use for nothing else |
| `out` | `commitfolk-dist` | Folder inside the job |
| `token` | the job's own token | Used to read contributions and push the branch |

With `craft: daily` the files are always called `daily-graph.svg`, `daily-header.svg` and `daily-divider.svg`.

Private contributions are counted only if you show them on your profile.

To draw on your own machine (Node 20 or newer, nothing to install):

```sh
GITHUB_TOKEN=... node src/cli.mjs --user YOU --craft kolam,zellige
```

If commitfolk made you smile, a ⭐ helps other people find it.

## Is your craft missing?

It should come from someone who knows it. A craft is one small file in [`src/crafts`](src/crafts): colours, a border, and what a quiet and a busy day look like in a 17 × 17 square. [CONTRIBUTING.md](CONTRIBUTING.md) shows how, and you can also [describe it in an issue](../../issues/new/choose) without writing code.

## About the traditions

A country is not a craft, and none of these stands for everyone who lives there. The place under each name says where the tradition is rooted. The pictures are new drawings in the manner of each craft, not copies of a maker's work, and they leave out designs that carry a family's, clan's or community's own meaning. Kente is missing for that reason: its named patterns should be added by people who weave it, if they want it here. If something is wrong or out of place, please [say so](../../issues/new/choose).

## License

Code: [MIT](LICENSE). The lettering is outlined from Caprasimo, Karla and Yuji Syuku, under the [SIL Open Font License](licenses).
