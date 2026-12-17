// Fictional scenarios. Each tuple holds the action, description, selected observations and a possible interpretation.
// "without" describes a different action. Only that branch contributes to the running profile.
const journeys = {
  meta: {
    name:'Instagram', choice:0, change:'Try without liking', restore:'Like Webb’s post',
    without:['Luka keeps |scrolling.', 'Luka sees Webb’s photo of Split at sunset and scrolls past without tapping the heart.',
      ['eye','Action','Post viewed','users','Author','Webb','map-pin','Post tag','Split, Croatia'],
      'Instagram can still register a view. It has less evidence that Luka wants to see more from Webb.'],
    steps:[
      ['Luka likes a |friend’s post.', 'His friend Webb just shared a sunset from Split, Croatia. Luka double-taps the photo.',
        ['heart','Action','Post liked','users','Connection','Webb · Friend','map-pin','Post tag','Split, Croatia'],
        'Instagram might show Luka more posts from Webb. The Split tag is on Webb’s photo. It doesn’t reveal Luka’s location.'],
      ['He watches |a Reel.', 'A creator climbs Marjan Hill above Split. Luka watches the Reel to see the view from the top.',
        ['play-circle','Action','Reel played','mountains','Topic','Hiking','user-circle','Creator','@ines.walks'],
        'Instagram could suggest more trail videos. It’s hard to tell whether Luka came for the hike or the view of Split.'],
      ['He saves a |chess meetup.', 'Luka saves a post about an evening of outdoor chess on Split’s waterfront.',
        ['bookmark','Action','Post saved','users','Event','Open chess night','map-pin','Post tag','Riva, Split'],
        'A save could point to a lasting interest in chess. Luka might also just need the meeting spot for this trip.'],
      ['He opens |an advert.', 'Luka taps a sponsored post for a canvas daypack that looks handy for the hike.',
        ['cursor-click','Action','Ad tapped','storefront','Advertiser','Roam Supply','shopping-bag','Product','Daypack'],
        'Instagram could predict that Luka will click other ads for outdoor gear. It doesn’t know from this tap whether he bought the bag.'],
      ['His feed |changes.', 'A suggested post shows a swimming spot below Marjan. Luka pauses to take a look.',
        ['eye','Action','Post viewed','sparkle','Placement','Suggested post','globe','Topic','Split beaches'],
        'Several posts now point to Split. Instagram could use his response to this suggestion to decide which travel posts to show next.']
    ]
  },
  tiktok: {
    name:'TikTok', choice:1, change:'Skip the replay', restore:'Replay the clip',
    without:['He skips |the replay.', 'The video loops. A second later Luka swipes to the next clip.',
      ['hand-arrow-up','Action','Swiped away','clock','Second watch','1 second','video','Clip length','12 seconds'],
      'TikTok still saw a full first watch. A quick swipe gives it less reason to treat the clip as a favourite.'],
    steps:[
      ['Luka watches |a trail clip.', 'Luka watches all twelve seconds of a hike through the pines on Marjan Hill in Split.',
        ['clock','Watch time','12 seconds','check-circle','Completion','100%','video','Video','Marjan hike'],
        'TikTok may predict Luka will finish similar videos. It has a signal about his interests before he taps like.'],
      ['He watches |it again.', 'The clip loops. Luka watches again to spot a turn in the trail.',
        ['repeat','Replays','1 replay','clock','Total time','24 seconds','video','Clip length','12 seconds'],
        'A second watch can look like strong interest in hiking. TikTok can measure the extra time but can’t tell why Luka stayed.'],
      ['He follows |the creator.', 'Luka follows Ines for more hiking routes along the Croatian coast.',
        ['user-plus','Action','Followed','users','Account','@ines.walks','mountains','Context','Hiking video'],
        'The follow links Luka to a creator. TikTok could suggest other hikers followed by the same audience.'],
      ['He syncs |his contacts.', 'Luka chooses to connect Facebook friends. TikTok finds a matching account for Webb.',
        ['address-book','Permission','Friends synced','share-network','Source','Facebook','user-check','Match','Webb'],
        'With this permission, TikTok can suggest someone Luka may know. Watching the hike alone would not reveal his Facebook friends.'],
      ['He taps |a hiking ad.', 'A guided walk at sunset appears in the feed. Luka taps to check the route.',
        ['cursor-click','Action','Ad tapped','target','Campaign','Guided hikes','globe','Placement','For You'],
        'TikTok could use the tap to estimate interest in other outdoor tours. The tap alone tells TikTok little about whether Luka booked.']
    ]
  },
  booking: {
    name:'Booking.com', choice:1, change:'Remove pool filter', restore:'Add pool filter',
    without:['He leaves |options open.', 'Luka browses all available stays instead of filtering for a pool.',
      ['buildings','Results','All stays','calendar','Length','2 nights','users','Guests','2 adults'],
      'Booking.com can use the trip details to rank available rooms. This search gives no explicit preference for a pool.'],
    steps:[
      ['Luka searches |for a stay.', 'He enters Split, Croatia, selects two adults and picks two nights in June.',
        ['magnifying-glass','Destination','Split','calendar','Dates','12–14 June','users','Travellers','2 adults'],
        'Booking.com can use the search to estimate what accommodation will fit this trip. Searching is different from making a reservation.'],
      ['He filters |for a pool.', 'Luka narrows the search to hotels with a swimming pool. A pool with a sea view catches his eye.',
        ['funnel','Filter','Swimming pool','buildings','Property type','Hotel','map-pin','Area','Split'],
        'The filter gives a direct clue about this trip. A preference for pools on future trips would still be a prediction.'],
      ['He compares |two hotels.', 'He opens Villa Bura, checks a second hotel and returns to Villa Bura to see the room again.',
        ['eye','Pages viewed','2 properties','repeat','Repeat view','Villa Bura','bed','Room','Double room'],
        'Repeat visits can help a ranking system estimate which property Luka prefers, even before he books.'],
      ['He books |the room.', 'Luka confirms a double room at Villa Bura. The trip now appears under his bookings.',
        ['check-circle','Reservation','Confirmed','calendar','Stay','2 nights','credit-card','Total','€284'],
        'A reservation is stronger evidence of a choice. Booking.com also describes assessing transactions for fraud risk.'],
      ['He checks |a new offer.', 'Later, Luka opens his loyalty offers. He spots a discount on the island of Brač.',
        ['star','Programme','Genius','eye','Action','Offer viewed','map-pin','Destination','Brač'],
        'Past stays and activity can help estimate whether Luka will book again and which promotions could appeal to him.']
    ]
  },
  google: {
    name:'Google', choice:1, change:'Turn off location', restore:'Share location',
    without:['He leaves |location off.', 'Luka types the name of the waterfront into Maps to find a place to play chess.',
      ['magnifying-glass','Search','Chess café Riva','map-pin','Place typed','Riva, Split','map-pin-line','GPS access','Off'],
      'Maps can use the waterfront in Luka’s query to rank cafés. This search supplies no precise GPS fix.'],
    steps:[
      ['Luka looks up |Split.', 'He types “Split in two days” and opens a guide to the old town.',
        ['magnifying-glass','Search','Split in two days','cursor-click','Clicked result','City guide','globe','Service','Search'],
        'Google may use the query and click to rank travel results. Looking up Split doesn’t mean Luka is there.'],
      ['He searches |nearby.', 'Once in Split, Luka lets Maps use his location to look for a chess café near him.',
        ['map-pin','Location','Riva, Split','device-mobile','Source','Device location','magnifying-glass','Search','Chess café near me'],
        'Maps can estimate which cafés are within walking distance. This time Luka shared a device location as well as a search.'],
      ['He opens |a chess café.', 'Luka checks the photos for outdoor boards and looks up when the café closes.',
        ['storefront','Place','Café Skakač','eye','Viewed','Photos and hours','map-pin','Category','Chess café'],
        'Opening the listing gives Maps another clue about the places Luka likes. It cannot confirm he went inside.'],
      ['He watches |a trail guide.', 'On YouTube, Luka searches for a hike on Marjan Hill and watches a local guide walk the route.',
        ['magnifying-glass','Query','Marjan hike','play-circle','Viewed','Trail guide','video','Service','YouTube'],
        'Depending on his history settings, YouTube could use the search and the watch to recommend other hiking guides.'],
      ['He plans |a day trip.', 'Luka looks for a day trip from Split and opens a guide to taking the ferry to Brač.',
        ['magnifying-glass','Query','Split day trips','cursor-click','Opened','Ferry to Brač','globe','Service','Search'],
        'Google can use this click to rank island guides higher in future searches. The click alone doesn’t confirm a ferry ticket.']
    ]
  },
  amazon: {
    name:'Amazon', choice:2, change:'Skip adding to cart', restore:'Add the bag',
    without:['He keeps |browsing.', 'He looks at the bag but leaves his cart empty.',
      ['eye','Viewed','Canvas daypack','shopping-cart','Cart','Empty','tag','Price seen','€59.90'],
      'The product view can still inform recommendations. There is no cart addition to suggest stronger buying intent.'],
    steps:[
      ['Luka needs |a daypack.', 'Luka searches for a small hiking backpack to take up Marjan Hill.',
        ['magnifying-glass','Query','Hiking backpack','shopping-bag','Category','Hiking','eye','Page','Search results'],
        'Amazon can use the search to suggest outdoor gear. Luka hasn’t told the store where he’s going.'],
      ['He inspects |a bag.', 'Luka opens a tan canvas backpack and checks whether his travel chess set will fit inside.',
        ['eye','Product viewed','Canvas daypack','tag','Price','€59.90','shopping-bag','Size','20 litres'],
        'Amazon can use a recently viewed product to estimate which other bags Luka may want to see.'],
      ['He adds it |to his cart.', 'Luka puts the bag in his cart while he compares the price.',
        ['shopping-cart','Action','Added to cart','shopping-bag','Item','Canvas daypack','stack','Quantity','1'],
        'A cart addition can signal stronger interest than a product view. Luka still hasn’t bought anything.'],
      ['He places |an order.', 'After comparing options, Luka decides on the canvas bag and orders it.',
        ['check-circle','Order','Confirmed','shopping-bag','Product','Canvas daypack','credit-card','Price','€59.90'],
        'A purchase becomes part of Luka’s order history. Amazon can use rules or models to select related products.'],
      ['He sees |travel picks.', 'On his next visit Luka sees a suggestion for packing cubes and opens it.',
        ['sparkle','Placement','Home page','cursor-click','Product tap','Packing cubes','tag','Category','Travel accessories'],
        'This is one way a store could use shopping history. The new click can influence future suggestions.']
    ]
  },
  apple: {
    name:'App Store', choice:2, change:'Keep ad sharing off', restore:'Enable personalised ads',
    without:['He leaves |ad sharing off.', 'Luka leaves Personalised Ads switched off in Apple Advertising settings.',
      ['sliders-horizontal','Ad setting','Off','device-mobile','Device','iPhone','shield-check','Segment sent','No'],
      'Apple distinguishes grouping users from sending that group to Apple Ads. It says the latter requires an opt-in.'],
    steps:[
      ['Luka wants |a chess app.', 'Luka spots a collection of chess puzzles he could solve offline on the way to Split.',
        ['storefront','Page','Today','cursor-click','App viewed','Chess Pocket','game-controller','Category','Games'],
        'Apple can use activity on the App Store to choose which games to feature for Luka next.'],
      ['He gets |the game.', 'Luka taps Get. The puzzle app joins the apps on his account.',
        ['cloud-arrow-down','Download','Chess Pocket','user-circle','Account','Luka','game-controller','Category','Games'],
        'A download could suggest an interest in chess. It tells Apple little about how good a player Luka is.'],
      ['He enables |personalised ads.', 'Luka opts in to personalised advertising. Apple can now pass audience information to Apple Ads.',
        ['sliders-horizontal','Ad setting','On','device-mobile','Device','iPhone','users','Segment size','At least 5,000'],
        'Eligible downloads and account details can help Apple group users. The audience label describes a group that includes Luka.'],
      ['He buys |a trail map.', 'Luka buys an offline hiking guide before heading up Marjan Hill.',
        ['shopping-bag','App purchase','Trail Maps','tag','Price','€3.99','globe','Category','Travel'],
        'The purchase could lead to suggestions for other travel tools. The purchase alone doesn’t reveal which trail Luka took.'],
      ['He finds |a padel app.', 'Back on Today, Luka opens an app for finding padel courts while travelling.',
        ['eye','Collection','On the move','cursor-click','Opened','Padel Finder','tennis-ball','Category','Sports'],
        'Opening the listing may inform sports app recommendations. Those suggestions can still appear with personalised ads turned off.']
    ]
  },
  linkedin: {
    name:'LinkedIn', choice:2, change:'Try without saving', restore:'Save the post',
    without:['He reads |and moves on.', 'Luka reads the post about research APIs and scrolls on without saving it.',
      ['eye','Action','Post viewed','article','Topic','Research APIs','bookmark-simple','Saved','No'],
      'LinkedIn still has a view to work with. It has less evidence that Luka wants to return to the topic.'],
    steps:[
      ['Luka updates |his profile.', 'Luka adds a line about auditing recommendation systems to his PhD profile at the University of St. Gallen.',
        ['graduation-cap','Role','PhD candidate','buildings','University','St. Gallen','article','Added topic','Algorithm audits'],
        'LinkedIn could infer a skill in algorithm auditing even if Luka never adds it to his list of skills.'],
      ['He opens |a study.', 'A post asks whether research APIs show the same videos people see in their feeds. Luka opens it.',
        ['cursor-click','Action','Post opened','article','Topic','Research APIs','newspaper','Placement','Feed'],
        'LinkedIn could give more weight to posts about platform research when ranking Luka’s feed.'],
      ['He saves |the post.', 'Luka bookmarks the study to discuss it with the Interactions group.',
        ['bookmark-simple','Action','Post saved','article','Topic','Research APIs','users','Author','Open Feed Lab'],
        'A save could suggest sustained interest in the topic. LinkedIn sees the bookmark, but it can’t see Luka’s plan for a discussion.'],
      ['He follows |the lab.', 'Luka follows the research group that posted the study to keep up with its audits.',
        ['user-plus','Action','Followed','buildings','Page','Open Feed Lab','flask','Field','Platform research'],
        'Following the lab creates a direct connection. LinkedIn could show its updates or suggest groups with similar audiences.'],
      ['He sees |another audit.', 'A suggested post compares two video feeds. Luka opens the researchers’ methods.',
        ['sparkle','Placement','Suggested post','cursor-click','Opened','Study methods','article','Topic','Feed auditing'],
        'His profile and reading history could both explain this suggestion. The new click can shape the next set of recommendations.']
    ]
  }
};
const storyKeys=Object.keys(journeys);
const stepAt=(key,step,changed)=>changed && journeys[key].choice===step ? journeys[key].without : journeys[key].steps[step];
const traceAt=(key,i,changed)=>journeys[key].steps.slice(0,i+1).map((_,n)=>stepAt(key,n,changed));
const tripLength=5;

