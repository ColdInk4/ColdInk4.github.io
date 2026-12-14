# ColdInk · Jiepeng Jin 金杰鹏

[Personal website](https://jiepeng.tech/) · [CV](https://jiepeng.tech/cv/) · [Restart](https://jiepeng.tech/restart/)

I’m a computer science Ph.D. student at Zhejiang University. I study how code agents use feedback to repair GPU kernels and how to train language models efficiently.

## Editing

- `index.html` contains the introduction and selected work. Edit the detailed experiments in `work.html`.
- `notes.html` uses the chapter links in `_data/chapters.yml`.
- `cv.html` contains the research statement and download link. Edit `_includes/resume.html` for the remaining sections and replace `files/CV_Jiepeng_Jin.pdf` when revising the PDF.
- `_includes/story.html` contains the personal essay. Keep the English and Chinese versions together.
- `_layouts/ink.html` reads the menu from `_data/navigation.yml`. Each entry opens a separate page. Artwork, locally served fonts, styles and browser behavior live in `ink/`. Font credits and licenses are in `ink/fonts/`.

## Preview

Use Ruby and Bundler from the repository root.

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open [localhost:4000](http://localhost:4000/). To check a production build, run `bundle exec jekyll build` followed by `node _checks/site.mjs` with Node 18 or newer. The check accepts a custom output directory as an optional argument.

## Publishing

Every push to `master` runs [Publish website](.github/workflows/pages.yml). The workflow builds with GitHub Pages’ Jekyll image, checks the generated site with `node _checks/site.mjs`, and deploys only if the checks pass. You can also run it manually from the Actions tab.

In **Settings → Pages**, keep **Source** set to **GitHub Actions**. Keep the custom domain, `CNAME`, and the production URL in `_config.yml` aligned.
