---
title: Catharsis
description: Rendering 3D scenes as watercolor paintings.
date: 2026-12-12
authors: [eli-davis]
tags: [rendering, watercolor]
cover: ./cover.jpg
coverAlt: Blue watercolor paths overlapping on a pale floor, seen from above beside a dark building
heroes:
  - image: ./heroes/01.jpg
    alt: Overlapping blue watercolor outlines of walked paths, seen from directly above
  - image: ./heroes/02.jpg
    alt: Blue watercolor path outlines crossing a pale floor, seen at an angle
  - image: ./heroes/03.jpg
    alt: A dark striped tower beside faint blue paths and a thin elevator shaft
  - image: ./heroes/04.jpg
    alt: Blue paths running between a dark building and a doorway lit in yellow
  - image: ./heroes/05.jpg
    alt: Dark towers with a few yellow-lit windows, seen from the ground looking up
  - image: ./heroes/06.jpg
    alt: A close view of dark tower walls with yellow-lit windows
  - image: ./heroes/07.jpg
    alt: Dark towers converging on a bright point of sky, seen from below
  - image: ./heroes/08.jpg
    alt: A grid of pale watercolor squares with a single dark square near the centre
  - image: ./heroes/09.jpg
    alt: A wall of pale watercolor squares with one dark square, seen at an angle
zine: 2026
demo:
  height: 460
---

> Disclaimer: I'm not an artist and I don't know jack about water color painting.

When the jam's theme, "Leap of Faith", was announced on Discord, I was on my second old fashioned at my neighborhood bar. My wife was recovering from her D&C the day prior. We've just had our third miscarriage. I've lost track of how many times we've been to hospitals, labs, clinics... whatever. With our compounding experiences, each appointment has become more stressful than the last. We spend the days leading up to a visit to the clinic doubting ourselves, thinking about the worst possible outcomes. Each visit is in itself another, increasingly large leap of faith.

I settled on visualizing our journey by rendering 3D scenes using watercolor painting concepts. You build your scene by painting over the same spots over and over again to accumulate a final blended color. Geometry with only a few layers of paint gives a ghostly appearance. We take advantage of this in our work, for example by having each blue line in our scene represent a path we've walked. Each path blends into the next, slowly averaging away and collapsing into distinct experiences. The door with the bad news behind it. The silence of the ride in the elevator afterwards. Sitting in the garage trying to comprehend and figure out what to even do next.

The procedural focus of this jam entry is the rendering itself. The entire renderer is built "from scratch". Instead of using WebGL, I built everything on top of Canvas 2D and hand-implemented a 3D perspective projection for custom geometry primitives. As you can imagine, this is slow, but it opens up some cool possibilities for techniques that wouldn't be possible otherwise (see Screen Space Welding).

## The Fundamental Geometry Primitive

The underlying technique for rendering a polygon in a watercolor fashion was adapted from Tyler Hobbs' [A Guide to Simulating Watercolor Paint with Generative Art](https://www.tylerxhobbs.com/words/a-guide-to-simulating-watercolor-paint-with-generative-art). Concepts from the guide are spread throughout this article, but it's definitely worth a read in itself.

Each point of the general idea below was explored during the jam:

1. Start with a closed polygon.
2. Subdivide its sides to add more vertices.
3. Move those vertices by an amount corresponding to the original line length.
4. Repeat the subdivision recursively.
5. Render at a very low opacity, clipping it with some "brush" mask.
6. Repeat all of this 100 times to build up to a final result.

Building an n-gon in the system automatically takes care of this process. You pass it 4 points and it generates a fuzzy square.

## Brush Strokes

A pretty low-hanging fruit for adding variation to the appearance of our polygons is to modify the mask they get rendered through. Building on top of the circle idea from Tyler's guide, I tested building masks from both brush and stroke stamps.

![Masks](./screenshots/stamps/stamp-matrix.png)

The difference between the circle and brush stamps is noticeable, but not really discernible. I don't think the brush stamp is distinct enough to come through. Stroke, on the other hand, was a success _only_ when we aligned the strokes to all point in a similar direction (with jitter, of course). Without that alignment, we just get a different mushy noise pattern.

[![Mask Matrix](./screenshots/mask-matrix/mask-matrix.png)](./demo/?circle=32&distance=7&mask=stroke)


## Edge Wobble: Screen Space vs. World Space

So we have the general technique of creating a subdivided, wiggly polygon for blending. However, because we have full control of our rendering, we're afforded the opportunity to choose _when_ we subdivide. Subdividing a polygon and adding its geometry to the scene in world space keeps things spatially and temporally consistent, but as you zoom out the effect becomes invisible, defeating the whole purpose. An alternative approach is to take the resulting polygon once it's been projected into screen space and subdivide there. Doing so makes sure a polygon always has a visible fuzz with a stable size. The downside is that it doesn't do much for a polygon up close to the camera.

