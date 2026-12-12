> Disclaimer: I'm not an artist and I don't know jack about water color painting.

When the jam's theme, "Leap of Faith", was announced on Discord, I was on my second old fashioned at my neighborhood bar. My wife was recovering from her D&C the day prior. We've just had our third miscarriage. I've lost track of how many times we've been to hospitals, labs, clinics... whatever. With our compounding experiences, each appointment has become more stressful than the last. We spend the days leading up to a visit to the clinic doubting ourselves, thinking about the worst possible outcomes. Each visit is in itself another, increasingly large leap of faith.

I settled on visualizing our journey by rendering 3D scenes using watercolor painting concepts. You build your scene by painting over the same spots over and over again to accumulate a final blended color. Geometry with only a few layers of paint gives a ghostly appearance. We take advantage of this in our work, for example by having each blue line in our scene represent a path we've walked. Each path blends into the next, slowly averaging away and collapsing into distinct experiences. The door with the bad news behind it. The silence of the ride in the elevator afterwards. Sitting in the garage trying to comprehend and figure out what to even do next.

The procedural focus of this jam entry is the rendering itself. The entire renderer is built "from scratch". Instead of using WebGL, I built everything on top of Canvas 2D and hand-implemented a 3D perspective projection for custom geometry primitives. As you can imagine, this is slow, but it opens up some cool possibilities for techniques that wouldn't be possible otherwise (see Screen Space Welding).

## The Fundamental Geometry Primitive

The underlying technique for rendering a polygon in a watercolor fashion was adapted from Tyler Hobbs' [A Guide to Simulating Watercolor Paint with Generative Art](https://www.tylerxhobbs.com/words/a-guide-to-simulating-watercolor-paint-with-generative-art), which is definitely worth a read in itself. The general idea:

1. Start with a closed polygon.
2. Subdivide its sides to add more vertices.
3. Move those vertices by an amount corresponding to the original line length.
4. Repeat the subdivision recursively.
5. Render at a very low opacity, clipping it with some "brush" mask.
6. Repeat all of this 100 times to build up to a final result.

Building an n-gon in the system takes care of all this. You pass it 4 points and it generates a fuzzy square.

## Brush Strokes

A pretty low-hanging fruit for adding variation to the appearance of our polygons is to modify the mask they get rendered through. Building on top of the circle idea from Tyler's guide, I tested building masks from both brush and stroke stamps.

The difference between the circle and brush stamps is noticeable, but not really discernible. Stroke, on the other hand, was a success _only_ when we aligned the strokes to all point in a similar direction (with jitter, of course). Without that alignment, we just get a different mushy noise pattern.

![Mask Matrix](./screenshots/mask-matrix/mask-matrix.png)

## Edge Wobble: Screen Space vs. World Space

Because we have full control of our rendering, we're afforded the opportunity to choose _when_ we subdivide. Subdividing a polygon in world space keeps things spatially and temporally consistent, but as you zoom out the effect becomes invisible, defeating the whole purpose. Subdividing once it's been projected into screen space makes sure a polygon always has a visible fuzz with a stable size, but it doesn't do much for a polygon up close to the camera.

So when we're close, we want world space. When we're far away, we want screen space. The solution? Bias the subdivision approach used for each layer by the polygon's distance from the camera. Closer than 3 units away is all world space, further than 8 is all screen space, and anything in between is a blend of the two.

## Screen Space Welding

Another cool thing we can do, since we have full control of our renderer, is on-the-fly polygon simplification in screen space! Remember, the amplitude of the subdivided vertex wiggle is correlated to the original line's length. So a bunch of points grouped closely together have no visible wiggle. Boo! So you combine vertices to grow the edge length back enough to support the wobble again! This is done in two ways:

* Combining vertices that are within a certain distance of one another into a single vertex, deleting degenerate lines as you do so.
* Deleting a vertex when the normals of the two lines it was a part of are within a certain threshold of the new, longer line that results.

## Lighting

Lighting in this renderer was tackled in two ways: global lighting and "lit polygons". Global lighting is your basic dot product between the sun direction and the face normal. Nothing really surprising or novel to write about there.

"Lit polygons" are a special case meant to address a glaring issue with this watercolor rendering technique: everything fucking blends. So if you want bright light colors, they'll look fine until the camera lines up such that they overlap a darker color. Blending is both the feature and the bug of this renderer. I had to employ an alternative blend step for specifically tagged polygons, as a hack to keep the light's colors intact for the open elevator doors. Instead of the `multiply` operation all layers normally get, we change the canvas operation to [screen](https://www.w3.org/TR/compositing-1/#blendingscreen) to keep values from ever darkening.

![Lighting Matrix](./screenshots/lighting/lighting-matrix.png)

## Conclusions

This was a fun break from my normal graphics programming brain, which is uber-obsessed with making things extremely optimized. But I also couldn't really make things look good for any involved scene. The blending is just too much. So for any of this to be viable in the future, something needs to be solved there.

Not everything worked. Varying brush stamp sizes made no discernible difference, and having polygons occlude one another made this whole thing feel like a cheap Snapchat filter.

Also just like, I suck at art. I'm a graphics programmer who doesn't know how to draw or compose a scene in an aesthetically pleasing manner. There's skills outside of rendering that would probably do a ton of heavy lifting here.
