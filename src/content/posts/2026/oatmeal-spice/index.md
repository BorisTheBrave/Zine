---
title: Oatmeal Spice
description: Make procedural generation more interesting by taking possibilities away.
date: 2026-07-05
authors: [boris-the-brave]
tags: [procgen, gamedev, tutorial, playable]
zine: 2026
cover: ./03-ranges.svg
coverAlt: Eight generated scatterings with contrasting mixes of shapes and colors.
demo:
  height: 560
  inline:
    - image: ./01-baseline.svg
      fragment: spatialBland
    - image: ./02-larger-shapes.svg
      fragment: spatialBlandx2
    - image: ./03-ranges.svg
      fragment: spatialRanges
    - image: ./04-discrete.svg
      fragment: spatialDiscrete
    - image: ./05-rare-variants.svg
      fragment: spatialSpecials
    - image: ./06-correlation.svg
      fragment: spatialCorrelated
    - image: ./07-spatial-variation.svg
      fragment: field
---

_Originally published as [Oatmeal Spice](https://www.boristhebrave.com/2026/07/05/oatmeal-spice/) on 5 July 2026. The web figures start with the examples printed here: click an image to regenerate it, and hover or focus it to see its settings._

Say you’ve written a little procedural generation program. Say it’s some art, music or level generator. It looks kinda cool, but after a few generations, you are already bored with it. Somehow, for all your careful design, all your generated results look samey, boring. This is **[Kate Compton’s ten-thousand bowl of oatmeal problem](https://galaxykate0.tumblr.com/post/139774965871/so-you-want-to-build-a-generator)**: every bowl of oatmeal is unique, but that does not make them interesting or valuable.

What can you do about it? In this article, I want to talk about how we can improve the interestingness of the results, **not by adding more content, but by taking things away**.

Let’s start with a little image generator I’ve made. It’s inspired by [Frank Force’s Auto Park](https://frankforce.com/auto-park-generative-abstract-parking/), and it’s simply a random scattering of shapes with different sizes and colors.

![Eight random scatterings of circles, crescents and stars with similar sizes and colors.](./01-baseline.svg)

_Eight runs of the original generator: the details change, but the overall texture stays much the same._

**Compare the eight generated examples above.**

I think you’ll agree the images are very similar. If I showed you one of these, and later asked you to pick it out of five other generations, it would be very difficult. At best, sometimes an unusual configuration, such as one crescent nesting in another will randomly appear.

What’s happening is that the human mind is very good at patterns and abstractions. The individual colors and shapes may vary, but the overall description never changes – it’s the same range of colors every time. The same range of shapes, the same sizes. Once the pattern is established in your mind, the varying details no longer hold interest to you. There are simply too many shapes for any single one to be that relevant.

## Make fewer, bigger decisions

With so many shapes on the screen, it’s natural for the brain summarise by averaging. Just using larger shape lets us focus more on the specific shapes picked:

![Eight scatterings with fewer, larger circles, crescents and stars.](./02-larger-shapes.svg)

_Larger shapes make individual choices easier to notice._

But in a sense, this is cheating, perhaps there were other aesthetic reasons that the shapes were the size they are.

Instead, here’s a variant of the generator, that before each run, makes a few random choices: what should the mix of shapes be, and what range of colors and sizes to use. These few choices are then used to generate all the shapes in the image. i.e. The full range of variation is the same as the original generator, we just pick a subset to use each time.

![Eight runs using different restricted mixes of shapes, colors and sizes.](./03-ranges.svg)

_Each run chooses its own mix of shapes and its own color and size ranges._

Now the individual images stick out a lot more. This one is mostly moons, this one has a reddish tint, and so on. These big decisions stand out, forcing the viewer to understand that something is different this time. Some of the big decisions are more subtle – sometimes the ranges picked are wide, instead of narrow – this still registers as a different textural feel, but is a bit more subtle.

## Discrete Distributions

Another way to make your decisions more distinct is to avoid continuous distributions (like picking a point from a random interval) and prefer discrete ones (like picking a value from a list of known values). A continuous distribution can produce a lot of different values, but that just forces the brain to generalise and understand the overall pattern. In other words, picking a truly random color is just one thing, “a random color”, while picking one of “red”, “green” or “blue” specifically is three things. Once again, less feels like more, perceptually.

Instead of color ranges, pick a palette and stick to it. Instead of a range, restrict to 2-4 values inside that.

![Eight generated images using distinct named palettes and size categories.](./04-discrete.svg)

_Discrete choices give each run a more recognizable palette and character._

## Feature Flags and Rare Variants

What can be more discrete than a yes/no choice? Feature flags are a special sort of randomness in the sense that they don’t just change some parameter, but they enable / disable specific logic that’s part of the generation. This can help them stand out – the brain is constantly searching for the rules and generalization of a generated piece, and will immediately notice the break.

Standing out so much is helpful for another idea, which is you make some features only occur infrequently, and others extremely rarely. This gives a work extra longevity – you may start to become familiar with the basic structure of the generator, but it’ll still hold out a few surprises to keep up entertainment. In fact, these behaviours are **more** suprising because they are so rare. We want to hold back some of the big guns, particularly.

In the following generator, I have designated quite a few special case, none of them occuring with frequency more than 10%. Some of them are special features (such as “no-collision”, which allows shapes to overlap), and others are just parameter choices that are distinct enough to stand apart. I’ve been careful that the really strange ones pretty rare – you must establish a rule before you break it.

![Eight generated scatterings, including a typical run and a rare variant where shapes can overlap.](./05-rare-variants.svg)

_Eight runs, including a typical run (top left) and a selected “no-collision” variant (second in the top row). These examples are chosen for comparison, not to show how often rare variants occur._

NB: As a rule of thumb, if you sum up the chance of appearance of each of your features flags, you get an indication of how often _something_ will happen. When they sum to 50%, you have a 40% chance of seeing at least one. If they sum to 100%, you have a 65% chance, and if they sum to 200% you have an 85% chance.

## Correlation

All the previous examples have chosen size, shape and color completely independently. Again, this is too much freedom. It’s extremely easy to see (or notice unconsiously) that independence, which allows the brain to simplify and understand the image. Instead, consider tying these things together sometimes.

This example generates 3 random shapes, and (mostly) reuses their properties for all subsequent shapes. The patterns are easily discernable, but still form a lot of distinctiveness.

![Eight scatterings with recurring combinations of shape, size and color.](./06-correlation.svg)

_Each run reuses three prototypes, tying shape, size and color together._

## Spatial Variation

I’ve focussed so far on making global changes to the generator, and the comparisons above show the variation between separate runs. On a website, you can explore more of that variation by clicking to regenerate. But frequently, procedural generation is used to make one big piece, not a series of smaller ones.

Exactly the same rules apply, but this time, you pick particular regions to make your “big decisions”, and blend between them. How to split into regions is probably best discussed another time, but voronoi or recursive subvidisions are two popular algorithms.

![A detail of one large field, with shape and color patterns changing gradually across neighboring regions.](./07-spatial-variation.svg)

_A detail from a single larger field: neighboring regions blend different choices of shapes, sizes and colors._

Don’t forget to vary the scale of variation as well, or make different choices at different scales. This is particularly common with music, where the high level structure (verse, chorus, bridge) intertwines with more local decisions (melodies, keys, phrases).

## Onwards

I’ve stuck with a pretty simple and abstract example, to better illustrate the techniques. But that has maybe made it a bit dry. In a sense, dealing with variation and interestingness is the key skill behind procedural generation, particular these days where much of the technical side can be smoothly handled by GenAI.

You can see examples of many of these techniques in [Watabou’s Cave Generator](https://www.boristhebrave.com/2023/11/19/how-does-cave-glade-generator-work/), where he explicitly uses “tags” to handle both feature flags, and discrete variants of continuous parameters. Or Frank Force’s own work: [Astronomic Comics](https://frankforce.com/astronomic-comics-generative-comic-books/) would be another of his devlogs where it talks about about variations and interest.

But I think the value is never higher than in proc gen for games. A good varied map will encourage exporation, and give memorable navigational markers for players. It’ll keep things interesting as the game is played for longer periods. And it’ll make the world seem more real.
