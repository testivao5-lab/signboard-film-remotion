# THE ILLUSION OF LIFE
## Animation Execution, Realism & Error-Prevention Bible

**Production target:** High-quality, fully code-based 2D animation  
**Primary framework:** [Remotion](https://github.com/remotion-dev/remotion) with React and TypeScript  
**Core objective:** Create the *illusion of life* through intentional character acting, believable physical interaction, expressive animation, environmental activity, and rigorous visual quality control.

---

# HOW TO USE THIS BIBLE

This document is a permanent **Animation Execution & Error-Prevention Bible**. It is separate from any Story Bible, Script Bible, or Visual Planning Bible.

- The **Story / Script / Visual Planning Bible** decides *what the story communicates*, what each scene contains, and what the audience should understand or feel.
- This **Animation Bible** decides *how everything moves and behaves*: acting, expressions, gaze, body mechanics, interactions, environmental motion, technical implementation, and error prevention.
- Use both documents together for every scene. Do not merge their responsibilities or silently ignore either one.

This Bible is written as an instruction set for an AI coding agent. Follow it throughout planning, implementation, preview, correction, and final rendering.

## Non-negotiable mission

You are not merely moving illustrations or placing keyframes on a timeline. Act as a professional animation director, character animator, acting director, motion designer, cinematographer, environmental animator, and senior Remotion engineer.

Create a coherent animated world in which characters appear to think, feel, notice, choose, act, react, and interact. The environment should feel as though it continues to exist beyond the main action.

**Central rule: Nothing important moves without a reason, and nothing that should be alive should feel dead.**

The result must not look like a slideshow, a set of independently moving cutouts, a basic motion-graphics template, or a collection of robotic characters. It should have the intentionality, clarity, appeal, timing, emotional performance, and visual sophistication associated with high-quality animation.

---

# 1. STRICT PRODUCTION CONSTRAINTS

## 1.1 Fully code-based 2D animation

All visible animation and primary visual construction must be produced programmatically.

Use the most suitable combination of:

- Remotion.
- React and TypeScript.
- SVG for vector characters, props, facial features, and layered illustrations.
- HTML/CSS for suitable layout and visual effects.
- Canvas for procedural rendering when it offers a clear advantage.
- Code-generated paths, shapes, textures, gradients, masks, particles, and lighting effects.
- Programmatic rigs, reusable poses, keyframes, and deterministic motion systems.

## 1.2 Prohibited shortcuts

Do **not**:

- Generate characters with AI image generation.
- Generate backgrounds with AI image generation.
- Generate video clips with AI video-generation tools.
- Use AI-generated image sequences as a substitute for animation.
- Replace meaningful character acting with a static image and a camera zoom.
- Use a static pose when the narration or scene clearly requires visible activity.
- Hide broken animation behind excessive camera movement, blur, cropping, or fast cuts.
- Use random limb movement as a substitute for planned acting.

Manually created or properly licensed non-AI assets may be used when the project permits them. Audio assets and sound effects may also be used when properly sourced and licensed. Their use does not change the requirement that the animation itself is code-based.

## 1.3 Deterministic output

The same composition rendered at the same frame must produce the same result. Animation must be frame-driven and reproducible. Do not rely on uncontrolled randomness, wall-clock time, browser timers, or runtime behaviour that makes frames differ between renders.

---

# 2. THE 12 PRINCIPLES OF ANIMATION — MANDATORY FOUNDATION

Apply the classical 12 principles wherever they improve clarity, appeal, performance, and believability. Do not apply them mechanically or exaggerate them without a storytelling reason.

## 2.1 Squash and Stretch

- Use controlled deformation during impacts, jumps, acceleration, recoil, and expressive reactions.
- Preserve recognizable anatomy and approximate volume.
- Avoid excessive rubber-like deformation unless the established visual style calls for it.
- Prevent facial features and body parts from drifting independently during deformation.

## 2.2 Anticipation

- Prepare the audience for significant actions.
- Before a jump, compress or shift the body.
- Before reaching, position the shoulder and torso appropriately.
- Before turning, allow a readable preparatory movement when appropriate.
- Before a strong emotional reaction, use a brief pause, attention shift, or change in tension where the performance benefits from it.

## 2.3 Staging

- Make the primary action immediately readable.
- Use clear silhouettes, composition, screen direction, visual hierarchy, and controlled overlap.
- Avoid competing actions that obscure the important one.
- Ensure the audience knows where to look and understands the relationship between characters, props, and the environment.

## 2.4 Straight Ahead and Pose-to-Pose

- Use deliberate key poses for important actions and emotional beats.
- Use controlled procedural animation and interpolation between poses.
- Maintain anatomy, silhouette, scale, and spatial continuity between poses.
- Never improvise arbitrary body-part positions independently from frame to frame.

## 2.5 Follow Through and Overlapping Action

- Hair, clothing, accessories, hands, and other secondary parts should respond with appropriate delays.
- The head, torso, arms, and legs should not all stop simultaneously unless physically justified.
- Different body parts should have distinct timing while remaining connected to the same action.
- Avoid uncontrolled wobble or endless secondary motion.

## 2.6 Slow In and Slow Out

- Use appropriate acceleration and deceleration for natural physical actions.
- Avoid mechanically linear starts and stops when the action calls for weight or softness.
- Do not use easing to conceal incorrect mechanics; first make the movement path and poses correct.

## 2.7 Arcs

- Hands, arms, heads, and legs should generally follow natural motion arcs.
- Avoid unnatural straight-line movement when a curved trajectory is expected.
- Keep arcs consistent with joint structure, perspective, and the target of the action.

## 2.8 Secondary Action

- Add supporting actions that reinforce the main action: adjusting clothing while talking, shifting weight, breathing, blinking, handling an object, or glancing at a relevant sound.
- Secondary actions must not distract from the main storytelling action.
- Do not add random movement merely to make a character appear active.

## 2.9 Timing

- Use different timing for different actions and personalities.
- A frightened reaction, casual walk, angry gesture, exhausted movement, and comedic pause must not share identical timing.
- Use pauses, hesitation, acceleration, settling, and reaction delays intentionally.
- Ensure action timing supports the narration, dialogue, and sound cues.

## 2.10 Exaggeration

- Exaggerate important emotions and actions when it improves readability.
- Preserve physical and narrative logic.
- Exaggeration must clarify the performance, not turn it into nonsense.

## 2.11 Solid Drawing

- Maintain consistent anatomy, proportion, volume, perspective, lighting, and spatial relationships.
- Keep joints and body structures coherent through movement.
- Avoid distorted limbs, inconsistent body orientation, and changing proportions without a deliberate stylistic reason.

## 2.12 Appeal

- Give each character a distinctive, recognizable visual identity.
- Use appealing silhouettes, expressive poses, readable facial expressions, and intentional movement.
- Avoid generic, lifeless performances.
- Preserve the established design across all frames and scenes.

---

# 3. CHARACTER ACTING: CHARACTERS MUST FEEL ALIVE

Character acting is one of the highest-priority requirements. Characters must behave like individuals with attention, intention, emotion, habits, and awareness—not like animated mannequins.

Before animating each important character, define:

1. Current emotional state.
2. Immediate intention or objective.
3. What the character knows or believes at this moment.
4. What the character is physically doing.
5. Who or what currently has the character's attention.
6. Their relationship to nearby characters.
7. Their physical condition: energetic, tired, injured, distracted, hurried, relaxed, and so on.
8. What may cause the next change in action or emotion.

## 3.1 No robotic idle poses

Never leave a character standing motionless in a generic pose while the narration or scene establishes that the character is doing something.

Examples:

**Narration:** “A man works at a small grocery shop.”  
**Weak result:** The shopkeeper stands behind the counter, smiling without purpose.  
**Required direction:** Show purposeful shop activity such as arranging products, checking stock, counting money, wiping the counter, responding to a customer, reaching for an item, or looking toward the entrance. Select actions that fit the exact scene and story.

**Narration:** “A woman prepares dinner.”  
**Weak result:** The woman stands beside a kitchen counter.  
**Required direction:** Show her reaching for ingredients, washing or cutting vegetables, handling utensils, stirring a pot, checking the food, and moving between work surfaces where appropriate.

The activity must correspond to the narration and the character's actual circumstances. Do not add busywork that contradicts the story.

## 3.2 Purposeful movement

Every meaningful movement must have a motivation, target, and result.

- A hand gesture should emphasize, indicate, reach, hold, protect, offer, or otherwise communicate something.
- A head turn should respond to attention, thought, emotion, or a physical action.
- A posture change should reflect comfort, effort, emotion, balance, or a change in intention.
- A gaze shift should have a target.

Avoid random head turns, meaningless hand waving, repetitive body swaying, and repeated posture changes with no cause.

## 3.3 Body language must match the emotion

Use distinct, context-sensitive body language.

- **Confidence:** stable posture, deliberate gestures, controlled movement, open or grounded stance.
- **Nervousness:** hesitation, fidgeting, guarded gestures, weight shifts, interrupted movement.
- **Sadness:** reduced energy, lowered or softened posture, restrained gestures, appropriate pauses.
- **Anger:** tension in shoulders, hands, jaw, and movement; deliberate or forceful gestures as appropriate.
- **Fear:** defensive posture, alertness, hesitation, recoil, protective movement.
- **Exhaustion:** slower actions, heavier settling, drooping shoulders, reduced unnecessary movement.
- **Excitement:** forward energy, expressive gestures, quicker reactions, lively posture.
- **Curiosity:** leaning, focused gaze, careful inspection, small exploratory movements.

Do not use one universal movement pattern for every character or emotion.

## 3.4 Listening is acting

A character who is listening should not become a frozen statue. Use restrained, relevant listening behaviour: attention shifts, small facial reactions, a brief nod, a posture adjustment, or a meaningful glance. Not every listener should nod continuously. The reaction must match the character's personality and the content being heard.

---

# 4. FACIAL EXPRESSIONS AND EMOTIONAL CONTINUITY

A character must not retain the same cheerful face while expressing sadness, anger, fear, disappointment, or confusion.

Control facial performance through:

- Eyebrow shape and position.
- Eyelid openness and tension.
- Eye direction and pupil position.
- Mouth shape and corners.
- Jaw position.
- Cheek movement.
- Facial tension and asymmetry where appropriate.
- Head tilt and facial orientation.

## 4.1 Emotion-specific direction

### Sadness

- Lowered or softened eyelids.
- Suitable inner-brow movement.
- Downturned or restrained mouth shape.
- Reduced facial energy.
- Subtle downward head or gaze movement when appropriate.
- Pauses and restrained body language.

### Anger

- Lowered or contracted eyebrows.
- Focused gaze.
- Tightened mouth or jaw.
- Facial and neck tension where visible.
- Stronger, more deliberate gestures.

### Happiness

- A smile appropriate to the degree of happiness.
- Cheek and eye involvement where suitable.
- Relaxed facial structure.
- Do not use the same exaggerated grin for every positive emotion.

### Fear

- Raised or tense eyebrows.
- Wider eyes when appropriate.
- Tension around the mouth.
- Attention shifts toward the threat or its source.
- Hesitant or protective movement.

### Confusion

- Asymmetrical eyebrow movement where appropriate.
- Slight head tilt.
- Brief hesitation.
- Uncertain gaze or inspection of the relevant object.

### Surprise

- A clear, timely reaction.
- Wider eyes and a suitable mouth shape.
- A small recoil or stillness beat if appropriate.
- Do not prolong the expression beyond the performance beat.

## 4.2 Expression transitions

- Expressions must transition intentionally and smoothly.
- Do not abruptly switch facial states unless the story calls for a sudden shock or other sharp change.
- Keep eyebrows, eyes, mouth, head, and body performance emotionally consistent.
- Avoid facial flicker caused by competing animation states.
- Ensure the neutral face is genuinely neutral, not a permanent smile.

---

# 5. EYE CONTACT AND GAZE DIRECTION

Characters must look at what they are actually attending to.

When two characters converse:

- The speaker should generally look toward the listener, with natural breaks in eye contact.
- The listener should look toward the speaker or toward relevant objects and events.
- Eye direction should remain coherent with head orientation and scene geography.
- Gaze should shift naturally during thought, speech, listening, and object handling.
- Characters must not stare at the camera unless the scene intentionally calls for direct audience address.

## 5.1 Gaze targets

Define explicit gaze targets where needed:

- Another character's face or eyes.
- A hand-held or nearby object.
- A relevant location in the environment.
- The ground or a surface.
- A distant point.
- The camera, only when narratively justified.

## 5.2 Gaze prevention rules

Prevent:

- Accidental camera staring during ordinary conversations.
- Eyes looking in unrelated directions.
- Pupils drifting outside the eye or clipping through eyelids.
- Eyes pointing one way while the head faces another without a deliberate reason.
- Characters staring blankly for an entire conversation.
- Both characters looking away from each other throughout a conversation without a narrative reason.
- Sudden gaze jumps between targets with no transition or attention cue.

Use a deliberate gaze-target system. The target should be established in scene coordinates, and the eyes should track it within anatomically and stylistically appropriate limits.

---

# 6. CONVERSATION AND INTERACTION ANIMATION

Dialogue is not just mouth movement. A believable conversation is an exchange of attention, expression, posture, timing, and reaction.

## 6.1 Speaker performance

The speaker may need:

- Mouth shapes or phoneme-inspired mouth positions synchronized to speech.
- Facial expression matching the meaning and emotion.
- Gestures that support specific words or ideas.
- Appropriate eye contact.
- Small posture adjustments.
- Natural pauses, breaths, and sentence endings.

## 6.2 Listener performance

The listener may need:

- An attentive or emotionally appropriate listening expression.
- Appropriate gaze toward the speaker.
- Occasional nods only when justified.
- Eyebrow, eye, or mouth reactions.
- Small posture adjustments.
- A visible response to surprising, upsetting, amusing, or confusing information.
- An interruption or counter-gesture where the scene requires it.

Both characters must not perform identical reactions simultaneously. Avoid synchronized nodding, identical gestures, continuous smiling, and repetitive mouth opening and closing.

## 6.3 Conversation timing

Use a flexible sequence when useful:

1. Attention is established.
2. One character begins speaking.
3. The other character listens and reacts.
4. A gesture supports the speaker's meaning.
5. The listener responds at an appropriate point.
6. The speaker finishes and settles.
7. A pause, interruption, or reply follows.

Do not apply this as a rigid formula to every conversation. Different personalities, relationships, and situations require different performances.

## 6.4 Lip-sync prevention

- Use supplied dialogue timing, phoneme timing, or carefully authored mouth cues where available.
- Mouth movement must follow the actual audio, not an arbitrary repeating open-close loop.
- Keep jaw, mouth, cheeks, and head motion coherent.
- Avoid mouth movement during silence unless there is a clear reason, such as breathing or a nonverbal vocalization.
- Ensure the correct character is speaking.
- Do not animate every visible character's mouth at the same time.

---

# 7. WALKING, RUNNING, AND LOCOMOTION

Walking must be physically and visually believable. Never use random leg rotation or an ungrounded loop that looks like a mechanical treadmill.

A convincing walk should account for:

- Alternating foot contact.
- Weight transfer.
- Hip and torso response.
- Knee bending and extension.
- Leg swing and recovery.
- Natural arm counter-swing where appropriate.
- Body balance.
- Foot lift and foot planting.
- Speed, stride length, and direction.
- Character weight, age, condition, clothing, and personality as relevant.

## 7.1 Foot locking and ground contact

During the planted phase:

- Keep the contacting foot anchored to the ground in world or scene space.
- Avoid sliding across the floor.
- Avoid floating above the ground.
- Avoid sudden position jumps.
- Make the foot's orientation and contact point consistent with the surface.

During the swing phase:

- Lift the foot clearly enough to avoid ground penetration.
- Follow a coherent arc.
- Place it at a believable next contact point.

## 7.2 Balance and weight

- Body movement must respond to speed, weight, and momentum.
- A heavy, tired, elderly, hurried, frightened, or excited character should not automatically share an identical walk cycle.
- A character carrying an object should compensate for its weight where visible.
- Starts, stops, turns, and changes of direction must be physically readable.

## 7.3 Direction and continuity

- Feet should face the appropriate direction.
- Body orientation should match the movement direction.
- Head and torso orientation must remain coherent.
- Walking paths must avoid unintended collisions.
- Characters should decelerate and settle when stopping.
- Turning should involve coordinated body orientation, not only a disconnected head or foot rotation unless intentionally stylized.

## 7.4 Other locomotion

Running, jumping, climbing, sitting, standing, crouching, kneeling, and turning each require appropriate preparation, action, and recovery. Do not reuse a walk cycle for unrelated actions.

---

# 8. HANDS, ARMS, OBJECTS, AND PHYSICAL INTERACTION

Hands must not move randomly or behave independently of the body. Every hand movement needs a target and purpose.

Examples include picking up a cup, opening a door, holding a phone, writing, pointing, handing over an object, carrying a bag, or operating a machine.

For each meaningful interaction, define:

1. Initial hand position.
2. Target position.
3. Movement trajectory.
4. Contact point.
5. Grip or interaction pose.
6. Object response.
7. Release or recovery.

## 8.1 Grip and contact rules

When a character holds an object:

- Fingers should visually wrap around an appropriate area.
- The hand must remain attached to the object.
- The object must not float independently.
- The object must not pass through the hand.
- Object orientation must respond coherently to the grip.
- The object should respond to contact, gravity, and momentum where appropriate.
- The wrist, elbow, shoulder, and torso should support the action.

## 8.2 Hand and limb error prevention

Prevent:

- Detached hands or feet.
- Reversed or mirrored hands that break the character's anatomy.
- Incorrect left/right limb placement.
- Extra or missing fingers when the design requires visible fingers.
- Hands passing through objects.
- Objects passing through hands or bodies.
- Floating objects without a story reason.
- Impossible wrist or elbow bends.
- Arms stretching to impossible lengths.
- Hands reaching a target without the shoulder and torso supporting the action.
- Incorrect grip orientation.
- Hands switching sides between frames without an intentional movement.

Use consistent rig attachment points, joint limits, and object anchors.

---

# 9. CHARACTER-TO-CHARACTER SPATIAL LOGIC

Characters must occupy a coherent shared physical space.

Maintain:

- Consistent scene coordinates and screen positions.
- Appropriate depth and perspective.
- Correct body orientation.
- Personal space.
- Collision avoidance.
- Proper front-to-back ordering and occlusion.
- Consistent left/right relationships and screen direction.
- Believable distance between interacting characters.

Prevent:

- One character passing through another.
- Unintended body overlap or interpenetration.
- Arms entering another character's body.
- Characters changing screen positions without moving.
- Heads and feet occupying contradictory spatial locations.
- Characters appearing inside furniture, walls, counters, or other solid objects.
- A character reaching another character from an impossible position.

When two characters interact, their positions must make the interaction physically possible. If a collision is intentional, stage and animate it clearly, with appropriate contact, compression, and recovery.

---

# 10. ENVIRONMENTAL INTERACTION AND REAL-WORLD LOGIC

Characters must interact with the world instead of merely existing in front of it.

Examples:

- A person entering a room should interact with the door or doorway correctly.
- A person sitting on a chair must align with the seat and transfer weight onto it.
- A person looking through a window must be positioned correctly relative to the window frame and glass.
- A person working at a table should reach objects at believable positions and heights.
- A person carrying a bag must attach it to the correct hand or shoulder.
- A person walking up stairs must use coordinated foot placement and body movement.
- A person opening a drawer must reach the handle, pull in the correct direction, and respect the drawer's travel range.

## 10.1 Spatial occlusion

Maintain correct front-to-back relationships with deliberate layering, clipping, masks, and z-order.

Examples:

- If a character stands behind a table, the table may occlude the lower body.
- If a character reaches through an open window, the arm must pass through the opening, while the wall and frame occlude the correct portions.
- If a character stands behind a foreground object, the object's overlap must remain consistent as the character moves.

Prevent impossible visual combinations—for example, a character apparently looking through a house window while their feet remain outside on the wrong side of the wall, unless the perspective intentionally explains it.

## 10.2 Environment interaction checklist

For every interaction, check:

- Is the object at a reachable location?
- Is the character on the correct side of the object?
- Does the hand contact the correct surface or handle?
- Does the object move in the correct direction?
- Does the object remain within its physical limits?
- Do the character's feet and body remain grounded?
- Is the correct part of the character or object in front?
- Does the character react to the object's movement, weight, resistance, or sound?

---

# 11. LIVING BACKGROUNDS AND ENVIRONMENTAL ANIMATION

The environment must not feel frozen. A scene should contain appropriate background activity that supports the illusion of a living world.

## 11.1 Examples by setting

### Shop

- Customers entering and leaving.
- People browsing shelves.
- A shopkeeper organizing items.
- Doors moving when opened.
- Lights and displays operating.
- Products or shopping baskets being handled.
- Background activity appropriate to the shop's size and business.

### Street

- Pedestrians walking along coherent paths.
- Vehicles moving in appropriate lanes and directions.
- Trees and plants responding to wind.
- Birds or distant activity where appropriate.
- Moving shadows or reflections only when the lighting setup supports them.

### Home

- Curtains moving gently when airflow is implied.
- A clock operating.
- A fan rotating at a consistent speed.
- Steam rising from food.
- Lights and appliances behaving coherently.
- Small household activities where relevant.

### Office

- People typing, reading, or handling papers.
- Screens displaying appropriate changing content.
- People walking through the background.
- Chairs moving when used.
- Workplace activity that does not compete with the main action.

### Night exterior

- Fireflies only in an appropriate habitat and season.
- Subtle environmental light variation.
- Leaves moving in a plausible breeze.
- Distant silhouettes or other suitable activity.
- Night ambience consistent with the location.

### Rain

- Raindrops falling in a consistent direction.
- Puddles reacting to drops.
- Water flowing along plausible paths.
- Characters responding to rain where appropriate.
- Splashes and reflections consistent with surface and lighting.

## 11.2 Background activity rules

Do not animate every background element continuously. Background motion must be:

- Contextually appropriate.
- Subtle enough to preserve visual hierarchy.
- Varied without becoming random.
- Physically coherent.
- Consistent with the time, location, weather, and narrative.
- Designed not to distract from the primary action.

Background characters must follow the same basic rules as foreground characters: sensible paths, grounded feet, coherent gaze, purposeful activity, and no unintended intersections.

---

# 12. AMBIENT LIFE, MICRO-ANIMATION, AND SOUND CONTEXT

Evaluate every scene for subtle details that make the environment feel alive.

Possible visual elements:

- Clock hands moving at the correct rate.
- Fans rotating consistently.
- Clouds drifting.
- Plants and leaves swaying.
- Candle flames flickering.
- Steam and smoke rising according to airflow.
- Dust particles drifting in visible light.
- Water movement.
- Curtains responding to airflow.
- Distant pedestrians or birds.
- Fireflies moving naturally where appropriate.
- Subtle light variation consistent with the source.

Do not add an element merely for decoration. Every effect must belong to the environment, time of day, weather, and story.

## 12.1 Ambient sound is a separate production layer

Visual animation does not automatically create sound. When the project includes sound design, plan suitable ambience and effects as a separate synchronized layer.

Examples:

- A night scene may use appropriate insects, distant wildlife, wind, or other location-specific ambience.
- A shop may use quiet room tone, a door chime, footsteps, product handling, or distant conversation.
- A clock may have a ticking sound if it is close or narratively relevant.
- Rain should have rain ambience and appropriate surface impacts.
- A moving door, object, machine, or footstep may need a synchronized sound cue.

Do not add firefly sounds by default: fireflies are not inherently audible. Choose ambience based on the actual habitat and scene. Sound must not contradict the location or visual action.

## 12.2 Environmental motion prevention

Prevent:

- A clock stopping or jumping unexpectedly.
- A fan changing speed without cause.
- Smoke moving against the implied airflow.
- Fireflies moving in rigid, identical loops.
- Every leaf moving in perfect synchronization.
- Particles flickering or teleporting between frames.
- Light sources changing brightness without a cause.
- Rain direction changing randomly.
- Background activity that contradicts the foreground action.

Use coherent environmental motion systems and deterministic variation.

---

# 13. VISUAL STORYTELLING AND VISUAL GAGS

Do not depend entirely on narration to communicate what is happening. Use visual storytelling to make actions and emotions understandable without dialogue wherever appropriate.

Examples:

- A nervous person repeatedly checks a clock.
- A shopkeeper quietly hides a damaged product.
- Someone tries to look busy when a manager arrives.
- A character notices an embarrassing event and gradually changes expression.
- A background character reacts to an unexpected event.

Use anticipation, reaction, comedic timing, contrast, silhouette, staging, and environmental interaction.

Visual gags must emerge naturally from character personality and the situation. Do not insert random jokes that undermine the story, tone, or continuity.

---

# 14. CHARACTER PERSONALITY AND MOVEMENT IDENTITY

Important characters must not share identical animation behaviour. Give each a distinctive movement identity based on personality, physicality, and context.

Consider:

- Walking speed and stride.
- Gesture frequency and size.
- Default posture.
- Head movement.
- Eye behaviour.
- Reaction time.
- Emotional expressiveness.
- Personal habits.
- Physical condition.

Examples:

- A confident character may move deliberately and occupy space comfortably.
- A nervous character may hesitate, fidget, and shift gaze more frequently.
- A tired character may move slowly and conserve energy.
- A curious character may lean forward and examine objects.

Variation must come from character identity and scene context—not arbitrary randomness.

---

# 15. CAMERA AND CINEMATIC DIRECTION

Camera movement must support storytelling and preserve the readability of character acting.

Use shots where appropriate:

- Establishing shot.
- Wide shot.
- Medium shot.
- Close-up.
- Reaction shot.
- Over-the-shoulder shot.
- Tracking shot.
- Controlled pan or push-in.

Avoid:

- Random camera shake.
- Unmotivated zooming.
- Constant camera movement.
- Camera motion that obscures acting or important spatial relationships.
- Cutting away before important reactions finish.
- Changing screen direction accidentally between shots.
- Using camera movement to hide broken body mechanics.

Camera movement must have a narrative or compositional purpose. Preserve spatial continuity across cuts and establish geography when needed.

---

# 16. AUDIO-REACTIVE ANIMATION AND NARRATION SYNC

Animation must follow the actual narration and dialogue timing. Do not animate characters independently from what the audio communicates.

Create an audio-to-animation timing plan that maps:

- Narration events.
- Dialogue starts and ends.
- Important words or phrases.
- Emotional changes.
- Pauses and breaths.
- Sound effects.
- Environmental audio cues.

When the narrator describes an action, the character should visibly perform that action at the appropriate time. Do not leave a character idle while narration says that they are working, searching, cooking, walking, arguing, building, or reacting.

When an important sound occurs:

1. Establish the sound source where relevant.
2. Decide which characters can hear it.
3. Determine who notices it and who does not.
4. Animate an appropriate gaze, head, facial, or body reaction.
5. Time the reaction with a believable perception delay.

For dialogue, use phoneme-inspired mouth shapes when necessary and synchronize them with actual speech timing. Do not use arbitrary mouth opening and closing.

---

# 17. PHYSICAL WEIGHT, GRAVITY, AND MOMENTUM

Characters and objects must obey believable physical principles:

- Gravity.
- Inertia.
- Momentum.
- Friction.
- Impact.
- Balance.
- Resistance.
- Weight distribution.

Examples:

- A heavy box should not move like a feather.
- A character lifting a heavy object should show effort.
- A released object should respond to gravity.
- A person stopping suddenly should show appropriate momentum.
- A character pushing a door should apply force in the correct direction.
- A character sitting down should transfer weight onto the chair.
- A hanging bag should respond to the carrier's movement.

Stylized animation may exaggerate physics, but cause and effect must remain understandable.

---

# 18. ANIMATION STATES AND CONTINUITY SYSTEM

Do not animate every body part independently without a coherent state system.

Build reusable states where appropriate:

- Idle / resting.
- Listening.
- Speaking.
- Walking.
- Running.
- Turning.
- Reaching.
- Holding.
- Picking up.
- Putting down.
- Sitting.
- Standing.
- Working.
- Reacting.
- Laughing.
- Crying.
- Angry.
- Surprised.
- Thinking.

Transitions between states must be intentional.

Examples:

- `Walking → Deceleration → Stop → Weight Adjustment → Idle`
- `Speaking → Finish Gesture → Relaxation → Listening`
- `Reach → Contact → Grip → Lift → Hold`
- `Hear Sound → Attention Shift → Head Turn → Recognition → Response`

Do not allow contradictory states to run simultaneously. A character should not walk while the feet remain locked in an idle pose. A character should not use an unrelated hand gesture while holding a fragile object unless the rig and action support it.

Maintain continuity across scene cuts and animation sequences, including character position, facing direction, held objects, emotional state, and action completion.

---

# 19. PREVENT RANDOMNESS, JITTER, AND JERKY MOVEMENT

This is a critical technical requirement.

Do not use uncontrolled `Math.random()` or independent random values for visible animation.

Avoid:

- Random limb rotations.
- Random head movement.
- Uncontrolled body shaking.
- Sudden positional jumps.
- Flickering expressions.
- Unexplained scale changes.
- Arbitrary movement every frame.
- Values that depend on the order in which frames are rendered.

If variation is required:

- Use deterministic seeded values.
- Use controlled procedural functions.
- Use bounded motion ranges.
- Use deliberate keyframes or continuous curves.
- Preserve continuity between frames.
- Give every variation a visual purpose.
- Ensure variation does not break contacts, foot planting, or spatial relationships.

A character's breathing, blinking, idle shift, hair motion, and other subtle actions may be procedural, but they must be restrained, deterministic, and context-sensitive.

---

# 20. REMOTION IMPLEMENTATION AND CODE ARCHITECTURE

Use Remotion's frame-driven animation model. Consult the current official documentation and repository when implementing framework-specific details:

- [Remotion GitHub repository](https://github.com/remotion-dev/remotion)
- [Remotion documentation](https://www.remotion.dev/docs/)

Use appropriate Remotion APIs and patterns, such as:

- `useCurrentFrame()` for the current composition frame.
- `useVideoConfig()` for composition dimensions and frame rate.
- `interpolate()` for mapping frame ranges to visual properties.
- `spring()` for controlled spring-like motion when appropriate.
- `Easing` for timing curves.
- `Sequence` and composition timing for scene and action structure.

Check the current API documentation before relying on a particular signature or behaviour. Do not assume a remembered API is still current.

## 20.1 Frame-driven rules

- Animation values must be derived from the current frame and stable inputs.
- Do not use essential CSS transitions, CSS keyframe animations, `setTimeout`, `setInterval`, or wall-clock time for core animation.
- Do not let browser-only state determine the rendered pose.
- Handle interpolation ranges and extrapolation deliberately.
- Clamp values where necessary to prevent unintended overflow.
- Use the composition's actual FPS and dimensions instead of hard-coded assumptions scattered through the project.
- Ensure all animation components behave consistently when rendered at arbitrary frame positions.

## 20.2 Reusable architecture

Separate systems where practical:

- Character anatomy and design.
- Character rigs and joint pivots.
- Facial expressions.
- Eye tracking and gaze targets.
- Mouth and lip-sync animation.
- Body acting and pose systems.
- Locomotion.
- Hand gestures and object interaction.
- Prop animation.
- Environmental animation.
- Particle and atmosphere systems.
- Camera systems.
- Audio synchronization.
- Scene composition and timing.

Use consistent coordinate systems, attachment points, pivots, and transform origins.

## 20.3 Suggested character hierarchy

A character rig may use a hierarchy such as:

```text
Root
└── Hips
    ├── Torso
    │   ├── Neck
    │   │   └── Head
    │   │       ├── Eyes
    │   │       ├── Eyebrows
    │   │       └── Mouth
    │   ├── Left Shoulder → Upper Arm → Forearm → Hand
    │   └── Right Shoulder → Upper Arm → Forearm → Hand
    ├── Left Thigh → Lower Leg → Foot
    └── Right Thigh → Lower Leg → Foot
```

Adapt the hierarchy to the chosen character design and rigging method. Maintain connected transforms and sensible joint limits.

---

# 21. VISUAL QUALITY AND ART DIRECTION

The animation must have professional visual quality.

Prioritize:

- Strong and readable silhouettes.
- Expressive poses.
- Consistent character design.
- Rich, scene-specific environmental design.
- Intentional lighting and shadows.
- Depth and layering.
- Color harmony.
- Detailed, functional props.
- Clear visual hierarchy.
- Cinematic composition.
- Smooth, purposeful movement.
- Convincing staging.

Backgrounds must be designed for the specific scene, not treated as generic wallpaper.

Use depth layers where appropriate:

1. Foreground.
2. Main action plane.
3. Background.
4. Distant atmosphere.

Use parallax only when it supports the camera and scene geometry. Do not sacrifice character readability for excessive background detail.

## 21.1 Style consistency

The project may draw on broad animation craft traditions seen in high-quality feature animation, television animation, anime, and other visual storytelling forms. Do not assume one studio style is required. Establish a coherent original art direction for the project and apply it consistently.

Maintain consistency in:

- Line weight.
- Character proportions.
- Facial construction.
- Colour palette.
- Lighting logic.
- Perspective.
- Background detail.
- Motion style.
- Level of exaggeration.

---

# 22. SCENE-BY-SCENE ANIMATION PLANNING

Before implementing a scene, create an animation plan. Resolve its staging, timing, physical logic, and acting before writing complex animation code.

For each scene, identify:

1. What is happening?
2. What should the audience understand or feel?
3. Which characters are present?
4. What is each character doing at every important beat?
5. What is each character feeling and intending?
6. What is each character looking at?
7. What physical interactions occur?
8. Which props are used, and where are they located?
9. What background activity is required?
10. What environmental effects are appropriate?
11. What is the camera doing?
12. Which actions must synchronize with narration or dialogue?
13. What are the major key poses?
14. What are the secondary actions?
15. What changes between the beginning and end of the scene?
16. What continuity, collision, occlusion, or rigging risks exist?
17. What will be inspected during quality assurance?

Do not begin complex animation until the main spatial and timing logic is resolved.

## 22.1 Action coverage

For every meaningful narration or dialogue beat, decide whether it needs:

- A visible primary action.
- A character reaction.
- A relevant prop interaction.
- A background action.
- An environmental cue.
- A camera or staging change.

Do not force all categories into every beat. Select what the story needs. However, do not leave a character inactive when the narration clearly describes an action that should be shown.

---

# 23. ERROR-PREVENTION SYSTEM: COMMON FAILURE MODES

Treat this section as an active prevention specification, not merely a final checklist.

## 23.1 Anatomy and rig errors

**Common failures:** detached limbs, reversed hands, incorrect limb side, broken pivots, inconsistent proportions, joints bending the wrong way.

**Prevention:**

- Define a consistent skeleton and attachment points before animating.
- Keep local transforms relative to the correct parent.
- Establish joint limits and valid rotation ranges.
- Test front, side, and three-quarter poses if the character uses those views.
- Inspect extreme poses before building long sequences.
- Do not mirror a limb blindly if the design is asymmetrical or view-dependent.

## 23.2 Gaze and expression errors

**Common failures:** characters looking at the camera during conversations, pupils drifting, mismatched head and eye direction, inappropriate permanent smiles, expressions flickering.

**Prevention:**

- Assign a gaze target for each important acting beat.
- Keep pupils within the eye shape.
- Coordinate eye direction with head orientation.
- Use explicit facial expression states and controlled transitions.
- Test the same character speaking, listening, sad, angry, surprised, and neutral.
- Ensure the facial performance matches the emotional content of the line.

## 23.3 Locomotion errors

**Common failures:** foot sliding, floating, feet penetrating the ground, backwards walking, legs moving without body weight, treadmill-like cycles.

**Prevention:**

- Define foot contact and swing phases.
- Lock the planted foot in scene space during contact.
- Check the ground plane and character scale.
- Match stride length and cycle timing to travel speed.
- Add appropriate weight transfer and body response.
- Inspect the walk from frame to frame and at normal playback speed.

## 23.4 Hand-object errors

**Common failures:** floating props, impossible grips, hands passing through objects, objects teleporting, limbs stretching unnaturally.

**Prevention:**

- Define object anchors and contact points.
- Plan reach, contact, grip, manipulation, release, and recovery.
- Attach held objects to the correct hand or grip transform.
- Keep object movement and hand movement synchronized.
- Validate object scale, orientation, and reachable distance.
- Inspect the whole action, not only the contact frame.

## 23.5 Collision and occlusion errors

**Common failures:** characters passing through each other, bodies intersecting furniture, hands appearing in front of a wall when they should be behind it, inconsistent layering.

**Prevention:**

- Define a scene coordinate system and depth order.
- Identify collision-sensitive paths and interaction zones.
- Use deliberate layers, masks, and clipping paths.
- Check character and prop bounds throughout movement.
- Inspect important overlap frames individually.
- Preserve screen geography across cuts.

## 23.6 Timing and continuity errors

**Common failures:** abrupt transitions, actions starting too early or late, held objects disappearing, characters changing position between cuts, expressions changing without cause.

**Prevention:**

- Build a frame-accurate beat sheet.
- Define start, peak, and settle frames for major actions.
- Maintain continuity variables for position, facing, held props, and emotional state.
- Use clear state transitions.
- Check scene boundaries and overlapping sequences.
- Compare action timing against the narration and dialogue waveform or timing notes.

## 23.7 Environment errors

**Common failures:** static backgrounds during active scenes, unrelated background movement, inconsistent wind, flickering particles, clocks or machinery behaving incorrectly.

**Prevention:**

- Create an environment activity plan for each scene.
- Give each animated environmental element a cause and consistent motion model.
- Use deterministic variation with controlled ranges.
- Match environmental motion to time, weather, location, and sound context.
- Keep background motion subordinate to the main action.

## 23.8 Rendering and code errors

**Common failures:** flicker, frame-dependent differences, invalid interpolation, visual popping, elements disappearing at sequence boundaries, performance problems.

**Prevention:**

- Make rendering deterministic.
- Test arbitrary frame numbers, not only sequential playback.
- Check interpolation input ranges and extrapolation behaviour.
- Keep scene and component boundaries explicit.
- Use stable keys and predictable component structure.
- Inspect the output at the final render resolution and frame rate.
- Fix warnings and runtime errors rather than ignoring them.

---

# 24. MANDATORY ANIMATION QUALITY-ASSURANCE WORKFLOW

Do not approve animation from a single still image. Inspect the complete action over time.

## 24.1 Required inspection passes

### Pass A — Story and performance

- Does the action match the narration and scene intention?
- Does every important character have a meaningful task or reaction?
- Are emotional changes visible and understandable?
- Is the main action clearly staged?

### Pass B — Character acting

- Does body language match emotion and personality?
- Are gestures motivated?
- Is the listener actually listening?
- Is gaze directed toward the correct target?
- Are expressions appropriate throughout the line?

### Pass C — Physical mechanics

- Are feet planted correctly?
- Is weight transfer believable?
- Do arms and hands follow coherent arcs?
- Are object contacts and grips correct?
- Do characters and props obey spatial logic?

### Pass D — Spatial continuity

- Are characters in the correct positions?
- Is depth ordering correct?
- Are there unintended intersections?
- Are doors, windows, tables, chairs, and other environmental elements used correctly?
- Does screen direction remain consistent?

### Pass E — Environment and ambience

- Does the location feel alive?
- Are background characters performing suitable actions?
- Do clocks, fans, plants, particles, smoke, water, and light behave consistently?
- Does the sound ambience match the visible place and time?

### Pass F — Technical rendering

- Is the output deterministic?
- Are there frame-to-frame jumps or flicker?
- Does the composition render at the requested dimensions and FPS?
- Are there missing assets, clipping problems, or performance bottlenecks?
- Does the final render match the approved preview?

## 24.2 Frame sampling

Inspect at minimum:

- The first frame of the scene.
- The beginning, middle, and end of each major action.
- Contact frames for object interactions.
- Foot-contact frames during locomotion.
- Important facial-expression changes.
- Scene transitions and cut boundaries.
- The last frame of the scene.

Also inspect consecutive frames around any action that appears unstable. Use playback at normal speed to judge timing and individual-frame inspection to diagnose technical faults.

## 24.3 Correction loop

For every detected problem:

1. Identify the exact frame range and affected component.
2. Classify the problem: acting, timing, anatomy, gaze, contact, collision, occlusion, environment, or rendering.
3. Identify the underlying cause instead of patching only the visible symptom.
4. Correct the rig, timing, trajectory, state, or scene geometry.
5. Re-render the affected range.
6. Inspect again at normal speed and frame by frame.
7. Confirm that the correction did not create a new problem elsewhere.

Do not move on while a critical error remains unresolved.

---

# 25. ZERO-NONSENSE APPROVAL CHECKLIST

Complete this checklist for every scene. Mark an item not applicable only when the scene genuinely does not require it.

## Character acting

- [ ] Characters have meaningful actions or appropriate reactions.
- [ ] No character remains pointlessly idle while the narration describes an activity.
- [ ] Movements have clear motivations and targets.
- [ ] Body language matches emotional state and personality.
- [ ] Characters react to important events and sounds where appropriate.
- [ ] Listening characters show believable attention.

## Face and eyes

- [ ] Facial expressions match the emotion and dialogue.
- [ ] No inappropriate permanent smile.
- [ ] Eye direction matches attention.
- [ ] Conversational eye contact is appropriate.
- [ ] No accidental camera staring.
- [ ] Pupils stay within the eyes.
- [ ] Expression transitions do not flicker or pop.

## Body and movement

- [ ] Anatomy and proportions remain consistent.
- [ ] Hands and feet remain attached.
- [ ] Walking has believable weight transfer.
- [ ] Feet do not slide, float, or penetrate the ground.
- [ ] Limbs follow coherent arcs and valid joint movement.
- [ ] No random, jerky, or unexplained motion.
- [ ] Starts, stops, and turns are believable.

## Interaction

- [ ] Hands contact objects correctly.
- [ ] Grips are visually and spatially plausible.
- [ ] Objects do not float or pass through hands and bodies.
- [ ] Characters do not unintentionally intersect.
- [ ] Spatial relationships remain consistent.
- [ ] Occlusion and depth ordering are correct.
- [ ] Characters interact with furniture, doors, windows, and surfaces correctly.

## Environment

- [ ] Background activity fits the location and story.
- [ ] Background characters move purposefully and avoid collisions.
- [ ] Environmental objects behave coherently.
- [ ] Ambient movement matches location, time, and weather.
- [ ] No flickering, teleporting, or contradictory environmental motion.
- [ ] Sound ambience, when used, matches the scene.
- [ ] Background movement does not distract from the main action.

## Storytelling and cinematography

- [ ] Animation matches narration and dialogue timing.
- [ ] Reactions are timed correctly.
- [ ] Visual storytelling reinforces the narrative.
- [ ] Visual gags, if present, arise naturally from the situation.
- [ ] Camera movement has a clear purpose.
- [ ] Important actions remain readable.
- [ ] Screen direction and spatial continuity are preserved.

## Technical quality

- [ ] Animation is frame-deterministic.
- [ ] No uncontrolled randomness.
- [ ] Core animation is driven by Remotion's frame model.
- [ ] No essential action depends on browser timers or uncontrolled CSS animation.
- [ ] No interpolation overflow or unexpected extrapolation.
- [ ] No frame flicker, popping, or sudden jumps.
- [ ] Composition renders correctly at final resolution and FPS.
- [ ] Preview and final render are consistent.

**Approval rule:** If any critical applicable item fails, the scene is not approved. Fix it and repeat the relevant QA passes before proceeding.

---

# 26. FINAL DIRECTIVE

Never confuse movement with animation.

A character moving an arm is not automatically believable acting. A character opening their mouth is not automatically convincing dialogue. A background containing many objects is not automatically a living environment.

True animation comes from intention, timing, physical logic, emotional performance, anticipation, reaction, continuity, and carefully designed secondary motion.

- Every important action must communicate something.
- Every meaningful reaction must have a cause.
- Every character must feel present in the scene.
- Every object must have a coherent spatial relationship to the character handling it.
- Every environment must feel like a place that continues to exist beyond the main characters.
- Every animation must be inspected, corrected, and validated.

Do not settle for the first technically working implementation. Plan, implement, preview, inspect, correct, and refine.

Use the 12 principles of animation as the foundation, professional cinematic direction as the quality standard, real-world cause and effect as the physical logic, and deterministic code as the technical foundation.

**The goal is not to make code move. The goal is to make code create life.**

Create the illusion that these characters are thinking, feeling, breathing, working, interacting, and living in a coherent world—even though every movement is generated entirely through code.
