# Motion

Two kinds, with different rules.

## Motion that answers

Every interface needs this. It explains what just happened.

| What | Time |
|---|---|
| Press, hover | 100 to 150ms |
| Something changes state | 150 to 250ms |
| A panel or sheet | 250 to 400ms |

- React on press. Never make someone wait for an animation before they can act.
- Fast start, gentle stop, exits quicker than entrances. Save overshoot for things people throw.
- Things leave the way they came and grow from what opened them.
- Anything dragged follows the pointer, can be grabbed mid-move, and keeps its speed.

## Motion that performs

For sites whose look calls for it: scroll scenes, a product that turns, sections that open into each other, a page that reacts to the cursor.

- Choose one or two ideas and do them properly. The same fade on every section is the default nobody chose.
- It shows something: the product from another side, the scale of a place, how a thing works.
- Scroll still feels like scroll. Do not take over speed or direction.
- Describe how things move (weight, what leads, what follows, what stays planted) before picking a library. CSS is often enough. Use Three.js or GSAP when the idea needs it.
- Watch it: capture frames through the movement and check for jumps, sliding and overlaps.
- Keep it smooth on an ordinary phone. Animate transform and opacity, pause what is off screen, and show a still picture while heavy scenes load.

## Always

The page is complete with no script and no motion. With reduced motion on, big movement becomes a short fade, loops stop, and feedback stays. Anything that moves on its own for more than five seconds can be paused.
