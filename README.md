# gta6online-pl

Strona https://gta6online.pl: informacja, że domena jest na sprzedaż, plus odnośnik do kanału YouTube [@WielkiSung](https://www.youtube.com/@WielkiSung).
Hosting: GitHub Pages (plik `CNAME`).

## Struktura
- `index.html`: cała strona (style i skrypt w środku, bez buildu)
- `assets/`: obrazki używane przez stronę (`avatar.png`, `og-image.png` do podglądu linku)
- `graphics/src/*.html`: źródła grafik (edytowalne HTML/CSS)
- `graphics/youtube/`: gotowe grafiki na YouTube (baner 2560×1440, miniaturka 1280×720, awatar 800×800)

## Regeneracja grafik
```bash
./graphics/render.sh   # wymaga Google Chrome i ImageMagick (magick)
```

Grafiki są autorskie i nie używają materiałów Rockstar Games.
