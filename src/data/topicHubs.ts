/**
 * Páginas de tópico: o "hub" de cada tópico de um módulo, com a lista de aulas.
 * Ex.: /basic/personal-information-introductions/introducing-yourself
 *
 * `link` deve ser igual ao link do tópico em moduleTopics.ts.
 * `slug` de cada aula é relativo ao `link` (o ModuleTopics monta `${link}/${slug}`).
 *
 * status:
 *  - "ready": a página lista as aulas e é indexada pelos buscadores.
 *  - "soon": a página mostra "em desenvolvimento", não é indexada e o card do módulo ganha o selo "Em breve".
 *    Quando o conteúdo estiver publicado, troque para "ready".
 */

export type HubIconName =
    | "BookOpen"
    | "Handshake"
    | "Smile"
    | "Flag"
    | "Users"
    | "User"
    | "Globe"
    | "Languages"
    | "Navigation"
    | "HelpCircle"
    | "MapPin"
    | "Map"
    | "Building"
    | "ArrowRight"
    | "Route"
    | "Lightbulb"
    | "CalendarClock"
    | "Tv"
    | "Sparkles"
    | "History"
    | "HeartPulse"
    | "DollarSign"
    | "PartyPopper"
    | "ShieldCheck"
    | "Wrench"
    | "Briefcase"
    | "CloudSun"
    | "Dumbbell"
    | "Calendar"
    | "CalendarDays"
    | "Clock"
    | "Film"
    | "MessageCircle"
    | "PhoneCall"
    | "ClipboardList"
    | "GraduationCap"
    | "Plane"
    | "Mail"
    | "ShoppingBag"
    | "Utensils"
    | "Target"
    | "Home";

export type HubLesson = {
    title: string;
    icon: HubIconName;
    slug: string;
};

export type TopicHub = {
    link: string;
    title: string;
    status: "ready" | "soon";
    lessons: HubLesson[];
};

/** Última aula de todo tópico. */
const REVIEW_LESSON: HubLesson = {
    title: "Quick Review & Glossary",
    icon: "Flag",
    slug: "review-and-glossary",
};

