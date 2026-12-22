#!/bin/zsh
# Copies the project photos/videos the ads use from the website's public/
# folder into this Remotion project (public/media/ is git-ignored).
cd "$(dirname "$0")"
mkdir -p public/media
P=../../public
cp $P/images/before-after/{spa-bath-room,spa-bath-tub,bath-marble}-{before,after}.jpg \
   $P/images/kitchens/{white-kitchen-navy-island,walnut-waterfall-island}.jpg \
   $P/images/bathrooms/gold-fixture-shower.jpg \
   $P/videos/kitchen-white-navy-walkthrough.mp4 public/media/
echo "media synced"
