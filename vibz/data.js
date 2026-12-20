/* Vibz — content. Every category is a "station" on the dial. */
window.VIBZ = (function () {
  const stations = [
    { id: 'lifestyle', name: 'Lifestyle', freq: '88.1', color: '#FF6B1A', on: '#15132B', tagline: 'How you live, dress and spend a Sunday.' },
    { id: 'health', name: 'Health', freq: '91.4', color: '#10B57F', on: '#15132B', tagline: 'Train, eat and sleep properly, without the fads.' },
    { id: 'news', name: 'News', freq: '95.0', color: '#3D2BFF', on: '#F4F3FA', tagline: 'What happened, and what it means for you.' },
    { id: 'music', name: 'Music', freq: '99.7', color: '#FF3D8B', on: '#15132B', tagline: 'New sounds before your group chat has them.' },
    { id: 'movies', name: 'Movies', freq: '102.3', color: '#F2B800', on: '#15132B', tagline: 'What is worth the ticket, and what is worth the couch.' },
    { id: 'gadgets', name: 'Gadgets', freq: '106.9', color: '#00A6CC', on: '#15132B', tagline: 'Tech that earns a spot in your bag.' },
  ];

  const authors = {
    tobi: { name: 'Tobi Adeyemi', role: 'Editor', bio: 'Runs the Vibz desk. Reads the news so you can skim it.' },
    marcus: { name: 'Marcus Lindqvist', role: 'Style writer', bio: 'Thinks most wardrobes are too big and most trousers too long.' },
    dev: { name: 'Dev Rao', role: 'Tech & money writer', bio: 'Tests gadgets until they break, then tells you which ones did not.' },
    jonah: { name: 'Jonah Brooks', role: 'Staff writer', bio: 'Covers sleep, sound and anything that can be measured in decibels.' },
    kai: { name: 'Kai Moreno', role: 'DJ and producer', guest: true, bio: 'Plays warehouse sets on weekends and digs through new releases on weekdays.' },
    sam: { name: 'Sam Okafor', role: 'Sports physiotherapist', guest: true, bio: 'Gets office workers doing their first pull-up. Has a soft spot for resistance bands.' },
  };

  const articles = [
    {
      id: 'winter-albums', station: 'music', author: 'kai', hoursAgo: 2, read: 7, featured: true,
      title: 'Twelve albums to soundtrack your winter',
      dek: 'From slow-burn jazz to club records built for cold walks home, picked by a DJ who listens for a living.',
      tldr: ['Six records for headphones, six for the speaker', 'Two are debut albums you probably missed', 'There is a playlist at the end if you only have an hour'],
      body: [
        'Winter listening is different. You are indoors more, you walk faster, and the music has to fill the space the weather leaves behind. I picked these twelve records because each one does a specific job, whether that is the commute, the kitchen or the last hour before sleep.',
        'The first six are headphone records. They reward attention: layered production, quiet details, vocals mixed close enough to feel like a phone call. Put them on for the bus and you will miss your stop at least once.',
        '>Good winter music does not fight the cold. It makes the walk home feel like a scene from something.',
        'The second six are for the speaker. Cooking, friends round, a Saturday that never quite gets started. These are warmer, louder and built for rooms with people in them. Two of them are debuts that slipped under most radars this year, and both deserve a second look.',
        'If you only have an hour, start with the playlist at the bottom. It takes one track from each record, in an order that moves from morning to late.',
      ],
    },
    {
      id: 'upgrade-three', station: 'gadgets', author: 'dev', hoursAgo: 7, read: 5, featured: true,
      title: 'The only three things worth upgrading this year',
      dek: 'Skip the new phone. Spend the money where you will feel it every single day.',
      tldr: ['A good chair beats a new laptop for most desk workers', 'Headphones are the upgrade you will notice most', 'Your phone is probably fine for two more years'],
      body: [
        'Every autumn brings a wave of launches and the same quiet pressure to replace what already works. Most of it is noise. After a year of testing, three upgrades stood out for making ordinary days noticeably better.',
        'First, your chair. If you work at a desk, you sit in it more than you use any gadget you own. A second-hand office chair from a reputable brand costs less than a mid-range phone and lasts a decade.',
        '>The best upgrade is the one you use eight hours a day without thinking about it.',
        'Second, headphones with proper noise cancelling. Commutes, open-plan offices, flights: they turn wasted time into time you choose how to spend. Third, a fast charger and one good cable. It sounds boring until you stop hunting for a socket at 11pm.',
        'Your phone, meanwhile, is almost certainly fine. Replace the battery, clear the storage, and put the difference towards one of the three above.',
      ],
    },
    {
      id: 'pullups-zero', station: 'health', author: 'sam', hoursAgo: 9, read: 8, featured: true,
      title: 'Pull-ups from zero: an eight-week plan that works',
      dek: 'No gym membership needed. Just a bar, a band and three short sessions a week.',
      tldr: ['Three sessions a week, about 20 minutes each', 'Weeks 1 to 3 build grip and hanging strength', 'Most people get their first rep around week six'],
      body: [
        'The pull-up is the exercise most people quietly avoid. It feels binary: you can do one or you cannot. In my clinic I see the same pattern, and the fix is almost always the same. Stop trying to do pull-ups, and start training the pieces of one.',
        'Weeks one to three are about hanging. Dead hangs build the grip and shoulder strength that most beginners lack. Add slow negatives: jump to the top of the bar, then lower yourself over five seconds.',
        '>You do not fail at pull-ups. You just have not trained the bottom half of the movement yet.',
        'Weeks four to six add a resistance band for assisted reps, dropping to a lighter band every week. Most people I work with manage their first unassisted rep somewhere in week six.',
        'Weeks seven and eight are about volume: singles spread through the day, every day you pass the bar. Rest days matter more than you think, so keep them.',
      ],
    },
    {
      id: 'four-day-week', station: 'news', author: 'tobi', hoursAgo: 3, read: 6, featured: true,
      title: 'The four-day week trials are wrapping up. What now?',
      dek: 'Companies that tried it are deciding whether to keep it. Here is how to ask your boss about it.',
      tldr: ['Results varied a lot between industries', 'Most trials kept pay the same and cut hours', 'Go in with a proposal, not a complaint'],
      body: [
        'Over the past two years, a wave of companies tested shorter working weeks. Some kept them, some quietly went back, and many are still deciding. If you have been watching from the sidelines, this is the moment the conversation moves from headlines to HR.',
        'The trials that stuck had something in common: they measured output rather than hours, and they cut meetings before they cut days. The ones that failed tended to squeeze five days of work into four without changing how the work was done.',
        '>The question is not whether you deserve a shorter week. It is whether your team can show the work still gets done.',
        'If you want to raise it, bring a plan. Suggest a three-month trial for your team, agree on two or three things you will measure, and offer to report back. Managers say yes to experiments far more easily than to permanent changes.',
      ],
    },
    {
      id: 'ten-piece', station: 'lifestyle', author: 'marcus', hoursAgo: 5, read: 6,
      title: 'The ten-piece wardrobe that covers thirty days',
      dek: 'A capsule built for real weeks: office, gym, a wedding and one bad date.',
      tldr: ['Ten pieces, three colours, no logos', 'Buy the shoes and the coat first', 'Rotate by week, not by day'],
      body: [
        'The idea of a capsule wardrobe usually comes with a beige mood board and a price tag to match. This one is built differently. It is ten pieces that work for an ordinary month, chosen so that almost everything goes with everything.',
        'Pick three colours and stay inside them: one dark, one light, one you actually like. Navy, white and olive is a safe start. Then buy in this order: shoes, coat, trousers, everything else. The first two do most of the visual work.',
        '>If you have to think about whether it goes, it does not belong in the ten.',
        'Rotate by week rather than by day. You will notice you reach for the same four things anyway, and that is the point. The rest of the wardrobe is for the occasions you can see coming.',
      ],
    },
    {
      id: 'voice-notes', station: 'music', author: 'jonah', hoursAgo: 30, read: 4,
      title: 'Why producers keep sampling voice notes',
      dek: 'The lo-fi crackle of a phone recording has become the most intimate sound in pop.',
      tldr: ['Voice notes sound personal because they are badly recorded', 'Producers use them as a texture, not a lyric', 'Try it: record a 10-second note and loop it'],
      body: [
        'Listen closely to this year’s releases and you will hear it: a slightly muffled voice, a bit of room noise, a laugh that was not meant to be on the record. Voice notes are everywhere.',
        'The appeal is simple. A phone microphone flattens a voice in a way our ears read as private. It sounds like a message meant for you, not a performance meant for everyone.',
        '>A badly recorded voice is the most honest sound a song can have.',
        'Most producers use them as texture under the beat rather than as the hook. If you make music, try it tonight: record ten seconds of anything, drop it under a loop and turn it down until you can barely hear it.',
      ],
    },
    {
      id: 'pick-a-film', station: 'movies', author: 'marcus', hoursAgo: 20, read: 4,
      title: 'Skip the trailer: pick a film in under two minutes',
      dek: 'Endless scrolling is not a personality. Here is a faster way to choose what to watch.',
      tldr: ['Decide the mood before you open the app', 'Use one trusted reviewer, not the star rating', 'Set a timer and commit to the first match'],
      body: [
        'The average evening in front of a streaming menu goes like this: forty minutes of scrolling, three trailers, and a rewatch of something from 2009. It does not have to.',
        'Decide the mood before you open anything: laugh, think, or be on the edge of your seat. That alone removes most of the catalogue. Then pick one reviewer whose taste you trust, and check what they liked.',
        '>The perfect film for tonight is the good one you actually start.',
        'Finally, set a two-minute timer. The first film that fits your mood and passes your reviewer wins. No trailers. Trailers spoil the first act anyway.',
      ],
    },
    {
      id: 'sleep-supplement', station: 'health', author: 'jonah', hoursAgo: 60, read: 5,
      title: 'Sleep is the cheapest supplement you are skipping',
      dek: 'Before you buy another powder, fix the eight hours you already have.',
      tldr: ['A fixed wake-up time matters more than bedtime', 'Keep the bedroom cool and dark', 'Caffeine after 2pm is still in your system at midnight'],
      body: [
        'The supplement aisle is full of products promising more energy, faster recovery and better focus. Most of them are trying to replace something you can get for free.',
        'Start with your wake-up time. Keep it the same every day, weekends included. Your bedtime will start to follow on its own within a couple of weeks.',
        '>You cannot out-train, out-eat or out-caffeinate a bad night.',
        'Then look at the room: cooler is better, darker is better, and the phone belongs on the other side of it. Move your last coffee to before 2pm and give it a fortnight before you judge.',
      ],
    },
    {
      id: 'rent-vs-buy', station: 'news', author: 'dev', hoursAgo: 70, read: 7,
      title: 'Rent or buy at thirty: the maths nobody shows you',
      dek: 'It is not throwing money away, and buying is not always an investment. A plain guide.',
      tldr: ['Compare the unrecoverable costs, not rent versus mortgage', 'Plan to stay five years or more before buying', 'Run your own numbers with your local prices'],
      body: [
        'You have probably heard both sides: renting is throwing money away, and buying is the only way to build wealth. Neither is quite true, and the difference matters at thirty.',
        'The fair comparison is not rent against your mortgage payment. It is rent against the costs you never get back as an owner: interest, maintenance, insurance, fees and the return your deposit could have earned elsewhere.',
        '>Renting buys flexibility. Buying buys stability. Both cost money you will not see again.',
        'As a rough rule, buying starts to make sense when you expect to stay put for five years or longer. Before that, the costs of buying and selling tend to cancel out the benefit. Plug your own local numbers in before you decide.',
      ],
    },
    {
      id: 'first-apartment', station: 'lifestyle', author: 'dev', hoursAgo: 40, read: 5,
      title: 'Your first apartment does not need a coffee table',
      dek: 'Buy in the order you will use things. Bed first, everything else later.',
      tldr: ['Spend on what you touch daily: bed, chair, knife', 'Live in the space for a month before buying big items', 'Second-hand furniture is often better built'],
      body: [
        'Moving into your first place comes with a list that seems to grow on its own. Coffee table, rug, sideboard, plants. Slow down.',
        'Spend first on what you touch every day: a good mattress, one comfortable chair, a decent knife and a pan that will last. Everything else can wait a month while you learn how you actually use the space.',
        '>Furnish the life you have, not the one in the catalogue.',
        'When you do buy bigger pieces, look second-hand first. Older furniture is often more solid than flat-pack, and you will spend less if you move again.',
      ],
    },
    {
      id: 'cinema-weekly', station: 'movies', author: 'tobi', hoursAgo: 90, read: 4,
      title: 'The case for one film a week, in an actual cinema',
      dek: 'Phones off, lights down, no pause button. It is the cheapest focus training you can buy.',
      tldr: ['Two hours without a screen in your hand', 'Off-peak tickets cost less than a takeaway', 'Go alone at least once'],
      body: [
        'When was the last time you watched something for two hours without checking your phone? For most of us, the honest answer is the last time we went to the cinema.',
        'A weekly film is a habit that pays back more than it costs. Off-peak tickets are often cheaper than a takeaway, and the room does the hard work of keeping you focused.',
        '>A cinema is the last room where everyone agrees to put their phone away.',
        'Go alone at least once. No negotiating over what to see, no small talk afterwards, just the film and the walk home thinking about it.',
      ],
    },
    {
      id: 'earbuds-month', station: 'gadgets', author: 'jonah', hoursAgo: 50, read: 6,
      title: 'Earbuds under 100: we wore six pairs for a month',
      dek: 'Gym, commute, calls and one very long flight. Here is what held up.',
      tldr: ['Fit matters more than any spec sheet', 'Battery claims were optimistic across the board', 'Two pairs were worth it, four were not'],
      body: [
        'Earbuds under 100 are a crowded field, and spec sheets all look the same. So we stopped reading them and wore six pairs for a month each, swapping weekly between gym, commute, calls and one long-haul flight.',
        'The biggest difference was fit. A pair that seals properly sounds better and blocks more noise than a pricier pair that does not. Try every ear tip size in the box before you decide.',
        '>The best earbuds are the ones you forget you are wearing.',
        'Battery life was optimistic everywhere, usually by about a fifth. Call quality was the real separator: two pairs handled a windy street well, four did not. Those two are the ones we kept wearing after the test ended.',
      ],
    },
  ];

  const trending = ['Winter albums', 'Pull-ups', 'Earbuds', 'Four-day week', 'Wardrobe'];

  return { stations, authors, articles, trending };
})();