export const topicHubs: TopicHub[] = [
    {
        link: "/basic/personal-information-introductions/introducing-yourself",
        title: "Introducing Yourself in English",
        status: "ready",
        lessons: [
            { title: "Welcome to Your First English Introduction", icon: "BookOpen", slug: "welcome" },
            { title: "Saying Hello: Common Greetings", icon: "Smile", slug: "common-greetings" },
            { title: "Polite Words in Daily Conversations", icon: "User", slug: "polite-words" },
            { title: "Your Name and Basic Information", icon: "Handshake", slug: "basic-information" },
            { title: "Subject Pronouns Made Simple", icon: "Users", slug: "subject-pronouns" },
            { title: "The Verb To Be in Real Life", icon: "Languages", slug: "verb-to-be" },
            { title: "Countries and Nationalities", icon: "Globe", slug: "countries-and-nationalities" },
            { title: "Quick Review & Glossary", icon: "Flag", slug: "review-and-glossary" },
        ],
    },
    {
        link: "/basic/personal-information-introductions/starting-conversations",
        title: "Starting Conversations and Making Friends",
        status: "ready",
        lessons: [
            { title: "Breaking the Ice", icon: "Smile", slug: "breaking-the-ice" },
            { title: "Greetings and First Impressions", icon: "Handshake", slug: "greetings-and-first-impressions" },
            { title: "Introducing Yourself: Job and Hobbies", icon: "User", slug: "introducing-yourself" },
            { title: "Asking Simple Questions", icon: "Languages", slug: "asking-simple-questions" },
            { title: "Talking About Where You Are From", icon: "Globe", slug: "talking-about-origins" },
            { title: "Keeping the Conversation Going", icon: "Users", slug: "keeping-the-conversation-going" },
            { title: "Common Expressions for Friendly Talks", icon: "BookOpen", slug: "common-friendly-expressions" },
            { title: "Quick Review & Glossary", icon: "Flag", slug: "review-and-glossary" },
        ],
    },
    {
        link: "/basic/personal-information-introductions/asking-for-directions",
        title: "Asking for and Giving Directions",
        status: "ready",
        lessons: [
            { title: "Asking for Directions Politely", icon: "HelpCircle", slug: "asking-for-directions-politely" },
            { title: "Common Direction Questions", icon: "Navigation", slug: "common-direction-questions" },
            { title: "Understanding Location Instructions", icon: "MapPin", slug: "understanding-location-instructions" },
            { title: "Prepositions of Place", icon: "Map", slug: "prepositions-of-place" },
            { title: "Places Around the City", icon: "Building", slug: "places-around-the-city" },
            { title: "Giving Simple Directions", icon: "ArrowRight", slug: "giving-simple-directions" },
            { title: "Talking About Distance and Routes", icon: "Route", slug: "talking-about-distance-and-routes" },
            { title: "Quick Review & Glossary", icon: "Flag", slug: "review-and-glossary" },
        ],
    },

    // ═════════════ BÁSICO (demais módulos) ═════════════
    // Os títulos das aulas abaixo são uma proposta de currículo a partir da descrição de cada tópico.
    // Revise, ajuste e troque o status para "ready" quando as aulas estiverem publicadas.

    // — Family, Transportation and Daily Life —
    {
        link: "/basic/family-transportation-daily-life/getting-around-the-city",
        title: "Getting Around the City",
        status: "ready",
        lessons: [
            { title: "Transportation Vocabulary", icon: "Route", slug: "transportation-vocabulary" },
            { title: "Buses, Trains and the Subway", icon: "Navigation", slug: "buses-trains-subway" },
            { title: "Buying Tickets and Paying the Fare", icon: "DollarSign", slug: "tickets-and-fares" },
            { title: "Telling the Time and Schedules", icon: "Clock", slug: "times-and-schedules" },
            { title: "Asking About Routes and Stops", icon: "HelpCircle", slug: "routes-and-stops" },
            { title: "Taking a Taxi or a Ride", icon: "MapPin", slug: "taxis-and-rides" },
            { title: "Getting Around in Real Conversations", icon: "Users", slug: "getting-around-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/family-transportation-daily-life/talking-about-your-family",
        title: "Talking About Your Family",
        status: "ready",
        lessons: [
            { title: "Family Members Vocabulary", icon: "Users", slug: "family-members" },
            { title: "Introducing Your Relatives", icon: "Handshake", slug: "introducing-relatives" },
            { title: "Possessive Adjectives: My, Your, His, Her", icon: "User", slug: "possessive-adjectives" },
            { title: "Describing People in Your Family", icon: "Smile", slug: "describing-family-members" },
            { title: "Talking About Ages and Jobs", icon: "Briefcase", slug: "ages-and-jobs" },
            { title: "Asking About Someone’s Family", icon: "HelpCircle", slug: "asking-about-family" },
            { title: "Talking About Family in Real Conversations", icon: "MessageCircle", slug: "family-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/family-transportation-daily-life/daily-life-at-home",
        title: "Daily Life at Home",
        status: "ready",
        lessons: [
            { title: "Rooms and Things at Home", icon: "Home", slug: "rooms-and-things" },
            { title: "Daily Habits with the Present Simple", icon: "Languages", slug: "daily-habits" },
            { title: "Household Chores", icon: "Wrench", slug: "household-chores" },
            { title: "Adverbs of Frequency", icon: "Clock", slug: "adverbs-of-frequency" },
            { title: "Morning and Evening Routines", icon: "Calendar", slug: "morning-and-evening-routines" },
            { title: "Sharing Tasks with Family and Roommates", icon: "Users", slug: "sharing-tasks" },
            { title: "Daily Life at Home in Real Conversations", icon: "MessageCircle", slug: "home-life-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Daily Routine, Food and Clothing —
    {
        link: "/basic/daily-routine-food-clothing/daily-routine-outside-home",
        title: "Daily Routine Outside Home",
        status: "ready",
        lessons: [
            { title: "Places in Your Daily Routine", icon: "MapPin", slug: "daily-places" },
            { title: "Talking About Work and Study", icon: "Briefcase", slug: "work-and-study" },
            { title: "Days of the Week and Times of the Day", icon: "Calendar", slug: "days-and-times" },
            { title: "Prepositions of Time: At, On, In", icon: "Languages", slug: "prepositions-of-time" },
            { title: "Daily Activities Outside Home", icon: "Clock", slug: "outside-activities" },
            { title: "Asking About Someone’s Routine", icon: "HelpCircle", slug: "asking-about-routines" },
            { title: "Your Routine in Real Conversations", icon: "MessageCircle", slug: "routine-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/daily-routine-food-clothing/food-and-groceries",
        title: "Food and Groceries",
        status: "ready",
        lessons: [
            { title: "Food and Drink Vocabulary", icon: "Utensils", slug: "food-and-drink" },
            { title: "Meals of the Day", icon: "Clock", slug: "meals-of-the-day" },
            { title: "At the Supermarket", icon: "ShoppingBag", slug: "at-the-supermarket" },
            { title: "Countable and Uncountable Nouns", icon: "Languages", slug: "countable-and-uncountable" },
            { title: "Some, Any, Much and Many", icon: "Lightbulb", slug: "some-any-much-many" },
            { title: "Making a Shopping List", icon: "ClipboardList", slug: "shopping-list" },
            { title: "Food and Groceries in Real Conversations", icon: "MessageCircle", slug: "food-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/daily-routine-food-clothing/clothes-and-shopping",
        title: "Clothes and Shopping",
        status: "ready",
        lessons: [
            { title: "Clothing Vocabulary", icon: "ShoppingBag", slug: "clothing-vocabulary" },
            { title: "Colors, Sizes and Styles", icon: "Sparkles", slug: "colors-sizes-styles" },
            { title: "What Are You Wearing?", icon: "Smile", slug: "what-are-you-wearing" },
            { title: "Shopping for Clothes", icon: "Building", slug: "shopping-for-clothes" },
            { title: "Asking for Prices and Sizes", icon: "DollarSign", slug: "prices-and-sizes" },
            { title: "Choosing What to Wear", icon: "Lightbulb", slug: "choosing-what-to-wear" },
            { title: "Shopping in Real Conversations", icon: "MessageCircle", slug: "shopping-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Restaurants, Health and Leisure —
    {
        link: "/basic/restaurants-health-leisure/eating-out-and-ordering-food",
        title: "Eating Out and Ordering Food",
        status: "ready",
        lessons: [
            { title: "Restaurant Vocabulary", icon: "Utensils", slug: "restaurant-vocabulary" },
            { title: "Reading a Menu", icon: "BookOpen", slug: "reading-a-menu" },
            { title: "Ordering Food and Drinks", icon: "MessageCircle", slug: "ordering-food-and-drinks" },
            { title: "Would Like and Can I Have…?", icon: "Handshake", slug: "would-like-and-can-i-have" },
            { title: "Special Requests and Dietary Needs", icon: "HelpCircle", slug: "special-requests" },
            { title: "Paying the Bill and Tipping", icon: "DollarSign", slug: "paying-the-bill" },
            { title: "Eating Out in Real Conversations", icon: "Users", slug: "eating-out-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/restaurants-health-leisure/talking-about-health-and-feelings",
        title: "Talking About Health and Feelings",
        status: "ready",
        lessons: [
            { title: "Parts of the Body", icon: "User", slug: "parts-of-the-body" },
            { title: "Common Symptoms and Illnesses", icon: "HeartPulse", slug: "symptoms-and-illnesses" },
            { title: "How Are You Feeling?", icon: "Smile", slug: "how-are-you-feeling" },
            { title: "At the Doctor’s Office or Pharmacy", icon: "Building", slug: "doctor-and-pharmacy" },
            { title: "Giving Health Advice with Should", icon: "Lightbulb", slug: "health-advice" },
            { title: "Healthy Habits", icon: "Dumbbell", slug: "healthy-habits" },
            { title: "Health and Feelings in Real Conversations", icon: "MessageCircle", slug: "health-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/restaurants-health-leisure/leisure-and-fun-in-the-city",
        title: "Leisure and Fun in the City",
        status: "soon",
        lessons: [
            { title: "Leisure Activities Vocabulary", icon: "PartyPopper", slug: "leisure-vocabulary" },
            { title: "Places to Have Fun in the City", icon: "MapPin", slug: "places-to-have-fun" },
            { title: "Making Plans and Invitations", icon: "Calendar", slug: "plans-and-invitations" },
            { title: "Accepting and Declining Invitations", icon: "Handshake", slug: "accepting-and-declining" },
            { title: "Likes, Dislikes and Preferences", icon: "Smile", slug: "likes-and-preferences" },
            { title: "Talking About Your Weekend", icon: "CalendarDays", slug: "talking-about-your-weekend" },
            { title: "Leisure and Fun in Real Conversations", icon: "Users", slug: "leisure-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Adjectives, Travel and Experiences —
    {
        link: "/basic/adjectives-travel-experiences/describing-cities-and-places",
        title: "Describing Cities and Places",
        status: "soon",
        lessons: [
            { title: "Adjectives: The Basics", icon: "BookOpen", slug: "adjectives-basics" },
            { title: "Describing Cities", icon: "Building", slug: "describing-cities" },
            { title: "Describing Places and Landmarks", icon: "Map", slug: "places-and-landmarks" },
            { title: "Word Order: Adjective Before Noun", icon: "Languages", slug: "adjective-order" },
            { title: "Comparing Places", icon: "Lightbulb", slug: "comparing-places" },
            { title: "Giving Opinions About Places", icon: "MessageCircle", slug: "opinions-about-places" },
            { title: "Describing Places in Real Conversations", icon: "Users", slug: "places-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/adjectives-travel-experiences/planning-a-trip-and-traveling",
        title: "Planning a Trip and Traveling",
        status: "soon",
        lessons: [
            { title: "Travel Vocabulary", icon: "Plane", slug: "travel-vocabulary" },
            { title: "Planning a Trip", icon: "Calendar", slug: "planning-a-trip" },
            { title: "Packing a Suitcase", icon: "ClipboardList", slug: "packing-a-suitcase" },
            { title: "Booking Tickets and Hotels", icon: "Building", slug: "booking-tickets-and-hotels" },
            { title: "Talking About Travel Plans", icon: "CalendarClock", slug: "travel-plans" },
            { title: "Getting Around While Traveling", icon: "Route", slug: "getting-around-while-traveling" },
            { title: "Traveling in Real Conversations", icon: "Users", slug: "traveling-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/basic/adjectives-travel-experiences/reviewing-experiences-and-progress",
        title: "Reviewing Experiences and Progress",
        status: "soon",
        lessons: [
            { title: "Reviewing What You Have Learned", icon: "BookOpen", slug: "reviewing-what-you-learned" },
            { title: "Talking About Past Experiences", icon: "History", slug: "past-experiences" },
            { title: "Describing Places You Have Visited", icon: "MapPin", slug: "places-you-visited" },
            { title: "Talking About Your Daily Life", icon: "Home", slug: "daily-life-recap" },
            { title: "Talking About Your Progress", icon: "Target", slug: "talking-about-progress" },
            { title: "Setting Goals for Your Next Steps", icon: "Lightbulb", slug: "setting-goals" },
            { title: "Putting It All Together in Real Conversations", icon: "Users", slug: "putting-it-all-together" },
            REVIEW_LESSON,
        ],
    },

    // ═════════════ INTERMEDIÁRIO ═════════════
    // Os títulos das aulas abaixo são uma proposta de currículo a partir da descrição de cada tópico.
    // Revise, ajuste e troque o status para "ready" quando as aulas estiverem publicadas.

    // — Conditionals and Media Language —
    {
        link: "/intermediate/conditionals-media-language/real-possibilities",
        title: "Talking About Real Possibilities",
        status: "soon",
        lessons: [
            { title: "Zero Conditional: Facts and Routines", icon: "Lightbulb", slug: "zero-conditional" },
            { title: "First Conditional: Likely Results", icon: "CalendarClock", slug: "first-conditional" },
            { title: "If, When and Unless", icon: "Languages", slug: "if-when-unless" },
            { title: "Media Vocabulary: News, Music and Streaming", icon: "Tv", slug: "media-vocabulary" },
            { title: "Making Predictions and Promises", icon: "MessageCircle", slug: "predictions-and-promises" },
            { title: "Giving Warnings and Advice", icon: "ShieldCheck", slug: "warnings-and-advice" },
            { title: "Real Conditionals in Everyday Conversations", icon: "Users", slug: "real-conditionals-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/conditionals-media-language/unreal-situations",
        title: "Imagining Unreal Situations",
        status: "soon",
        lessons: [
            { title: "What Is the Second Conditional?", icon: "BookOpen", slug: "what-is-second-conditional" },
            { title: "Forming Second Conditional Sentences", icon: "Languages", slug: "forming-second-conditional" },
            { title: "Would and Could in Hypothetical Situations", icon: "Lightbulb", slug: "would-and-could" },
            { title: "If I Were You: Giving Advice", icon: "MessageCircle", slug: "if-i-were-you" },
            { title: "Dreams, Wishes and Imaginary Scenarios", icon: "Sparkles", slug: "dreams-and-imaginary-scenarios" },
            { title: "Movies and Series: What Would You Do?", icon: "Film", slug: "what-would-you-do" },
            { title: "Second Conditional in Real Conversations", icon: "Users", slug: "second-conditional-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/conditionals-media-language/past-regrets",
        title: "Talking About Past Regrets",
        status: "soon",
        lessons: [
            { title: "Looking Back: Talking About Regrets", icon: "History", slug: "looking-back" },
            { title: "Forming the Third Conditional", icon: "Languages", slug: "forming-third-conditional" },
            { title: "If I Had Known: Past Unreal Situations", icon: "Lightbulb", slug: "if-i-had-known" },
            { title: "Would Have, Could Have, Should Have", icon: "BookOpen", slug: "would-could-should-have" },
            { title: "Expressing Regret with Wish and If Only", icon: "HeartPulse", slug: "wish-and-if-only" },
            { title: "Regrets and Lessons in Stories and Media", icon: "Film", slug: "regrets-in-media" },
            { title: "Third Conditional in Real Conversations", icon: "Users", slug: "third-conditional-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Countries, Culture and Grammar (as pastas dos tópicos usam "countries-culture-grammar") —
    {
        link: "/intermediate/countries-culture-grammar/money-safety-and-problems",
        title: "Money, Safety and Everyday Problems",
        status: "soon",
        lessons: [
            { title: "Talking About Money and Prices", icon: "DollarSign", slug: "money-and-prices" },
            { title: "Banks, Cards and Payments", icon: "Building", slug: "banks-cards-payments" },
            { title: "Staying Safe: Rules and Warnings", icon: "ShieldCheck", slug: "staying-safe" },
            { title: "Reporting a Problem Politely", icon: "MessageCircle", slug: "reporting-a-problem" },
            { title: "Everyday Problems at Home and in the City", icon: "Wrench", slug: "everyday-problems" },
            { title: "Asking for Help in Emergencies", icon: "HelpCircle", slug: "asking-for-help" },
            { title: "Solving Problems in Real Situations", icon: "Users", slug: "solving-problems-in-real-situations" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/countries-culture-grammar/culture-and-holidays",
        title: "Culture, Holidays and Contrasts",
        status: "soon",
        lessons: [
            { title: "Holidays Around the World", icon: "Globe", slug: "holidays-around-the-world" },
            { title: "Traditions and Celebrations", icon: "PartyPopper", slug: "traditions-and-celebrations" },
            { title: "Talking About Your Culture", icon: "Users", slug: "talking-about-your-culture" },
            { title: "Contrast with But and However", icon: "Languages", slug: "but-and-however" },
            { title: "Although, Even Though and Despite", icon: "Lightbulb", slug: "although-and-despite" },
            { title: "Comparing Cultures Respectfully", icon: "Handshake", slug: "comparing-cultures" },
            { title: "Describing Holidays in Real Conversations", icon: "MessageCircle", slug: "holidays-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/countries-culture-grammar/travel-and-places",
        title: "Travel, Places and Future Plans",
        status: "soon",
        lessons: [
            { title: "Describing Places You Know", icon: "MapPin", slug: "describing-places" },
            { title: "Relative Clauses with Who, Which and That", icon: "Languages", slug: "relative-clauses" },
            { title: "Adding Details with Where and Whose", icon: "Map", slug: "where-and-whose" },
            { title: "Going To: Plans and Intentions", icon: "Target", slug: "going-to-plans" },
            { title: "Making Predictions About Trips", icon: "Lightbulb", slug: "predictions-about-trips" },
            { title: "Planning and Booking a Trip", icon: "Plane", slug: "planning-and-booking" },
            { title: "Travel Plans in Real Conversations", icon: "Users", slug: "travel-plans-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Life Experiences, Sports and Academic English —
    {
        link: "/intermediate/sports-education-academic-life/life-experiences",
        title: "Talking About Life Experiences",
        status: "soon",
        lessons: [
            { title: "Introducing the Present Perfect", icon: "BookOpen", slug: "introducing-present-perfect" },
            { title: "Forming the Present Perfect", icon: "Languages", slug: "forming-present-perfect" },
            { title: "Ever and Never: Asking About Experiences", icon: "HelpCircle", slug: "ever-and-never" },
            { title: "Already, Yet and Just", icon: "Clock", slug: "already-yet-just" },
            { title: "For and Since", icon: "Calendar", slug: "for-and-since" },
            { title: "Present Perfect vs. Past Simple", icon: "Lightbulb", slug: "present-perfect-vs-past-simple" },
            { title: "Sharing Life Experiences in Conversations", icon: "Users", slug: "sharing-experiences" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/sports-education-academic-life/important-life-events",
        title: "Important Life Events",
        status: "soon",
        lessons: [
            { title: "Life Events Vocabulary", icon: "BookOpen", slug: "life-events-vocabulary" },
            { title: "Past Simple: Telling What Happened", icon: "History", slug: "past-simple" },
            { title: "Past Continuous: What Was Happening", icon: "Clock", slug: "past-continuous" },
            { title: "When and While", icon: "Languages", slug: "when-and-while" },
            { title: "Time Expressions for the Past", icon: "Calendar", slug: "past-time-expressions" },
            { title: "Telling a Story in the Past", icon: "MessageCircle", slug: "telling-a-story" },
            { title: "Important Moments in Real Conversations", icon: "Users", slug: "important-moments-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/sports-education-academic-life/academic-presentations",
        title: "Academic and Professional Presentations",
        status: "soon",
        lessons: [
            { title: "Academic Vocabulary Essentials", icon: "GraduationCap", slug: "academic-vocabulary" },
            { title: "Talking About Studies and Subjects", icon: "BookOpen", slug: "studies-and-subjects" },
            { title: "Structuring a Short Presentation", icon: "ClipboardList", slug: "structuring-a-presentation" },
            { title: "Phrases to Open and Close", icon: "MessageCircle", slug: "opening-and-closing-phrases" },
            { title: "Describing Results", icon: "Lightbulb", slug: "describing-results" },
            { title: "Verb Tenses in Presentations", icon: "Languages", slug: "tenses-in-presentations" },
            { title: "Answering Questions After a Presentation", icon: "HelpCircle", slug: "answering-questions" },
            REVIEW_LESSON,
        ],
    },

    // — Movies, Stories and Life Experiences —
    {
        link: "/intermediate/movies-stories-life-experiences/lets-go-to-the-movies",
        title: "Let’s Go to the Movies",
        status: "soon",
        lessons: [
            { title: "Movie Genres", icon: "Film", slug: "movie-genres" },
            { title: "People Behind the Movies", icon: "Users", slug: "people-behind-the-movies" },
            { title: "Describing a Movie", icon: "MessageCircle", slug: "describing-a-movie" },
            { title: "Adjectives for Reviews", icon: "Sparkles", slug: "adjectives-for-reviews" },
            { title: "Giving Your Opinion About Films", icon: "Lightbulb", slug: "opinion-about-films" },
            { title: "Going to the Cinema", icon: "Calendar", slug: "going-to-the-cinema" },
            { title: "Talking About Movies in Real Conversations", icon: "Tv", slug: "movies-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/movies-stories-life-experiences/id-never-done-that-before",
        title: "I’d Never Done That Before",
        status: "soon",
        lessons: [
            { title: "Why Use the Past Perfect?", icon: "BookOpen", slug: "why-past-perfect" },
            { title: "Forming the Past Perfect", icon: "Languages", slug: "forming-past-perfect" },
            { title: "Past Perfect vs. Simple Past", icon: "Lightbulb", slug: "past-perfect-vs-simple-past" },
            { title: "Before, After and By the Time", icon: "Clock", slug: "before-after-by-the-time" },
            { title: "First-Time Experiences", icon: "Sparkles", slug: "first-time-experiences" },
            { title: "Telling Stories with Two Past Events", icon: "History", slug: "telling-stories" },
            { title: "Past Perfect in Real Conversations", icon: "Users", slug: "past-perfect-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/movies-stories-life-experiences/i-used-to",
        title: "I Used To",
        status: "soon",
        lessons: [
            { title: "Past Habits and Routines", icon: "History", slug: "past-habits" },
            { title: "Used To: Forming Sentences", icon: "Languages", slug: "used-to-sentences" },
            { title: "Used To vs. Past Simple", icon: "Lightbulb", slug: "used-to-vs-past-simple" },
            { title: "Be Used To and Get Used To", icon: "Target", slug: "be-used-to-get-used-to" },
            { title: "Changes Over Time", icon: "CalendarDays", slug: "changes-over-time" },
            { title: "Adapting to New Places and Situations", icon: "MapPin", slug: "adapting-to-new-situations" },
            { title: "Talking About Your Past in Real Conversations", icon: "Users", slug: "past-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // ═════════════ AVANÇADO ═════════════

    // — Causative, Tag Questions and Indirect Speech —
    {
        link: "/advanced/causative-tag-questions-indirect-speech/we-need-to-have-it-fixed",
        title: "We Need to Have It Fixed",
        status: "soon",
        lessons: [
            { title: "What Is the Causative?", icon: "BookOpen", slug: "what-is-causative" },
            { title: "Have Something Done", icon: "Wrench", slug: "have-something-done" },
            { title: "Get Something Done", icon: "ClipboardList", slug: "get-something-done" },
            { title: "Have vs. Get: What Changes?", icon: "Lightbulb", slug: "have-vs-get" },
            { title: "Services Around Town", icon: "Building", slug: "services-around-town" },
            { title: "Repairs and Appointments", icon: "Calendar", slug: "repairs-and-appointments" },
            { title: "Causatives in Real Conversations", icon: "Users", slug: "causative-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/causative-tag-questions-indirect-speech/checking-and-asking-for-information",
        title: "Checking and Asking for Information",
        status: "soon",
        lessons: [
            { title: "Why Check Information?", icon: "BookOpen", slug: "why-check-information" },
            { title: "Forming Tag Questions", icon: "Languages", slug: "forming-tag-questions" },
            { title: "Tag Questions in Different Tenses", icon: "Clock", slug: "tag-questions-tenses" },
            { title: "Intonation: Checking or Really Asking?", icon: "MessageCircle", slug: "tag-question-intonation" },
            { title: "Indirect Questions: Being Polite", icon: "HelpCircle", slug: "indirect-questions" },
            { title: "Polite Openers: Could You Tell Me…?", icon: "Handshake", slug: "polite-openers" },
            { title: "Checking and Asking in Real Conversations", icon: "Users", slug: "checking-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/causative-tag-questions-indirect-speech/review",
        title: "Review",
        status: "soon",
        lessons: [
            { title: "Causatives: Quick Recap", icon: "Wrench", slug: "causatives-recap" },
            { title: "Tag Questions: Quick Recap", icon: "Languages", slug: "tag-questions-recap" },
            { title: "Indirect Questions: Quick Recap", icon: "HelpCircle", slug: "indirect-questions-recap" },
            { title: "Mixing the Three Structures", icon: "Lightbulb", slug: "mixing-structures" },
            { title: "Fix the Mistakes", icon: "ClipboardList", slug: "fix-the-mistakes" },
            { title: "Real-Life Situations Practice", icon: "Users", slug: "real-life-practice" },
            { title: "Speaking Challenge", icon: "MessageCircle", slug: "speaking-challenge" },
            REVIEW_LESSON,
        ],
    },

    // — Workplace English and Modal Verbs —
    {
        link: "/advanced/workplace-english-modal-verbs/thinking-about-the-next-step",
        title: "Thinking About the Next Step",
        status: "soon",
        lessons: [
            { title: "Career Vocabulary", icon: "Briefcase", slug: "career-vocabulary" },
            { title: "Job Ads and Job Titles", icon: "ClipboardList", slug: "job-ads-and-titles" },
            { title: "Talking About Your Experience", icon: "User", slug: "talking-about-experience" },
            { title: "Common Job Interview Questions", icon: "HelpCircle", slug: "interview-questions" },
            { title: "Answering with Confidence", icon: "MessageCircle", slug: "answering-with-confidence" },
            { title: "Workplace Vocabulary", icon: "Building", slug: "workplace-vocabulary" },
            { title: "Professional Conversations in Real Situations", icon: "Users", slug: "professional-conversations" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/workplace-english-modal-verbs/past-present-future-abilities",
        title: "Past, Present and Future Abilities",
        status: "soon",
        lessons: [
            { title: "Talking About Abilities", icon: "Target", slug: "talking-about-abilities" },
            { title: "Can and Can’t: Present Abilities", icon: "Lightbulb", slug: "can-and-cant" },
            { title: "Could and Couldn’t: Past Abilities", icon: "History", slug: "could-and-couldnt" },
            { title: "Was Able To and Were Able To", icon: "Clock", slug: "was-were-able-to" },
            { title: "Will Be Able To: Future Abilities", icon: "CalendarClock", slug: "will-be-able-to" },
            { title: "Describing Your Skills at Work", icon: "Briefcase", slug: "skills-at-work" },
            { title: "Abilities in Real Conversations", icon: "Users", slug: "abilities-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/workplace-english-modal-verbs/rules-why-do-we-need-them",
        title: "Rules? Why Do We Need Them?",
        status: "soon",
        lessons: [
            { title: "Rules in Daily Life and at Work", icon: "ShieldCheck", slug: "rules-in-daily-life" },
            { title: "Must: Strong Obligations", icon: "Lightbulb", slug: "must" },
            { title: "Have To: External Rules", icon: "Briefcase", slug: "have-to" },
            { title: "Should: Giving Advice", icon: "MessageCircle", slug: "should" },
            { title: "Must Not vs. Don’t Have To", icon: "Languages", slug: "must-not-vs-dont-have-to" },
            { title: "Responsibilities and Workplace Policies", icon: "ClipboardList", slug: "responsibilities-and-policies" },
            { title: "Rules and Advice in Real Conversations", icon: "Users", slug: "rules-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Future, Modals and Past Review —
    {
        link: "/advanced/future-tenses-modals-past-review/making-future-plans",
        title: "Making Future Plans",
        status: "soon",
        lessons: [
            { title: "Talking About the Future", icon: "CalendarClock", slug: "talking-about-the-future" },
            { title: "Going To: Plans and Intentions", icon: "Target", slug: "going-to" },
            { title: "Will: Decisions and Predictions", icon: "Lightbulb", slug: "will" },
            { title: "Going To vs. Will", icon: "Languages", slug: "going-to-vs-will" },
            { title: "Time Expressions for the Future", icon: "Calendar", slug: "future-time-expressions" },
            { title: "Making Plans with Friends", icon: "Users", slug: "plans-with-friends" },
            { title: "Future Plans in Real Conversations", icon: "MessageCircle", slug: "future-plans-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/future-tenses-modals-past-review/you-must-study-hard",
        title: "You Must Study Hard!",
        status: "soon",
        lessons: [
            { title: "Introduction to Modal Verbs", icon: "BookOpen", slug: "introduction-to-modals" },
            { title: "Obligation: Must and Have To", icon: "ShieldCheck", slug: "obligation" },
            { title: "Permission: Can, May and Could", icon: "Handshake", slug: "permission" },
            { title: "Possibility: May, Might and Could", icon: "Lightbulb", slug: "possibility" },
            { title: "Advice and Suggestions", icon: "MessageCircle", slug: "advice-and-suggestions" },
            { title: "Modals in Questions and Negatives", icon: "HelpCircle", slug: "modals-questions-negatives" },
            { title: "Using Modals in Real Conversations", icon: "Users", slug: "modals-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/future-tenses-modals-past-review/when-something-happened",
        title: "When Something Happened…",
        status: "soon",
        lessons: [
            { title: "Telling What Happened", icon: "History", slug: "telling-what-happened" },
            { title: "Past Simple Review", icon: "Languages", slug: "past-simple-review" },
            { title: "Past Continuous: Actions in Progress", icon: "Clock", slug: "past-continuous" },
            { title: "When and While", icon: "Lightbulb", slug: "when-and-while" },
            { title: "Interrupted Actions", icon: "CalendarClock", slug: "interrupted-actions" },
            { title: "Narrating Events in Order", icon: "Film", slug: "narrating-events" },
            { title: "Telling Stories in Real Conversations", icon: "Users", slug: "stories-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Weather, Sports and Personal Skills (as pastas dos tópicos estão em /intermediate) —
    {
        link: "/intermediate/weather-sports-personal-skills/whats-the-weather-like-there",
        title: "What's the Weather Like There?",
        status: "soon",
        lessons: [
            { title: "Weather Vocabulary", icon: "CloudSun", slug: "weather-vocabulary" },
            { title: "Seasons and Climate", icon: "Calendar", slug: "seasons-and-climate" },
            { title: "Describing the Weather Today", icon: "Globe", slug: "weather-today" },
            { title: "Present Simple: Routines and Facts", icon: "Languages", slug: "present-simple" },
            { title: "Present Continuous: Right Now", icon: "Clock", slug: "present-continuous" },
            { title: "Present Simple vs. Present Continuous", icon: "Lightbulb", slug: "present-simple-vs-continuous" },
            { title: "Weather Talk in Real Conversations", icon: "Users", slug: "weather-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/weather-sports-personal-skills/you-can-do-it",
        title: "You Can Do It!",
        status: "soon",
        lessons: [
            { title: "Sports and Leisure Vocabulary", icon: "Dumbbell", slug: "sports-vocabulary" },
            { title: "Can and Can’t: Talking About Abilities", icon: "Lightbulb", slug: "can-and-cant" },
            { title: "Asking About Abilities", icon: "HelpCircle", slug: "asking-about-abilities" },
            { title: "Likes, Dislikes and Preferences", icon: "Smile", slug: "likes-and-preferences" },
            { title: "Sports Verbs: Play, Do and Go", icon: "Languages", slug: "sports-verbs" },
            { title: "Describing Your Skills and Hobbies", icon: "User", slug: "skills-and-hobbies" },
            { title: "Abilities and Preferences in Real Conversations", icon: "Users", slug: "abilities-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/intermediate/weather-sports-personal-skills/may-i-borrow-a-lamp",
        title: "May I Borrow a Lamp?",
        status: "soon",
        lessons: [
            { title: "Objects Around the House", icon: "Home", slug: "objects-around-the-house" },
            { title: "Asking Permission with May", icon: "Handshake", slug: "may-for-permission" },
            { title: "Polite Requests: Can, Could and May", icon: "MessageCircle", slug: "polite-requests" },
            { title: "Possessive Adjectives", icon: "User", slug: "possessive-adjectives" },
            { title: "Possessive Pronouns", icon: "Languages", slug: "possessive-pronouns" },
            { title: "Borrowing and Lending Things", icon: "ArrowRight", slug: "borrowing-and-lending" },
            { title: "Permission and Possession in Real Conversations", icon: "Users", slug: "permission-in-conversation" },
            REVIEW_LESSON,
        ],
    },

    // — Real-Life Conversations and Situations —
    {
        link: "/advanced/real-life-conversations-situations/handling-everyday-conversations",
        title: "Handling Everyday Conversations",
        status: "soon",
        lessons: [
            { title: "Small Talk Basics", icon: "MessageCircle", slug: "small-talk-basics" },
            { title: "Ordering and Paying", icon: "DollarSign", slug: "ordering-and-paying" },
            { title: "Making Polite Complaints", icon: "HelpCircle", slug: "polite-complaints" },
            { title: "Responding to Questions Naturally", icon: "Smile", slug: "responding-naturally" },
            { title: "Keeping a Conversation Going", icon: "Users", slug: "keeping-a-conversation-going" },
            { title: "Useful Everyday Expressions", icon: "BookOpen", slug: "everyday-expressions" },
            { title: "Practicing Complete Dialogues", icon: "Tv", slug: "complete-dialogues" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/real-life-conversations-situations/solving-problems-and-making-requests",
        title: "Solving Problems and Making Requests",
        status: "soon",
        lessons: [
            { title: "Describing a Problem Clearly", icon: "HelpCircle", slug: "describing-a-problem" },
            { title: "Asking for Help", icon: "Handshake", slug: "asking-for-help" },
            { title: "Making Polite Requests", icon: "MessageCircle", slug: "polite-requests" },
            { title: "Negotiating Solutions", icon: "Briefcase", slug: "negotiating-solutions" },
            { title: "Phone Calls and Customer Service", icon: "PhoneCall", slug: "customer-service-calls" },
            { title: "Following Up and Confirming", icon: "ClipboardList", slug: "following-up" },
            { title: "Solving Problems in Real Situations", icon: "Users", slug: "solving-problems-in-real-situations" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/real-life-conversations-situations/expressing-opinions-and-interacting-naturally",
        title: "Expressing Opinions and Interacting Naturally",
        status: "soon",
        lessons: [
            { title: "Giving Your Opinion", icon: "Lightbulb", slug: "giving-your-opinion" },
            { title: "Agreeing and Disagreeing Politely", icon: "Handshake", slug: "agreeing-and-disagreeing" },
            { title: "Asking for Someone’s Opinion", icon: "HelpCircle", slug: "asking-for-opinions" },
            { title: "Softening and Strengthening Your Opinion", icon: "MessageCircle", slug: "softening-opinions" },
            { title: "Reacting to What Others Say", icon: "Smile", slug: "reacting" },
            { title: "Joining Group Conversations", icon: "Users", slug: "group-conversations" },
            { title: "Discussing Everyday Topics Naturally", icon: "Globe", slug: "discussing-topics" },
            REVIEW_LESSON,
        ],
    },

    // — English for Travel, Work and Daily Use —
    {
        link: "/advanced/english-for-travel-work-daily-use/english-for-travel-situations",
        title: "English for Travel Situations",
        status: "soon",
        lessons: [
            { title: "At the Airport", icon: "Plane", slug: "at-the-airport" },
            { title: "On the Plane and at Immigration", icon: "Flag", slug: "plane-and-immigration" },
            { title: "At the Hotel", icon: "Building", slug: "at-the-hotel" },
            { title: "Eating Out While Traveling", icon: "Utensils", slug: "eating-out-while-traveling" },
            { title: "Getting Around: Taxis and Public Transport", icon: "Route", slug: "getting-around" },
            { title: "Asking for Help While Traveling", icon: "HelpCircle", slug: "asking-for-help" },
            { title: "Travel Situations in Real Conversations", icon: "Users", slug: "travel-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/english-for-travel-work-daily-use/english-for-the-workplace",
        title: "English for the Workplace",
        status: "soon",
        lessons: [
            { title: "Introducing Yourself at Work", icon: "Handshake", slug: "introducing-yourself-at-work" },
            { title: "Meetings: Speaking and Participating", icon: "Users", slug: "meetings" },
            { title: "Simple Work Emails", icon: "Mail", slug: "simple-emails" },
            { title: "Making Requests at Work", icon: "MessageCircle", slug: "requests-at-work" },
            { title: "Reporting Problems and Finding Solutions", icon: "Wrench", slug: "problems-and-solutions" },
            { title: "Phone Calls at Work", icon: "PhoneCall", slug: "phone-calls" },
            { title: "Workplace Situations in Real Conversations", icon: "Briefcase", slug: "workplace-in-conversation" },
            REVIEW_LESSON,
        ],
    },
    {
        link: "/advanced/english-for-travel-work-daily-use/english-for-everyday-life",
        title: "English for Everyday Life",
        status: "soon",
        lessons: [
            { title: "Services and Appointments", icon: "Calendar", slug: "services-and-appointments" },
            { title: "Shopping and Returns", icon: "ShoppingBag", slug: "shopping-and-returns" },
            { title: "Making Decisions", icon: "Lightbulb", slug: "making-decisions" },
            { title: "Quick Everyday Conversations", icon: "MessageCircle", slug: "quick-conversations" },
            { title: "Banks, Post Office and Public Services", icon: "Building", slug: "public-services" },
            { title: "Handling Unexpected Situations", icon: "HelpCircle", slug: "unexpected-situations" },
            { title: "Everyday Life in Real Conversations", icon: "Users", slug: "everyday-life-in-conversation" },
            REVIEW_LESSON,
        ],
    },
];

/** Retorna o hub ou undefined. Usado para saber o status de um tópico. */
export function findTopicHub(link: string): TopicHub | undefined {
    return topicHubs.find((hub) => hub.link === link);
}

/** Falha de propósito no build se o hub não estiver cadastrado. */
export function getTopicHub(link: string): TopicHub {
    const hub = findTopicHub(link);
    if (!hub) {
        throw new Error(`Hub "${link}" não encontrado em src/data/topicHubs.ts.`);
    }
    return hub;
}