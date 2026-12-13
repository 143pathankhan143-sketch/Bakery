#!/usr/bin/env bash
# Generate square web gallery crops from the supplied top-level JPGs and redact visible names,
# personal cake messages and old price overlays in the gallery output.
set -euo pipefail
mkdir -p public/images/gallery
i=0
for source in IMG_*.jpg; do
  ((i+=1))
  target="public/images/gallery/cake-$(printf '%02d' "$i").jpg"
  convert "$source" -auto-orient -strip -resize '1000x1000^' -gravity center -extent 1000x1000 \
    -quality 84 "$target"
done

# Blur opaque, generously padded rectangles in the final square crops. Indexes match
# the alphabetically sorted IMG_*.jpg sequence; original files are left untouched.
redact() {
  local file="$1"; shift
  local args=()
  while (($#)); do
    args+=( -region "$1" -blur 0x45 +region )
    shift
  done
  convert "$file" "${args[@]}" -quality 84 "$file"
}
redact public/images/gallery/cake-03.jpg '1000x220+0+0'        # old price stamp
redact public/images/gallery/cake-05.jpg '1000x200+0+0'        # old price stamp
redact public/images/gallery/cake-08.jpg '640x470+180+190'      # personal New Year cake message
redact public/images/gallery/cake-10.jpg '720x130+140+0' '850x320+100+600' # dedication and name
redact public/images/gallery/cake-13.jpg '1000x180+0+0'        # old price stamp
redact public/images/gallery/cake-16.jpg '1000x180+0+0' '500x260+250+150' # price and personal age text
redact public/images/gallery/cake-17.jpg '1000x230+0+0'        # old price stamp
redact public/images/gallery/cake-18.jpg '900x350+100+450'     # name on cake
redact public/images/gallery/cake-24.jpg '850x360+0+640'       # dedication on cake board
redact public/images/gallery/cake-31.jpg '230x350+0+650'       # old price stamp
redact public/images/gallery/cake-32.jpg '700x360+150+430'     # birthday message and name
redact public/images/gallery/cake-34.jpg '850x650+100+180'     # name and birthday dedication
