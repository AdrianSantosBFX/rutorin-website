AI was used to create the Lumi artwork and to help write the copy, HTML and CSS for this sample.

# Media kit sample: Lumi

A 7-page media kit for Lumi, the fictional VTuber of the Sponsor Page sample (`../sponsorship/`). Each page has one job: the pitch, why brands book her, audience, how a sponsorship looks on stream, packages, results and open slots. Dark night-sky look in Lumi's palette, with big numbers and straight edges.

## Files

- `index.html`: the media kit, one 16:9 page (1280 × 720) per section. On screen the pages scale to the window.
- `media-kit.css`: styles, including the print rules that make each section one PDF page.
- `media-kit.js`: fits each page inside the window.
- `lumi-media-kit.pdf`: the PDF version.
- `img/`: Lumi artwork (2× sharpened crops) and `kit-cover.webp`, the cover preview used on the Sponsor Page.

## Making the PDF again

Open `index.html` in Chrome or Edge, press Ctrl+P, choose **Save as PDF**, set margins to **None**, turn on **Background graphics** and turn off **Headers and footers**. Save it as `lumi-media-kit.pdf`. Chrome saves the images uncompressed, so the file comes out around 6 MB. The one in this folder was recompressed to about 1.3 MB.
