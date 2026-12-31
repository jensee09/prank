// Ready-made photo edits. Add more here (objects and rooms only).
const keep = ' Do not add, remove or change any person. Keep the same camera angle, lighting and framing.';
const presets = {
  'Side-swiped car': 'Add realistic side-swipe damage to the car: a long dent and scrapes across the doors, paint scraped to grey primer, the side mirror hanging by its wires, a few paint flakes on the road.',
  'Cracked windshield': 'Add a large spiderweb crack across the windshield of the car.',
  'Burnt kitchen': 'Add black soot up the cabinets and wall behind the stove, a charred pan resting on the stove and a light haze of smoke. Keep the kitchen recognizable.',
  'Flooded floor': 'Cover the floor with a shallow layer of water with realistic reflections and a few floating household items.',
  'Messy room': 'Make the room very messy with scattered cushions, papers and torn cushion stuffing.',
};
export const fullPrompt = (name) => presets[name] + keep;
export default presets;

export const CUSTOM = 'Write my own';
// Removes words like "prank" that make the model draw phone screens and frames.
export const clean = (text) => text.replace(/\b(like\s+)?(a\s+)?prank(ed|s|ing)?\b/gi, '').trim();
export const fullFrame = ' Sharp focus everywhere, crisp fine details, clear high-resolution photo, no blur, no bokeh. One single scene filling the entire frame.';
export const customPrompt = (text) => `Edit only objects and surroundings in this photo: ${clean(text)}.` + keep + fullFrame;
// Typed photo edits are for things, not people.
export const peopleWords = ['person', 'people', 'man', 'men', 'woman', 'women', 'boy', 'girl', 'baby', 'face', 'body',
  'skin', 'hair', 'clothes', 'clothing', 'shirt', 'dress', 'undress', 'bikini', 'underwear', 'him', 'her', 'me'];