So when we're close, we want world space. When we're far away, we want screen space. But how? Trivially, we can just do both at the same time, right? Subdivide in world space, then take the subdivision and subdivide again once it's projected to the screen. But that actually doesn't work! Check it out in the matrix below. When we're far away, the "world" and "both" columns look the same!!! C'mon. It's because, once projected, the jittered world space vertices are so close together that the jitter isn't visible.

The solution? Bias the subdivision approach used for each layer by the polygon's distance from the camera. If we render a polygon by building it up with 25 layers, more of those layers should use screen space subdivision the further the polygon is from the camera. The heuristic I landed on:

* Polygons closer than 3 units away? All world space.
* Polygons further than 8 units away? All screen space.
* Polygons between 3 and 8 units away? A blend of world space and screen space renders.

![Subdivision matrix](./screenshots/subdivision-matrix/circle-matrix.png)

## Screen Space Welding

Another cool thing we can do, since we have full control of our renderer, is on-the-fly polygon simplification in screen space! Doesn't that shit just make you rock hard?

Why would we do this? Remember, the amplitude of the subdivided vertex wiggle is correlated to the original line's length. So the smaller the edge, the less wiggle. This means a bunch of points grouped closely together have no visible wiggle. Boo! So what do you do? You combine vertices to grow the edge length back enough to support the wobble again! This is done in two ways:

* Combining vertices that are within a certain distance of one another into a single vertex, deleting degenerate lines as you do so.
* Deleting a vertex when the normals of the two lines it was a part of are within a certain threshold of the new, longer line that results.

Doing so lets the subdivision step add vertices back in a wobbly, fuzzy fashion.

![Screenspace Welding](./screenshots/weld-matrix/weld-matrix.png)

## Lighting

Lighting in this renderer was tackled in two ways: global lighting and "lit polygons". Global lighting is your basic dot product between the sun direction and the face normal. Nothing really surprising or novel to write about there.

"Lit polygons" are a special case meant to address a glaring issue with this watercolor rendering technique: everything fucking blends. So if you want bright light colors, they'll look fine until the camera lines up such that they overlap a darker color. Blending is both the feature and the bug of this renderer. I had to employ an alternative blend step for specifically tagged polygons, as a hack to keep the light's colors intact for the open elevator doors. Instead of the `multiply` operation all layers normally get, we change the canvas operation to [screen](https://www.w3.org/TR/compositing-1/#blendingscreen) to keep values from ever darkening.

[![Lighting Matrix](./screenshots/lighting/lighting-matrix.png)](./demo/?cube&view=1.5,1.6,-3.5,-0.4,-0.26)

Why use `screen` over the `lighten` operation? Two reasons:

* Spirit of watercolors: we're still technically blending with screen.
* Correctness: lighten breaks down when the surface underneath the light is brighter than the light itself.

Multiply: `B(Cb, Cs) = Cb x Cs`

Screen: `B(Cb, Cs) = 1 - [(1 - Cb) x (1 - Cs)] = Cb + Cs - (Cb x Cs)`

Lighten: `B(Cb, Cs) = max(Cb, Cs)`

![Lighting Operation Matrix](./screenshots/glow-blend/glowBlend-matrix.png)

## Failures

* Octave brush size: I tried to vary brush stamp sizes as a way to add detail, but it made no discernible difference.
* Occlusion: having polygons occlude one another made this whole thing feel like a cheap Snapchat filter.
* Multiple brush stamps: see the Brush Strokes section.

## Conclusions and Future Work

This was a fun break from my normal graphics programming brain, which is uber-obsessed with making things extremely optimized. But I also couldn't really make things look good for any involved scene. The blending is just too much. So for any of this to be viable in the future, something needs to be solved there.

A small list:

* Figure out how to make a wider range of stamps in the brush mask come out more discernible.
* Come up with a strategy that balances watercolor blending with many geometries in the scene.
* Better lighting techniques.

Also just like, I suck at art. I'm a graphics programmer who doesn't know how to draw or compose a scene in an aesthetically pleasing manner. There's skills outside of rendering that would probably do a ton of heavy lifting here.

## Resources

* https://www.youtube.com/watch?v=qjWkNZ0SXfo
* https://www.tylerxhobbs.com/words/a-guide-to-simulating-watercolor-paint-with-generative-art
* https://sighack.com/post/generative-watercolor-in-processing
* https://blog.maximeheckel.com/posts/on-crafting-painterly-shaders/
* https://github.com/scrtwpns/mixbox
