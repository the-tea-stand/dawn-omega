// Link to background color for whole site:
// https://github.com/the-tea-stand/dawn-omega/blob/9db30bdf203f01a65d3431a895821bc13187042f/assets/css/site/cover.css#L145-L151

// Homepage text
//
// Notes:
// Each of these variables should be a string.  It should be well-formed HTML.
// This is a site to test your HTML: https://onecompiler.com/html/
// It can also just be a regular string, e.g. "This is a string"

// Hero text on the home page, rendered by homepage.js into #homepage-hero-text.
//
// Notes:
// lines: array of strings, each rendered on its own line.  Each should be
//   well-formed HTML (or just a regular string).
// cupsServed: number of cups of tea served so far.  Rendered as its own line
//   below `lines` with thousands separators.  Set to null to omit it.
const homepageHero = {
  lines: [
    "We serve free tea to cultivate trust",
    "& connection around Brooklyn.",
  ],
  cupsServed: 14797,
};

const articlesTitle = "Newsletter";

const newsletterSubtitle =
  "";

// Get Involved Section
//
// Title: string of the section title, e.g. "Get Involved" (REQUIRED)
// description: string of the section description (REQUIRED)
//
// Following fields are optional, but both are required for CTA button to appear
// ctaText: string of the call to action text, e.g. "Join Now"
// url: string of the url that the call to action button will link to

const getInvolvedSections = [
   {
     title: "Become a Member",
     description:
       "Support our work and receive perks like zines & teaware. Starting at $3/mo.",
     ctaText: "See Membership Tiers",
     url: "/signup",
   },
   {
     title: "Volunteer",
     description:
       "Serve tea at an event, illustrate a flyer, and/or help prep tea.",
     ctaText: "Learn More",
     url: "/volunteer",
   },
   {
     title: "Donate Tea",
     description:
       "All the tea we serve is donated by our community. A circular tea economy!",
     ctaText: "Tea Donation Guidelines",
     url: "/donate-tea",
   },
 ];

// ------------------------------------------ Sign up page text ------------------------------------------

// Signup Page Text
//
// You can use template literals (with `ticks`) to make multiline strings.

// Description below signup and above tiers
const signupDescription = `
<div>
Our members make all this possible — together, we are cultivating local trust, building autonomy, and serving FREE TEA FOR ALL!
</div>
<div>
In exchange for your support, you'll receive perks like our quarterly zine, locally made teaware, and more.
</div>
<div>
↓ Explore the tiers below ↓
</div>
`;

// Newsletter Page Text
//
const newsletterSignupDescription = `
<div>
Our free, monthly newsletter is the best way to stay updated with The Tea Stand. Long term, we plan to leave social media entirely.
</div>
<div>
<br>Each newsletter features upcoming events, housekeeping notes, and deeper dives into our programming and philosophy.
</div>`;

