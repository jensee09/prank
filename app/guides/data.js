// Each guide becomes its own page at /guides/<slug>. Sections are [heading, paragraph, ...].
const guides = [
  {
    slug: 'write-a-prank-prompt',
    title: 'How to write a prank prompt that looks real',
    summary: 'Name one place, one silly change and a few ordinary details. Here is how, with prompts to copy.',
    sections: [
      ['Start with an ordinary place', 'A prank works because the setting is believable. Name a plain, familiar place first: a home kitchen, a parked car, an office desk. The stranger the place, the less surprising the joke.'],
      ['Change one thing', 'Pick a single silly idea and push it far. “A home kitchen overflowing with white soap foam” is clearer than a kitchen with foam, goats and balloons together.'],
      ['Say how much and where', 'Words like completely covered, up to the bed or the size of a sofa tell the generator how big the joke should be. Without them you often get a small, polite version.'],
      ['Leave out the word prank', 'Describe what the camera sees, not why it is funny. “Three friendly goats relaxing on a living room sofa” gives a better picture than “a funny goat prank”.'],
    ],
  },
  {
    slug: 'harmless-pranks',
    title: 'Harmless pranks that still get a reaction',
    summary: 'A quick test for whether a joke is kind, and the kinds of prank picture to leave alone.',
    sections: [
      ['Aim for confusion, not fear', 'The best reply is “wait, what?” Foam, balloons, foil and animals get you there. Nobody should have to call for help, leave work or lose sleep over your joke.'],
      ['Know who you are sending it to', 'Send pranks to friends who would do the same to you. Skip anyone who is travelling, unwell, grieving or having a bad week.'],
      ['Pictures to avoid', 'Do not fake accidents with injuries, intruders, arrests, medical emergencies or official documents. Those can cause panic, and people may contact the police or emergency services.'],
      ['Never use a prank as proof', 'A generated picture must not be used for an insurance claim, a refund, a complaint or an accusation. That is fraud, not a joke.'],
    ],
  },
  {
    slug: 'use-your-own-photo',
    title: 'Prank with your own photo',
    summary: 'How to take a photo that edits well, what you can change, and what the photo tool will refuse.',
    sections: [
      ['Take a clear, simple photo', 'Use daylight, hold the phone level and fit the whole car, desk or room in the frame. JPG, PNG and WebP files under 4 MB work.'],
      ['Describe only the change', 'The photo already shows the scene, so write just what should be different: “wrap the car like a giant birthday present” or “fill the room with balloons”.'],
      ['Objects and rooms only', 'Photo edits are for things, not people. Prompts that mention a person, their face or their clothes are refused, so choose a photo with nobody in it.'],
      ['Ask before you upload', 'Use your own photo or one you have permission to use. It is sent to Cloudflare to make the picture.'],
    ],
  },
  {
    slug: 'office-pranks',
    title: 'Office prank pictures your team will enjoy',
    summary: 'Safe-for-work ideas for the team chat, and how to keep them fun for everyone.',
    sections: [
      ['Wrap the desk', 'Send a picture of a desk covered in foil to the colleague who is back from leave tomorrow. Try: “An office desk, keyboard and chair wrapped completely in shiny aluminium foil”.'],
      ['Hire some animals', 'Announce the new starters with an office full of goats and ducks. It suits a whole-team channel because nobody is the target.'],
      ['Keep work out of it', 'Avoid jokes about jobs, pay, clients or broken equipment. Someone may act on them before they see the punchline.'],
      ['Pick the moment', 'A quiet Friday afternoon is better than ten minutes before a big meeting.'],
    ],
  },
  {
    slug: 'the-reveal',
    title: 'When and how to own up',
    summary: 'The reveal is half the joke. How long to wait, what to say, and what to do if it goes wrong.',
    sections: [
      ['Do it quickly', 'Let the first reaction land, then own up within a few minutes. If they are clearly worried, tell them straight away.'],
      ['Make the reveal funny too', 'Send a second picture that is even more ridiculous. If the car was gift-wrapped, the living room can have a giant samosa.'],
      ['Tell everyone who saw it', 'Pictures get forwarded. If you posted it in a group, reveal it in the same group and ask people not to pass it on as real.'],
      ['If it was not funny, say sorry', 'A short, honest apology is enough. Delete the picture from the chat and leave it there.'],
    ],
  },
];
export default guides;
