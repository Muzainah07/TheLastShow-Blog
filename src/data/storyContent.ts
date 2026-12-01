export interface Photograph {
  id: string;
  url: string;
  caption: string;
  alt: string;
  credit: string;
}

export interface ProjectContent {
  title: string;
  subtitle: string;
  author: string;
  email: string;
  profession: string;
  bio: string;
  introduction: string;
  storyTitle: string;
  storyParagraphs: string[];
  photographs: Photograph[];
}

export const projectData: ProjectContent = {
  title: "THE THINGS WE WALK PAST",
  subtitle: "A photographic story about the beauty hidden in everyday moments.",
  author: "Muzainah Faisal",
  email: "muzainahfaisal.mf@gmail.com",
  profession: "Computer Scientist",
  bio: "Computer Scientist and photography enthusiast exploring the miniature poetic details of everyday life.",
  introduction: "We spend our days rushing from one destination to the next, eyes fixed on screens or distant horizons. In our haste, we step past entire worlds unfolding right beside us: the amber glow of late afternoon sun catching dust on a brick wall, raindrops pooling on weathered pavement, or a forgotten chair resting quietly in an alleyway. This project is an invitation to slow down, look closer, and notice the extraordinary grace hidden within the ordinary.",
  storyTitle: "THE BEAUTY WE NEVER NOTICED",
  storyParagraphs: [
    "Morning in the city usually begins with a frantic rhythm—the sharp chime of alarms, footsteps echoing against concrete stairwells, and the muffled hum of traffic waiting at red lights. But if you step outside ten minutes early and leave your headphones in your pocket, the street transforms. The air smells faintly of damp asphalt and roasted coffee beans from the corner cart. Sunlight does not merely illuminate buildings; it carves glowing geometric shapes across brick facades, turning peeling paint and rusted iron fire escapes into temporary exhibitions of light and texture.",
    "As you turn down smaller side streets where delivery trucks haven't yet clogged the lane, the pace slows further. A potted fern on a windowsill catches the slanting morning rays, casting intricate green shadows against white stucco. Further along, a weathered wooden bench sits empty beneath the skeletal branches of an autumn sycamore. It is an ordinary object, yet it holds the weight of countless unrecorded conversations, quiet phone calls, and moments of solitude shared by strangers whose names will never be known.",
    "The real turning point arrives not with a dramatic event, but in a moment of unexpected stillness during a sudden midday downpour. Caught without an umbrella under the corrugated metal awning of a closed flower shop, I watched the street blur behind vertical streams of rain. Puddles on the pavement became shifting mirrors reflecting red tail lights and neon signs. For five minutes, the roar of the city melted into the rhythmic patter of water hitting tin. People hurried past under bright nylon umbrellas, heads down against the chill, completely unaware of the cinematic stillness happening right beneath their feet.",
    "When the rain cleared and left the air crisp and smelling of wet soil, I realized that photography isn't about chasing rare spectacles across the globe. It is about paying attention to the texture of the present. The worn steps of a corner bookstore, the bright yellow petals of a dandelion pushing through a sidewalk crack, the curve of a stranger's shoulder as they wait for the crosswalk sign to change—these are the quiet notes of our daily symphony. If we stop walking past them, we find that everyday life is already full of poetry."
  ],
  photographs: [
    {
      id: "photo-1",
      url: "https://images.unsplash.com/photo-1477959858617-67f30bc47b16?q=80&w=1200&auto=format&fit=crop",
      caption: "Early morning sunlight cutting across downtown rooftops and awakening the quiet streets.",
      alt: "Morning sunlight on city street",
      credit: "Unsplash"
    },
    {
      id: "photo-2",
      url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1200&auto=format&fit=crop",
      caption: "Raindrops pooling on weathered pavement, reflecting the muted colors of the city.",
      alt: "Raindrops on city pavement",
      credit: "Unsplash"
    },
    {
      id: "photo-3",
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      caption: "Glass facades catching the sharp, geometric angles of midday light.",
      alt: "Modern architecture and sunlight",
      credit: "Unsplash"
    },
    {
      id: "photo-4",
      url: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=1200&auto=format&fit=crop",
      caption: "A solitary bench waiting quietly beneath the bare branches of a late autumn tree.",
      alt: "Empty park bench in autumn",
      credit: "Unsplash"
    },
    {
      id: "photo-5",
      url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
      caption: "Faded shadows stretching across the warm brick walls of an old neighborhood shop.",
      alt: "Shadows on old brick wall",
      credit: "Unsplash"
    },
    {
      id: "photo-6",
      url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
      caption: "Filtered light illuminating dust motes inside a sunlit hallway.",
      alt: "Sunlight through dusty window",
      credit: "Unsplash"
    },
    {
      id: "photo-7",
      url: "https://images.unsplash.com/photo-1508873696983-2df5c920ac3c?q=80&w=1200&auto=format&fit=crop",
      caption: "A lone bicycle chained to a weathered iron fence on a quiet Tuesday afternoon.",
      alt: "Bicycle against iron fence",
      credit: "Unsplash"
    },
    {
      id: "photo-8",
      url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
      caption: "Golden hour glow washing over pedestrian crosswalks as evening approaches.",
      alt: "Golden hour street view",
      credit: "Unsplash"
    },
    {
      id: "photo-9",
      url: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?q=80&w=1200&auto=format&fit=crop",
      caption: "Fresh green leaves pushing upward through a crack in the concrete sidewalk.",
      alt: "Plant growing through concrete",
      credit: "Unsplash"
    },
    {
      id: "photo-10",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
      caption: "Mist lingering over a quiet neighborhood park just before sunrise.",
      alt: "Mist in park at sunrise",
      credit: "Unsplash"
    },
    {
      id: "photo-11",
      url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
      caption: "A weathered wooden doorway hinting at decades of neighborhood stories.",
      alt: "Old wooden door",
      credit: "Unsplash"
    },
    {
      id: "photo-12",
      url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop",
      caption: "Soft evening light fading across the quiet treetops at dusk.",
      alt: "Treetops at dusk",
      credit: "Unsplash"
    },
    {
      id: "photo-13",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
      caption: "Serene coastal horizon where gentle morning waves meet the shore.",
      alt: "Coastal serene horizon",
      credit: "Unsplash"
    },
    {
      id: "photo-14",
      url: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1200&auto=format&fit=crop",
      caption: "Sunlight filtering through vibrant green forest leaves in the afternoon.",
      alt: "Sunlight through forest leaves",
      credit: "Unsplash"
    },
    {
      id: "photo-15",
      url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1200&auto=format&fit=crop",
      caption: "Misty woodland morning with soft light breaking through the pines.",
      alt: "Misty woodland morning",
      credit: "Unsplash"
    },
    {
      id: "photo-16",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
      caption: "Distant mountain peaks catching the first golden rays of dawn.",
      alt: "Mountain peak at dawn",
      credit: "Unsplash"
    }
  ]
};