// Membership Tiers and Perks
//
// name - string, should match the name of the tier in Ghost admin (case-sensitive)
// image - string (optional), URL of a photo shown at the top of the tier card
// perks - array objects with {state, title, subtitle}
// state - string, either "bold" or "normal".  If "bold", perk title will be bolded and subtitle will be included.
// title - string, the text that will be displayed for that perk
// subtitle - string, additional text that will be displayed under the title in a smaller font.  Only used if state is "bold".
let membershipTiers = [
  {
    name: "Sipper",
    image: "",
    perks: [
      {
        state: "bold",
        title: "📍 Vote on Tea Stand Locations",
        subtitle:
          "Once per season, submit a public park where you'd like us to serve free tea. One lucky submission is randomly selected each time!"
      },
      {
        state: "bold",
        title: "🎟️ Discounts at Tea Shops",
        subtitle:
          "Receive up to 20% off at several tea shops & small businesses, like Brooklyn Tea.",
      },
      {
        state: "bold",
        title: "🏠 Seasonal Town Halls",
        subtitle: "Join our virtual livestreams where we share behind-the-scenes updates and host Q&A.",
      },
      {
        state: "bold",
        title: '🟢 Sticker',
        subtitle: 'Our classic "free tea for all" circle sticker.',
      },
    ],
  },
  {
    name: "Steeper",
    image:
      "https://static.wikia.nocookie.net/kong/images/9/91/Esquire-npr-2015--2_custom-026f28deb64e00c991a9edf63fcd413b5a4d9adc-s1100-c50.jpg/revision/latest?cb=20231028221828",
    perks: [
      {
        state: "bold",
        title: "📗 bōcha: our quarterly zine",
        subtitle:
          "Every issue of our riso-printed, collaborative zine delivered to your door. 20 pages each. Published on solstices + equinoxes (4x/year).",
      },
      {
        state: "bold",
        title: "🌿 Seasonal Teas + Storage Tins",
        subtitle: "Receive 3 tea bags of unique, curated teas with every zine delivery (4x/year). Plus a set of 3 custom tea canisters to store your teas!",
      },
      {
        state: "bold",
        title: "🍵 Custom Mug",
        subtitle: "Green enamel mug with \"free tea for all\" etched on the side. Perfect for tea outdoors.",
      },
      {
        state: "bold",
        title: "🛒 Merch Discounts (25%)",
        subtitle:
          "Receive 25% off on all items on our online merch store. Shipping is free :)",
      },
      {
        state: "bold",
        title: "➕ All Sipper Perks",
        subtitle: "Voting, discounts, town halls, and a sticker.",
      },
    ],
  },
  {
    name: "Big Steeper",
    image: "",
    perks: [
      {
        state: "bold",
        title: "🪷 Annual Tea Ceremonies",
        subtitle:
          "Partake in educational, intimate tea ceremonies led by tea practitioner Tim Chacko once per year. Offered in-person & virtual.",
      },
      {
        state: "bold",
        title: "🧵 Embroidered Tea Towel",
        subtitle:
          "Linen tea towel with custom hand-embroidery. Available in purple and green, your choice!",
      },
      {
        state: "bold",
        title: "⛪ Ambient Church",
        subtitle:
          "Free ticket giveaways to deep listening events across the US.",
      },
      {
        state: "bold",
        title: "🛒 Merch Discounts (50%)",
        subtitle:
          "Receive 50% off on all items on our online merch store. Shipping is free :)",
      },
      {
        state: "bold",
        title: "➕ All Steeper Perks",
        subtitle: "bōcha issues, curated teas, and enamel mug.",
      },
      {
        state: "bold",
        title: "➕ All Sipper Perks",
        subtitle: "Voting, discounts, town halls, and a sticker.",
      },
    ],
  },
  {
    name: "Mega Steeper",
    image: "",
    perks: [
      {
        state: "bold",
        title: "🫖 Handmade Teapot",
        subtitle:
          "An artisanal \"easy gaiwan\" teapot made by local ceramicist Lilian Wu (example pictured above). Each teapot is one-of-a-kind!",
      },
      {
        state: "bold",
        title: "🏺 Annual, Locally Made Teaware",
        subtitle:
          "Receive handmade teaware, like tea cups & tea pets, every year on the winter solstice. Over time, you'll receive an entire tea set!",
      },
      {
        state: "bold",
        title: "🌱 Brooklyn Tea Tour",
        subtitle: "Tour the tea warehouse of DONA, an independent tea company based in Bushwick.",
      },
      {
        state: "bold",
        title: "🛒 FREE Merch",
        subtitle:
          "All items on our online merch store are 100% free (up to $100 per year). Shipping is free :)",
      },
      {
        state: "bold",
        title: "➕ All Big Steeper Perks",
        subtitle:
          "Tea ceremonies, tea towel, and Ambient Church ticket giveaways.",
      },
      {
        state: "bold",
        title: "➕ All Steeper Perks",
        subtitle: "bōcha issues, curated teas, and enamel mug.",
      },
      {
        state: "bold",
        title: "➕ All Sipper Perks",
        subtitle: "Voting, discounts, town halls, and a sticker.",
      },
    ],
  },
];

