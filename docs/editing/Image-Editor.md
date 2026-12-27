---
title: Editing - Image Editor
layout: docs
origfile: editing/Image-Editor.md
origtitle: Image-Editor
permalink: /docs/editing/Image-Editor
redirect_from:
  - /docs/editing/Image_Editor/
  - /wiki/editing/Image_Editor/
---
* TOC
{:toc}
The Image editor builds and previews image processing command chains (such as `<mad>`, `<normal>`, `<rotate>` or `<anim>`) applied to a texture or image path without modifying the source file on disk.

## Opening the Image editor

Right click an image field (such as a texture slot image in **Edit texture slot**) and choose **Edit image**. The Image editor opens in the centre (see [Tool panels](Interface#tool-panels)).

At the top is a preview thumbnail of the final processed image. Below it is a horizontal pipeline showing the original image followed by each operation card in order.

## Pipeline controls

Each card shows its thumbnail and operation controls:

- `<+`: add an operation before this card (not on the source image card).
- `<` / `>`: move this operation earlier or later in the chain.
- Cross (`X`): remove this operation.
- `+>`: add an operation after this card.

At the bottom:

- **Apply**: write the command chain into the image field and close the Tool panel.
- **Revert**: reload the chain from the image field, discarding uncommitted edits.

## Operations

- **Grayscale** (`grey`): convert the image to greyscale.
- **Multiply & Add** (`mad`): **Multiply** colour (up to 10) and **Add** colour (-1 to 10).
- **Colourify** (`colourify`): tint based on luminance with **Colour**.
- **Colour mask** (`colourmask`): interpolate between **Colour 1** and **Colour 2** using the alpha channel (warns if missing alpha).
- **Invert** (`invert`): invert all colour channels.
- **Invert channel** (`invertchan`): toggle **Red**, **Green** and **Blue**.
- **Generate normalmap** (`normal`): generate a normal map from a diffuse image using **Emphasis** (1–255).
- **Copy channel** (`dup`): copy **Source** channel (**Red**, **Green**, **Blue**, **Alpha**) to **Destination**.
- **Offset** (`offset`): wrap-shift the image by **X** and **Y** pixels.
- **Rotate** (`rotate`): **0**, **90**, **180** or **270 degrees**, **H-flipped**, **V-flipped**, **90 degrees, H-flipped** or **90 degrees, V-flipped**.
- **Crop** (`crop`): crop to **X**, **Y**, **Width** and **Height** (-1 keeps full remaining size).
- **Blur** (`blur`): **Emphasis** (1–3) and **Iterations** (1–100).
- **Premultiplied alpha** (`premul`): premultiply RGB by alpha (warns if missing alpha).
- **Alpha gradient** (`agrad`): alpha fade from **X begin**, **Y begin** to **X end**, **Y end** (0–1).
- **Blend with** (`blend`): blend with another **Texture** using a **Mask** image.
- **Force no compression** (`nocompress`): keep the texture uncompressed in memory.
- **Animation** (`anim`): sprite sheet animation with **Frame delay** (ms), **Horizontal count**, **Vertical count**, **Max frame count**, **Frame skip** and **Animation repeat** (**Forward** or **Ping-pong**).
- **Make RGBA** (`rgba`): ensure the image has an alpha channel.
- **Remove alpha** (`remalpha`): strip the alpha channel.
- **Disable filtering** (`nofilter`): disable bilinear texture filtering.
