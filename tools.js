// Milwaukee tools and typical US retail prices (tool only unless it says Kit).
// avg = typical everyday shelf price; lo/hi = range commonly seen (sales to full price).
// Compiled Dec 6, 2026 from common retailer prices plus spot checks. Estimates, not live prices.
window.PRICES_UPDATED = "Dec 6, 2026";
window.TOOLS = [
// [model, name, line, category, avg, lo, hi]
["2904-20","M18 FUEL 1/2\" Hammer Drill/Driver","M18","Drills & drivers",199,149,229],
["2903-20","M18 FUEL 1/2\" Drill/Driver","M18","Drills & drivers",179,139,199],
["2801-20","M18 Compact Brushless 1/2\" Drill/Driver","M18","Drills & drivers",99,79,119],
["3601-20","M18 Compact Brushless 1/2\" Drill/Driver (new)","M18","Drills & drivers",89,69,109],
["2615-20","M18 3/8\" Right Angle Drill/Driver","M18","Drills & drivers",129,99,149],
["2870-20","M18 FUEL Drywall Screw Gun","M18","Drills & drivers",199,169,219],
["3404-20","M12 FUEL 1/2\" Hammer Drill/Driver","M12","Drills & drivers",139,99,159],
["3403-20","M12 FUEL 1/2\" Drill/Driver","M12","Drills & drivers",129,99,149],
["2505-20","M12 FUEL INSTALLATION Drill/Driver","M12","Drills & drivers",179,149,199],
["2401-20","M12 1/4\" Hex Screwdriver","M12","Drills & drivers",89,69,99],

["2953-20","M18 FUEL 1/4\" Hex Impact Driver","M18","Impact drivers & wrenches",149,129,179],
["2760-20","M18 FUEL SURGE 1/4\" Hex Hydraulic Driver","M18","Impact drivers & wrenches",179,149,199],
["2850-20","M18 Brushless 1/4\" Hex Impact Driver","M18","Impact drivers & wrenches",99,79,119],
["2967-20","M18 FUEL 1/2\" High Torque Impact Wrench w/ Friction Ring","M18","Impact drivers & wrenches",349,299,379],
["2767-20","M18 FUEL 1/2\" High Torque Impact Wrench (Gen 2)","M18","Impact drivers & wrenches",299,249,329],
["2962-20","M18 FUEL 1/2\" Mid-Torque Impact Wrench w/ Friction Ring","M18","Impact drivers & wrenches",279,229,299],
["2960-20","M18 FUEL 3/8\" Mid-Torque Impact Wrench w/ Friction Ring","M18","Impact drivers & wrenches",279,229,299],
["3453-20","M12 FUEL 1/4\" Hex Impact Driver","M12","Impact drivers & wrenches",129,99,149],
["2562-20","M12 FUEL Stubby 3/8\" Impact Wrench","M12","Impact drivers & wrenches",219,179,239],
["2563-20","M12 FUEL Stubby 1/2\" Impact Wrench","M12","Impact drivers & wrenches",219,179,239],

["2821-20","M18 FUEL SAWZALL Reciprocating Saw","M18","Saws",249,199,279],
["2722-20","M18 FUEL SUPER SAWZALL","M18","Saws",299,249,329],
["2719-20","M18 FUEL HACKZALL","M18","Saws",199,169,229],
["2625-20","M18 HACKZALL (brushed)","M18","Saws",129,99,149],
["2732-20","M18 FUEL 7-1/4\" Circular Saw","M18","Saws",249,199,279],
["2830-20","M18 FUEL Rear Handle 7-1/4\" Circular Saw","M18","Saws",299,249,329],
["2730-20","M18 FUEL 6-1/2\" Circular Saw","M18","Saws",199,169,229],
["2737-20","M18 FUEL D-Handle Jig Saw","M18","Saws",229,199,249],
["2737B-20","M18 FUEL Barrel Grip Jig Saw","M18","Saws",229,199,249],
["2734-20","M18 FUEL 10\" Dual Bevel Sliding Miter Saw","M18","Saws",649,549,699],
["2739-20","M18 FUEL 12\" Dual Bevel Sliding Miter Saw w/ ONE-KEY","M18","Saws",849,749,899],
["2736-20","M18 FUEL 8-1/4\" Table Saw w/ ONE-KEY","M18","Saws",549,499,599],
["2829-20","M18 FUEL Compact Band Saw","M18","Saws",349,299,379],
["2929-20","M18 FUEL Deep Cut Band Saw","M18","Saws",379,279,429],
["2520-20","M12 FUEL HACKZALL","M12","Saws",149,129,169],
["2420-20","M12 HACKZALL (brushed)","M12","Saws",99,79,119],
["2530-20","M12 FUEL 5-3/8\" Circular Saw","M12","Saws",169,139,189],
["2529-20","M12 FUEL Compact Band Saw","M12","Saws",249,199,269],

["2880-20","M18 FUEL 4-1/2\"/5\" Braking Grinder, Paddle No-Lock","M18","Grinders & cutting",229,199,249],
["3670-20","M18 FUEL 4-1/2\"-6\" Braking Grinder, Paddle","M18","Grinders & cutting",299,279,329],
["2785-20","M18 FUEL 7\"/9\" Large Angle Grinder","M18","Grinders & cutting",399,349,429],
["2522-20","M12 FUEL 3\" Compact Cut Off Tool","M12","Grinders & cutting",149,129,169],
["2486-20","M12 FUEL 1/4\" Straight Die Grinder","M12","Grinders & cutting",199,169,219],
["3485-20","M12 FUEL 1/4\" Right Angle Die Grinder","M12","Grinders & cutting",199,169,219],
["2526-20","M12 FUEL Oscillating Multi-Tool","M12","Grinders & cutting",169,139,189],
["2426-20","M12 Oscillating Multi-Tool (brushed)","M12","Grinders & cutting",99,79,119],

["2912-20","M18 FUEL 1\" SDS Plus Rotary Hammer","M18","Rotary hammers",429,379,449],
["2648-20","M18 5\" Random Orbit Sander","M18","Woodworking",129,99,149],
["2723-20","M18 FUEL Compact Router","M18","Woodworking",229,199,249],

["2744-20","M18 FUEL 21° Framing Nailer","M18","Nailers & staplers",429,379,449],
["2745-20","M18 FUEL 30° Framing Nailer","M18","Nailers & staplers",429,379,449],
["2746-20","M18 FUEL 18 Ga Brad Nailer","M18","Nailers & staplers",249,219,279],
["2741-20","M18 FUEL 16 Ga Straight Finish Nailer","M18","Nailers & staplers",299,249,329],
["2540-20","M12 23 Ga Pin Nailer","M12","Nailers & staplers",159,129,179],
["2447-20","M12 3/8\" Crown Stapler","M12","Nailers & staplers",139,119,159],

["2567-20","M12 FUEL 3/8\" High Speed Ratchet","M12","Automotive",199,169,219],
["2557-20","M12 FUEL 3/8\" Ratchet","M12","Automotive",149,129,169],
["2462-20","M12 3/8\" Ratchet (brushed)","M12","Automotive",109,89,129],
["3050-20","M12 FUEL INSIDER Extended Reach Box Ratchet","M12","Automotive",249,219,279],
["2646-20","M18 2-Speed Grease Gun","M18","Automotive",259,229,279],
["2848-20","M18 Inflator","M18","Automotive",149,129,159],
["2475-20","M12 Compact Inflator","M12","Automotive",129,99,139],
["2840-20","M18 FUEL 2 Gallon Compact Quiet Compressor","M18","Automotive",379,329,399],

["2470-20","M12 PVC Shear","M12","Plumbing & electrical",129,109,149],
["2471-20","M12 Copper Tubing Cutter","M12","Plumbing & electrical",139,119,159],

["0880-20","M18 2 Gallon Wet/Dry Vacuum","M18","Vacuums & blowers",149,129,159],
["0850-20","M12 Compact Vacuum","M12","Vacuums & blowers",79,59,89],
["0852-20","M12 Compact Spot Blower","M12","Vacuums & blowers",99,79,109],

["2724-20","M18 FUEL Blower","M18","Outdoor",179,149,199],
["2825-20ST","M18 FUEL String Trimmer w/ QUIK-LOK","M18","Outdoor",249,219,279],
["2727-20","M18 FUEL 16\" Chainsaw","M18","Outdoor",399,349,449],
["3004-20","M18 FUEL HATCHET 8\" Pruning Saw","M18","Outdoor",279,249,299],
["2823-22HD","M18 FUEL 21\" Self-Propelled Mower Kit","M18","Outdoor",899,799,999],

["2366-20","M18 ROVER Dual Power Flood Light","M18","Lights & radios",179,149,199],
["2131-20","M18 ROCKET Dual Power Tower Light","M18","Lights & radios",349,299,379],
["2950-20","M18 PACKOUT Radio + Charger","M18","Lights & radios",279,249,299],

["48-11-1850","M18 REDLITHIUM XC5.0 Battery","M18","Batteries & chargers",159,129,179],
["48-11-1862","M18 REDLITHIUM HIGH OUTPUT XC6.0 Battery","M18","Batteries & chargers",199,169,219],
["48-11-1881","M18 REDLITHIUM FORGE XC8.0 Battery","M18","Batteries & chargers",299,249,349],
["48-59-1802","M18 Dual Bay Rapid Charger","M18","Batteries & chargers",109,99,129],
["48-11-2412","M12 REDLITHIUM XC3.0 Battery 2-Pack","M12","Batteries & chargers",119,99,129],
["48-11-2450","M12 REDLITHIUM HIGH OUTPUT XC5.0 Battery","M12","Batteries & chargers",119,99,129],

["3697-22","M18 FUEL 2-Tool Combo Kit (drill + impact)","M18","Combo kits",299,199,349],
["3497-22","M12 FUEL 2-Tool Combo Kit (drill + impact)","M12","Combo kits",249,199,279]
].map(([model,name,line,cat,avg,lo,hi])=>({model,name,line,cat,avg,lo,hi}));