// Description below tiers

const membersDescription = `
<div>
<b>To gift a membership:</b> simply sign up with your own info and reply to your welcome email with the giftee's info.
</div>
<div>
<b>For those outside the US:</b> due to high shipping prices, we cannot offer the perks as listed above (except for Sippers). Alternatives include less frequent shipments and/or increasing your monthly contribution amount. Reach out to miles@theteastand.org and we'll work something out!
</div>
<div class="section-separator">
<img src="/assets/images/spiral.svg" alt="" role="presentation">
</div>
<div>
<b>We are so grateful to all of our supporters:</b>
</div>
<div>
Moustafa Abdelaziz, Sam Aberbuch, Robin Achtstetter, Shamile Aldossary, Hannah Alexander, Eric Alvarez, Jade Ammeen, Arlene Arevalo, Maria Paula Arriaga, Arlou Arteta, Ben Averbuch, Arnie, Jess Balgobin, Tim Bannister, Vasilisa Bashlovkina, Ziggy Bee, Alex Bender, Amory Benjamin, Nat Berman, Micah Bernat, Tanya Bhatia, Mat Bibik, Casey Bivens, Veronica Blackwell, Alexander Blaha, Josie Bradshaw, William Braxton, Autumn Brown, Tip Bulante, Peter Camardo, Jennifer Calandra, Carmen, Timothy Chacko, Tami Chaize, Kristen Chen, Jac Clayton, Elliot Cosco, Clare Cullinan, Sabar Dasgupta, Steven DeGroot, Josh DeSieno, Kaitlin Deveau, Nick Deveau, Clay Devlin, Allyssa Dezaldivar, Amaya Dickson, Lynn Dreifus, Mack Drummond, Tony Edelstein, Lauren Espinola, Andrew Faber, Hugh Ferguson, Aery Foist, Zoe Fortune, Andrea Garcia, Eli Goldman, Kendall Greene, Elizabeth Gruber, Emma Gubitz, Leighanne Guettler, Emma Hancock, Caroline Hanlon, Dewi Harjanto, Nadine Hemming, Liz Hendy, Sebastian Hodge, Mokarram Hossain, Riba Hossain, Anne Hubben, Wilson Jacobs, JW, Aidan Kaminer, Lavina Khan, Divisha Khandelwal, Izzie Kirsch, Kenny Kirsch, Nicki Klar, Paige Kloss, Daniela Kotovsky, Ariel Kovlakas, Devika Kumar, Emily LaBombard, Serena Lakhiani, Darren Lee, Tori Lee, Serena Lewin, Anna Lin, Sophia Livecchi, Taylor Maude Love, Anqi Lu, John Martin, Nikki Martinez, Charlotte McCune, Mark McGovern, Joy Minkoff, Nickon Mir, Mateo Mok, Anien Monsoon, Jim Moore, Jesse Morgan, Naqiya Motiwalla, Taher Motiwalla, David Myers, Max Nadelman, Mae Nagusky, Kelly Nagusky, Stephen New, Isa Nicdao, Michelle Nip, Ray Orr, Matti Parone, Varun Patel, Zachary Paul, Grayson Pike, Addy Pedro, Noel Peng, Amira R, Momo Ramstedt, Kate Revels, Elliot Richardson, Ella Richmond, Hannah Rigoglioso, Aidan Ryan, Noah Sai, Natalie Sears, Jada Shannon, Juniper Sokolov, Yelena Sokolov, Juliet Shen, Kathryn Stadt, Peter Steele, Janice Steele, Julia Strout, Elton Sun, Aimee Tadmore, Nick Tobier, Charmaine Thomas, Tanner Tomasi, Jean Paul Torre, Finn Trondson, Rebecca Urena, Adin Vashi, Lucas Vickers, Thinh Vu, Hannah Weisz, Edmund White, Val Yang, Joellene Yap, Josh You, Zack Young, Jen Zafra, Sarah Zigler
</div>
<div>
<b><a href='/a-note-from-miles' class='link'>You can find my privilege statement here.</a></b>
</div>
`;

