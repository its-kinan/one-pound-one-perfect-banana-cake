import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `THE FIVE-POUND BANANA CAKE
Flour 1 lb (454 g), butter 1 lb (454 g), sugar 1 lb (454 g), eggs 1 lb (454 g, 8 medium), very ripe bananas 1 lb (454 g, 4 peeled). Oven 180C/350F. Grease a 23 cm round tin and line it.
1. Cream butter and sugar 5 min until pale and airy. 2. Beat in eggs one by one. 3. Mash in the bananas with 1 tsp vanilla. 4. Fold in the flour in two lots, stopping as soon as no flour streaks remain. 5. Bake 55-60 min; done when the top is golden, the cake has shrunk from the tin, and a skewer comes out clean. Slices are damp and golden, smelling of caramelised banana.
Variations: fold in 100 g dark chocolate chunks; make it spiced with 1 tsp mixed spice and 50 g chopped dates.
Tips: bananas need black spots to taste of banana at all; a light fold keeps the crumb soft and the rise even; cool in the tin 10 min, then on a wire rack, so steam does not make it soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