const outcomes = {
  meta:['Webb’s photo, a Marjan hike and a saved chess meetup all point to Split. None of those actions establishes that Luka visited.', 'Even without the like, Luka watched a hike and saved a chess meetup. Those actions could still suggest an interest in Split.'],
  tiktok:['Luka watched a hike twice, followed the creator and tapped a tour ad. Together, they could bring more trail videos into his feed.', 'Luka skipped the replay. The full first watch, follow and ad tap could still suggest an interest in hiking.'],
  booking:['The pool filter gave a clue about this stay. The reservation turned a search for Split into a confirmed booking.', 'Luka never asked for a pool. Booking a hotel that happens to have one is weaker evidence of that preference.'],
  google:['A search suggested interest in Split. A device location later helped Maps find nearby chess cafés.', 'Luka typed the name of the waterfront. Maps could still find cafés there without a precise device location.'],
  amazon:['A cart addition signalled intent. The confirmed order later gave Amazon a stronger basis for suggesting travel accessories.', 'Luka left his cart empty at first. His later order still gave Amazon a purchase to use for recommendations.'],
  apple:['Chess, hiking and padel all left traces in the App Store. Opting in also lets Apple share an audience segment with Apple Ads.', 'Luka kept personalised ads off. His chess download, trail map purchase and padel app view can still inform App Store suggestions.'],
  linkedin:['A profile edit, a saved study and a follow could shape Luka’s feed. LinkedIn could infer a skill he never listed explicitly.', 'Luka skipped the save, but his profile, reading and follow still give LinkedIn clues about his research interests.']
};