// ------------------------------------------ Perpetual Brew  ------------------------------------------

// Park Popups (homepage "Next Park Popup" section, below the hero text)
//
// Notes:
// parkPopups is a list of events, in any order.  The homepage shows the first
// one that hasn't ended yet (a popup that is happening right now still counts).
// If every popup is over, or the list is empty, the section hides itself.
//
// Each popup:
// day - "YYYY-MM-DD"
// startTime / endTime - "HH:MM" in New York time (ET)
// host - string, name of whoever is hosting (optional)
// location - { name, url }, linked to a map (optional, overrides the default)
// lat / lon - coordinates for the weather forecast (optional, override the default)
//
// parkPopupDefaults fills in location / lat / lon for any popup that omits them.
// NOTE: the popups below are placeholders. Update them.
const parkPopupDefaults = {
  location: {
    name: "Maria Hernandez Park",
    url: "https://maps.app.goo.gl/H2d4RDPAAC3yRDmR8",
  },
  lat: 40.704011,
  lon: -73.922854,
};

const parkPopups = [
  {
    day: "2026-12-13",
    startTime: "12:00",
    endTime: "16:00",
    host: "TBD",
  },
];

// Featured section (homepage, directly below the Next Park Popup)
//
// Notes:
// title - string, rendered as plain text
// copy - string, raw HTML (e.g. "<p>Hello <b>there</b></p>")
// buttonText / buttonLink - the button is only shown when both are set
// The section hides itself if this is null, or if title and copy are both empty.
// NOTE: buttonLink is still a placeholder. Update it.
const featuredSection = {
  title: "bōcha issue 6",
  copy: `
    <p>issue 5 of our quarterly, riso-printed zine features interviews, poems, tea guides, maps, and more — all rooted in our work of serving free tea for all.</p>
    <p>for $9+/mo, you can receive every issue of bōcha delivered to your door, along with curated seasonal teas and several other perks!</p>
  `,
  buttonText: "subscribe + support →",
  buttonLink: "https://www.theteastand.org/", // TODO: replace with the real subscribe link
};

// Perpetual Brew Schedule
//
// Notes:
// dayInISOFormat - "YYYY-MM-DD"
// startTime / endTime - "HH:MM" in New York time (ET)
// host - string, name of whoever is hosting that day

// Coordinates used for the weather forecast
const perpetualBrewLat = 40.704011;
const perpetualBrewLon = -73.922854;
const perpetualBrewCupsServed = 2002;
const perpetualBrewSchedule = [
  {
    day: "2026-04-01",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-02",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-03",
    host: "Paige",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-04",
    host: "Mattie",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-05",
    host: "Andrea & Noah",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-06",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-07",
    host: "Aimee",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-08",
    host: "Paige",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-09",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-10",
    host: "Ziggy",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-11",
    host: "???",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-12",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-13",
    host: "Mattie",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-14",
    host: "Juno (12-4pm), Miles (4-6pm)",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-15",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-16",
    host: "Andrea",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-17",
    host: "Ziggy",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-18",
    host: "Mae",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-19",
    host: "Aimee",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-20",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-20",
    host: "Nickon & Noah",
    startTime: "19:00",
    endTime: "21:00",
  },
  {
    day: "2026-04-21",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-22",
    host: "???",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-23",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-24",
    host: "Noah",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-25",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-26",
    host: "Andrea & Noah",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-27",
    host: "Syd",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-28",
    host: "Sarah",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-29",
    host: "Miles",
    startTime: "12:00",
    endTime: "18:00",
  },
  {
    day: "2026-04-30",
    host: "Everyone",
    startTime: "06:00",
    endTime: "20:00",
  },
];
