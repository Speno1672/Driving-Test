/*
  Show me, tell me - practice quiz: the question bank.

  Each question has:
    topic  - used for the "By topic" scores on the results screen
    short  - the title shown on the results screen
    q      - the question
    hint   - shown when Hint is tapped (it should not give the answer away)
    o      - 4 answers. The FIRST one is always the right one.
             The app shuffles them, so the order here does not matter to the player.

  Questions and right answers are based on GOV.UK guidance: "Car show me, tell me
  vehicle safety questions". Contains public sector information licensed under the
  Open Government Licence v3.0.
*/
window.TELL_ME_QUESTIONS = [
  {
    topic: "Brakes",
    short: "Brakes before a journey",
    q: "Tell me how you'd check that the brakes are working before starting a journey.",
    hint: "Think about what you'd notice in the first few metres of driving.",
    o: [
      "Brakes shouldn't feel spongy or slack. Test them as you set off. The car shouldn't pull to one side.",
      "Brakes shouldn't feel spongy or slack. Test them at 30 mph. Slight pulling to one side is normal.",
      "Press the pedal with the engine off. It should feel firm and the brake warning light should go out.",
      "Open the bonnet and check the brake fluid is between the high and low marks before you set off."
    ]
  },
  {
    topic: "Tyres",
    short: "Tyre pressures",
    q: "Tell me where you'd find the recommended tyre pressures for this car and how you'd check them.",
    hint: "Think about who sets the right pressure, and whether tyres read differently after driving.",
    o: [
      "In the manufacturer's guide. Use a reliable gauge when the tyres are cold, include the spare and refit the valve caps.",
      "In the manufacturer's guide. Use a reliable gauge after a short drive when the tyres are warm, and include the spare.",
      "On the tyre's sidewall. Use a reliable gauge when the tyres are cold, include the spare and refit the valve caps.",
      "In the manufacturer's guide. Use the reading on a garage air machine when the tyres are cold, but skip the spare."
    ]
  },
  {
    topic: "Head restraint",
    short: "Head restraint",
    q: "Tell me how you make sure your head restraint is correctly adjusted so it gives the best protection in a crash.",
    hint: "Two things matter: how high it is and how close it is.",
    o: [
      "The rigid part should be at least as high as your eyes or top of your ears, and as close to your head as is comfortable.",
      "The rigid part should be level with the back of your neck, and as close to your head as is comfortable.",
      "The rigid part should be at least as high as your eyes or top of your ears, with a hand's width gap behind your head.",
      "The top of the restraint should be level with your shoulders, so it supports your upper back in a crash."
    ]
  },
  {
    topic: "Tyres",
    short: "Tyre tread and condition",
    q: "Tell me how you'd check the tyres have enough tread depth and are in a safe condition to use on the road.",
    hint: "Think about the legal minimum depth, and that it has to be met all the way round.",
    o: [
      "No cuts or bulges, and at least 1.6mm of tread across the central three-quarters of the tyre, all the way round.",
      "No cuts or bulges, and at least 3mm of tread across the central three-quarters of the tyre, all the way round.",
      "No cuts or bulges, and at least 1.6mm of tread across the full width of the tyre, checked at one spot.",
      "No cuts or bulges, and at least 1mm of tread across the central half of the tyre, all the way round."
    ]
  },
  {
    topic: "Lights",
    short: "Headlights and tail lights",
    q: "Tell me how you'd check that the headlights and tail lights are working. You don't need to get out of the car.",
    hint: "A symbol on the dashboard can't tell you if a bulb has blown.",
    o: [
      "Operate the switch (turning on the ignition if needed), then explain you'd walk round the car to check.",
      "Operate the switch, then check the headlight symbol on the dashboard. If it's lit, every bulb is working.",
      "Operate the switch with the engine off, then check the front lights only, as the rear ones come on with them.",
      "Press the brake pedal (turning on the ignition if needed), then explain you'd walk round the car to check."
    ]
  },
  {
    topic: "Brakes",
    short: "Anti-lock brakes (ABS)",
    q: "Tell me how you'd know if there was a problem with your anti-lock braking system.",
    hint: "Your dashboard does the work here.",
    o: [
      "A warning light comes on if there's a fault with the anti-lock braking system.",
      "A warning light comes on if the brake fluid level drops below the low mark.",
      "The brake pedal vibrates when you press it gently, which shows there's a fault.",
      "The car pulls to one side when you brake, which shows there's a fault."
    ]
  },
  {
    topic: "Lights",
    short: "Indicators",
    q: "Tell me how you'd check the direction indicators are working. You don't need to get out of the car.",
    hint: "The same check works for most of the car's outside lights.",
    o: [
      "Operate the switch (turning on the ignition if needed), then explain you'd walk round the car to check.",
      "Operate the switch, then watch the arrows on the dashboard. If they flash, every bulb is working.",
      "Operate the switch, then listen to the clicking. If it's at a normal speed, every bulb is working.",
      "Turn on the hazard lights with the engine off, then explain you'd check the front indicators only."
    ]
  },
  {
    topic: "Lights",
    short: "Brake lights",
    q: "Tell me how you'd check the brake lights are working on this car.",
    hint: "Which control actually makes the brake lights come on?",
    o: [
      "Press the brake pedal, then use reflections in windows or doors, or ask someone to help.",
      "Press the brake pedal, then check that the brake warning light on the dashboard comes on.",
      "Switch on the sidelights, then use reflections in windows or doors, or ask someone to help.",
      "Pull the handbrake on, then use reflections in windows or doors, or ask someone to help."
    ]
  },
  {
    topic: "Power steering",
    short: "Power steering",
    q: "Tell me how you'd check the power-assisted steering is working before starting a journey.",
    hint: "Power steering only starts working once the engine is running.",
    o: [
      "Hold gentle pressure on the wheel while starting the engine. It should move slightly. Or turn it just after moving off.",
      "Hold gentle pressure on the wheel with the engine off. It should feel light. Or turn it fully while parked.",
      "Hold gentle pressure on the wheel while starting the engine. It should lock in place until you move off.",
      "Turn the wheel fully left and right before starting the engine. It should feel equally heavy both ways."
    ]
  },
  {
    topic: "Lights",
    short: "Rear fog lights",
    q: "Tell me how you'd switch on the rear fog lights and explain when you'd use them. You don't need to get out of the car.",
    hint: "Fog lights need other lights on first, and they're only for really poor visibility.",
    o: [
      "Turn on the dipped headlights, switch on the fog lights and check the warning light. Use them when you can't see more than 100 metres.",
      "Turn on the dipped headlights, switch on the fog lights and check the warning light. Use them when you can't see more than 500 metres.",
      "Turn on the sidelights, switch on the fog lights and check the warning light. Use them whenever it's raining or getting dark.",
      "Turn on the dipped headlights, switch on the fog lights and check the warning light. Use them whenever it's raining at night."
    ]
  },
  {
    topic: "Lights",
    short: "Main beam",
    q: "Tell me how you switch your headlights from dipped to main beam and explain how you'd know main beam is on.",
    hint: "You don't need to look outside the car.",
    o: [
      "Operate the switch (with the ignition or engine on if needed), then check the main beam warning light comes on.",
      "Operate the switch (with the ignition or engine on if needed), then check the green light on the dashboard comes on.",
      "Operate the switch (with the ignition or engine on if needed), then look for brighter light on a wall ahead.",
      "Flash the headlights with the stalk, then explain you'd walk round to the front of the car to look."
    ]
  },
  {
    topic: "Under the bonnet",
    short: "Engine oil",
    q: "Open the bonnet and tell me how you'd check that the engine has enough oil.",
    hint: "Too much oil can be a problem, just like too little.",
    o: [
      "Find the dipstick or oil level indicator and check the level is between the minimum and maximum marks.",
      "Find the dipstick or oil level indicator and check the level is at or just above the maximum mark.",
      "Find the header tank and check the level is between the minimum and maximum marks on its side.",
      "Find the dipstick or oil level indicator and check the oil looks clear rather than dark."
    ]
  },
  {
    topic: "Under the bonnet",
    short: "Engine coolant",
    q: "Open the bonnet and tell me how you'd check that the engine has enough coolant.",
    hint: "Coolant has its own tank, linked to the radiator.",
    o: [
      "Find the high and low marks on the header tank or radiator cap, and say how you'd top up to the right level.",
      "Find the dipstick, check the level is between the min and max marks, and say how you'd top up.",
      "Find the high and low marks on the brake fluid reservoir, and say how you'd top up to the right level.",
      "Find the high and low marks on the screenwash bottle, and say how you'd top up to the right level."
    ]
  },
  {
    topic: "Under the bonnet",
    short: "Brake fluid",
    q: "Open the bonnet and tell me how you'd check that you have a safe level of hydraulic brake fluid.",
    hint: "It has its own small reservoir with markings.",
    o: [
      "Find the brake fluid reservoir and check the level is between the high and low marks.",
      "Find the brake fluid reservoir and check the level is at or above the high mark.",
      "Find the header tank and check the level is between the high and low marks.",
      "Press the brake pedal hard and check the brake warning light stays off."
    ]
  }
];
