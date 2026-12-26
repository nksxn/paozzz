# Paozzz brand guidelines

Use **Paozzz** and **Woww in Every Pao.** Keep the conversational Mumbai and Azamgarh references, concise dish names and Indian rupee notation. Describe plans for growth as ambitions. Keep unconfirmed commercial terms and business claims out of promotional copy.

## Colour system

`scripts/inspect.mjs` samples RGB triplets from the 2000 × 1430 JPEG and the seven rendered PDF pages at 450 pixels wide. The main menu fills are the most frequent non-white colours. JPEG compression introduces small variations.

| Token or source | HEX     | Use                                                  |
| --------------- | ------- | ---------------------------------------------------- |
| Purple          | #441E57 | PDF panels, header, hero and headings                |
| Logo purple     | #421C55 | Original artwork                                     |
| Gold            | #FBBB14 | PDF price pills, primary actions, accents            |
| Logo yellow     | #FEBF10 | Mascot                                               |
| Cream           | #FFF7E6 | PDF page and site background                         |
| Red             | #EB4024 | Logo cap, decorative marks                           |
| Charcoal        | #232A23 | Logo outlines and body text                          |
| Success         | #207333 | Accessible vegetarian symbol, chosen for contrast    |
| Error           | #941E13 | Labels and validation, darkened for contrast on gold |
| Surface         | #FFFDF7 | Light form and address panels                        |

See `src/styles/tokens.css` for secondary tones, spacing, typography, shadows and radius. Pair purple with gold or cream. Keep red highlights sparse. Test contrast again after edits.

## Artwork and typography

The supplied source is Logo.jpg. The build assets use a crop and external white-background removal that keeps enclosed white lettering and highlights. Keep the full aspect ratio, including the cap, hand, moustache, chillies and dotted edges. Leave breathing room around the logo. Do not recolour it or redraw the wordmark.

The cover uses a circular yellow field, dotted trails and a wavy divider. Inner pages use serif category banners, dotted leaders, compact prices and Poppins. The PDF also embeds Archivo Black. The website uses locally hosted Fraunces for expressive display type, Poppins for copy and navigation, and Kalam for short handwritten accents. Font packages include their licenses.

The food illustrations are AI-generated interpretations. They do not establish portion sizes, presentation or ingredients. The signature graphic is an original SVG pao and pizza motif. Keep photography and illustrations clearly distinguished.
