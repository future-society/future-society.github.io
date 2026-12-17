// Compact, local app scenes. All displayed controls belong to the fictional interface.
const shot = (key, cls='') => `<span class="shot ${key} ${cls}"></span>`;
const logo = key => key==='meta'
  ? '<span class="insta-logo" aria-hidden="true"></span>'
  : key==='apple' ? '<span class="store-logo" aria-hidden="true"><b></b></span>' : brand(key);
const ui = (key, name) => `<span class="ui-label">${icon(key)} ${name}</span>`;
const listIcons = names => names.split(' ').map(icon).join('');
const yesHeart = '<svg class="love" viewBox="0 0 24 24"><path fill="currentColor" d="M12 22 3 13C-4 6 5-2 12 5 19-2 28 6 21 13Z"/></svg>';
const statusBar = `<div class="status-bar"><b>9:41</b><em></em><div>${listIcons('cell-signal-full wifi-high battery-full')}</div></div>`;
const appIcon = (ico,color)=>`<span class="app-icon" style="background:${color}">${icon(ico)}</span>`;
const goldStars='<span class="stars">★★★★★</span>';
const actionLine=(className,txt)=>`<div class="action-line ${className}">${txt}</div>`;
const genericBar=(pairs)=>`<div class="generic-bar">${pairs.map(([ico,txt])=>ui(ico,txt)).join('')}</div>`;
const cue = text=>`<div class="mini-cue">${text}</div>`;

function instagram(n,changed) {
  const [image,who,where,caption,likes,author]=[
    ['sunset','webb.travels','Split, Croatia','Sunset on the Riva ☀','248','sunset'],
    ['hike','ines.walks','Marjan Hill, Split','Up above Split','1,203','ines'],
    ['chess','split.chess','Riva, Split','Chess at six. Join us!','712','chess'],
    ['bag','roam.supply','Sponsored','Pack light. Go far.','385','bag'],
    ['beach','dalmatia.swims','Suggested for you','Below Marjan Hill','2,145','beach']
  ][n];
  const liked = !n && !changed;
  const stories=[['luka','Your story'],['sunset','webb'],['ines','ines'],['chess','chess'],['panorama','split']];
  return `<div class="ig-head"><b>Instagram</b>${listIcons('heart messenger-logo')}</div>
    <div class="stories">${stories.map(([pic,name])=>`<div><div class="story-ring">${shot(pic)}</div>${name}</div>`).join('')}</div>
    <div class="ig-author">${shot(author)}<div><b>${who}</b><small>${where}</small></div>${icon('dots-three')}</div>
    <div class="ig-pic">${shot(image)}
      ${liked?'<span class="liked-burst">'+yesHeart+'</span>':''}
      ${n===1?'<span class="reel-icon">'+icon('play')+'</span><span class="reel-progress"></span>':''}
      ${n===3?'<div class="ig-shop">Shop now '+icon('caret-right')+'</div>':''}
    </div>
    <div class="ig-actions">${liked?yesHeart:icon('heart')}${listIcons('chat-circle paper-plane-tilt')}${n===2?'<span class="saved"></span>':icon('bookmark-simple')}</div>
    <div class="ig-caption"><b>${!n&&changed?'247':likes} likes</b><div><b>${who}</b> ${caption}</div></div>
    <div class="ig-bar">${listIcons('house magnifying-glass plus-square film-slate')}${shot('luka')}</div>`;
}
function tiktok(n,changed) {
  const match=n===3;
  const [pic,title,account,progress] = [
    ['hike','Above Split in twelve seconds','ines.walks',100],
    changed?['panorama','A day in Split','split.strolls',8]:['hike','Above Split in twelve seconds','ines.walks',100],
    ['hike','Follow for more coastal trails','ines.walks',63],
    ['hike','Marjan Hill from the trail','ines.walks',76],
    ['sunset','Sponsored · Sunset hikes in Split','marjan.walks',55]
  ][n];
  return `<div class="tt-body">${shot(pic)}
    <div class="tt-labels">${icon('television-simple')}<span>Following</span><b>For You</b>${icon('magnifying-glass')}</div>
    <div class="tt-actions"><div>${shot(n===4?'sunset':n===1&&changed?'panorama':'ines')}<em>${n===2?'✓':'+'}</em></div>
      ${yesHeart}<b>24.6K</b>${icon('chat-circle-dots')}<b>391</b>${icon('bookmark-simple')}<b>1,037</b>${icon('share-fat')}<b>582</b></div>
    <div class="tt-caption"><b>@${account}</b>${title}<br>#split #croatia #hiking
      ${n===4?actionLine('tt-shop','View route'):('<small>'+icon('music-notes')+' Original sound · '+account+'</small>')}</div>
    <div class="tt-time"><b style="width:${progress}%"></b></div>
    ${n===1&&!changed?cue(ui('repeat','Replaying')):''}
    ${match?`<div class="match-sheet"><i></i><strong>Find friends</strong><p>Facebook friends synced</p><div>${shot('sunset')}<b>Webb</b><span>Follow</span></div></div>`:''}
    </div><div class="tt-bar">${icon('house')}${icon('users')}<b>+</b>${icon('chat-circle-dots')}${icon('user')}</div>`;
}
function booking(n,changed) {
  const hotel=(pic,name,rate,price)=>`<div class="hotel">${shot(pic)}<div>
    <b>${name}</b> ${goldStars}<div><em>${rate}</em> Fabulous</div>
    <small>Split · City centre</small><strong>€${price}</strong>
    <small>2 nights, 2 adults</small></div>${icon('heart')}</div>`;
  const header=`<div class="bk-head"><div>Booking.com ${icon('bell')}</div><span>${ui('bed','Stays')}${ui('airplane-tilt','Flights')}${ui('car','Car rental')}</span></div>`;
  const results=`<div class="bk-query">${ui('magnifying-glass','Split, Croatia')}<small>12 Jun – 14 Jun · 2 adults</small></div>
     <div class="bk-filters">${ui('sort-ascending','Sort')}${ui('funnel','Filter')}${ui('map-trifold','Map')}</div>
     <div class="bk-content">
     ${n===1?'<span class="filter-chip">'+(changed?'All properties':'✓ Swimming pool')+'</span>':'<b>Stays in Split</b>'}
     ${hotel('pool','Villa Bura','8.9','284')}${hotel('room','Hotel Val','8.7','316')}
     </div>`;
  const details=`<div class="bk-content">
    <b class="hotel-title">Villa Bura ${goldStars}</b>
    <div class="blue-place">${ui('map-pin','Split, Croatia')}</div>
    ${shot('room','hero-pic')}<div class="hotel-summary"><b>Double room</b>${ui('users','2 adults · 2 nights')}<small>Free cancellation</small><strong>€284</strong></div>
    ${actionLine('blue','Reserve')}</div>`;
  const confirmed=`<div class="bk-content confirmation">${icon('check-circle')}<b>Booking confirmed</b><small>12 – 14 June · Split</small>${shot('pool','hero-pic')}<strong>Villa Bura</strong>Double room · 2 adults<div>Total price <b>€284</b></div></div>`;
  const offer=`<div class="bk-content"><div class="genius">Genius<small>Your travel rewards</small></div><b class="hotel-title">Deals for you</b>
    ${shot('beach','hero-pic')}<b>Brač, Croatia</b><div class="blue-place">Save 10% on select stays</div>${actionLine('blue','View deals')}</div>`;
  return header+(n<2?results:n===2?details:n===3?confirmed:offer)+genericBar([['magnifying-glass','Search'],['heart','Saved'],['suitcase','Trips'],['user','Profile']]);
}
function google(n,changed){
  const googleMark = '<span class="word-google">'+[...'Google'].map((c,i)=>'<b style="color:'+['#4285f4','#ea4335','#fbbc05','#4285f4','#34a853','#ea4335'][i]+'">'+c+'</b>').join('')+'</span>';
  const query = ['Split in two days',changed?'Chess café Riva':'Chess café near me','Café Skakač','Marjan hike','Split day trips'][n];
  const search = `<div class="g-query">${icon('magnifying-glass')}${query}${listIcons('microphone camera')}</div>`;
  if(n===1||n===2) return `<div class="g-map">${search}
    <div class="map-paper"><b>Riva, Split</b><i>Adriatic Sea</i>${icon('map-pin')}${icon('map-pin')}${icon('map-pin')}${changed?'':'<em></em>'}</div>
    <div class="place-info"><b>${n===1?'Chess cafés on the Riva':'Café Skakač'}</b>
    ${shot('chess','hero-pic')}<b>${n===1?'Café Skakač':'Open until 22:00'}</b>
    <span>4.8 ${goldStars} · Chess café</span><div>${ui('path','Directions')}${ui('bookmark-simple','Save')}</div></div></div>`;
  if(n===3) return `<div class="yt">${search}${shot('hike','hero-pic')}<div class="watch-meter"></div><b>Marjan Hill on foot</b><small>81K views · 2 months ago</small><div>${shot('ines')}<strong>Ines Walks</strong>Subscribe</div>${shot('panorama','hero-pic')}</div>`;
  return `<div class="google-head">${listIcons('list')}${googleMark}${shot('luka')}</div>${search}
    <div class="g-links"><b>All</b> Images &nbsp; Videos &nbsp; Maps &nbsp; News</div>
    <div class="g-results"><strong>${n?'Brač':'Split'}</strong><small>${n?'Island in Croatia':'City in Croatia'}</small>
    <div class="g-images">${shot(n?'beach':'panorama')}${shot(n?'panorama':'sunset')}</div>
    <div class="g-site">${icon('globe')} Local travel guides</div>
    <div class="g-link">${n?'Ferry from Split to Brač':'48 hours in Split'}</div>
    <p>${n?'Across the Adriatic for a day of swimming and coastal walks.':'Wander through the old town, stroll the Riva and hike up Marjan Hill.'}</p></div>`;
}
function amazon(n,changed){
  const added=n===2&&!changed;
  const item=n===4?'Travel packing cubes':'Canvas daypack';
  const banner=`<div class="az-head"><div>${icon('magnifying-glass')} Hiking backpack ${icon('camera')}</div></div><div class="az-ship">${ui('map-pin','Deliver to Luka · St. Gallen')}</div>`;
  const bagArt=n===4?'<div class="packing"><i></i><i></i><i></i></div>':shot('bag','az-img');
  const detail=`<div class="az-main"><small>Roam Supply</small><b>${item}</b>${n===4?'':'<small>20 litres · Tan canvas</small>'}<span>${goldStars} 1,307</span>
    ${bagArt}<strong>€${n===4?'19.90':'59.90'}</strong><div class="stock">In stock</div>
    ${actionLine('yellow',added?'✓ Added to cart':'Add to cart')}</div>`;
  const confirmation = `<div class="az-main"><b class="stock">${ui('check-circle','Order placed')}</b><p>Thanks for shopping, Luka.</p>${shot('bag','az-img')}<b>Canvas daypack</b><span>Arriving on Thursday</span></div>`;
  const search = `<div class="az-main"><b>Results</b><small>Hiking & outdoors</small>${shot('bag','az-img')}<b>Canvas daypack</b><span>${goldStars} 1,307</span><strong>€59.90</strong><small>Free delivery</small></div>`;
  return banner+(n===0?search:n===3?confirmation:detail)+`<div class="az-bar">${listIcons('house user shopping-cart list')}<b>${added?1:0}</b></div>`;
}
function apple(n,changed){
  if(n===2) return `<div class="settings"><b>Apple Advertising</b>
    <div>${appIcon('hand-palm','#1677ff')}<strong>Personalised Ads</strong><p>Control the use of your account information for relevant ads.</p></div>
    <div class="ios-row">Personalised Ads <span class="ios-switch ${changed?'':'on'}"></span></div></div>`;
  const [name,artwork,kicker,headline,sublabel,symbol,color]=[
    ['Chess Pocket','chess','GAME OF THE DAY','Your move','Offline puzzles','checkerboard','#216044'],
    ['Chess Pocket','chess','GAME OF THE DAY','Your move','Offline puzzles','checkerboard','#216044'],
    null,
    ['Trail Maps','hike','TRAVEL TOOLS','Explore on foot','Offline routes','mountains','#e56f19'],
    ['Padel Finder','padel','ON THE MOVE','Find a court','Sports nearby','tennis-ball','#1260ab']
  ][n];
  return `<div class="appstore"><div>Today ${shot('luka')}</div>
   <div class="editorial">${shot(artwork)}<div><small>${kicker}</small><b>${headline}</b></div></div>
   <div class="download-row">${appIcon(symbol,color)}
   <div><b>${name}</b><small>${sublabel}</small></div><strong>${n===1||n===3?'Open':'Get'}</strong></div>
   <b>Top picks for you</b><div class="app-picks">${shot(n===4?'chess':'padel')}${shot(n===3?'beach':'panorama')}</div></div>`+
   genericBar([['article','Today'],['rocket','Games'],['stack','Apps'],['magnifying-glass','Search']]);
}
function linkedin(n,changed){
  const header=`<div class="in-head">${shot('luka')}<div>${ui('magnifying-glass','Search')}</div>${icon('chats')}</div>`;
  const bio=`<div class="in-profile"><div class="in-cover"></div>
    <div class="portrait">${shot('luka')}</div>
    <strong>Luka Bekavac</strong>PhD candidate in Computer Science<small>University of St. Gallen</small><small>St. Gallen, Switzerland</small>
    <div class="in-pill">Edit profile</div></div>
    <div class="in-detail"><b>About ${icon('pencil')}</b>
    <p>I audit recommendation systems to understand what people see on TikTok, Instagram and X.</p>
    <small>Interactions group · HSG</small></div>`;
  const lab=`<div class="in-profile"><div class="in-cover research"></div>
    ${appIcon('flask','#126399')}<strong>Open Feed Lab</strong>
    <small>Research services · 2,418 followers</small>
    <div class="in-pill">${icon('check')} Following</div></div>
    <div class="in-detail"><b>About</b><p>We study how platforms rank posts and what their research tools reveal.</p>
    <small>Platform research · Algorithm audits</small></div>`;
  const saved=n===2&&!changed;
  const suggested=n===4;
  const feed=`<div class="in-detail in-feed">
    <small>${suggested?'Suggested for you':'From your network'}</small>
    <div class="in-byline">${appIcon(suggested?'code':'flask',suggested?'#7949a5':'#126399')}
      <div><strong>${suggested?'Ranking Research':'Open Feed Lab'}</strong><small>2h · ${icon('globe')}</small></div>${icon('dots-three')}</div>
    <p>${suggested?'How much can two feeds diverge after a few likes? Here’s how we tested it.':'Do research APIs return the same videos people see when they scroll?'}</p>
    <div class="paper-art ${suggested?'variant':''}">
      <small>${suggested?'AUDIT METHODS':'NEW STUDY'}</small>
      <strong>${suggested?'Two feeds, one starting point':'What the API misses'}</strong>
      <div class="paper-bars">${[50,80,40,65,90,54,44,82,60,74,46,89].map(v=>`<i style="height:${v}%"></i>`).join('')}</div>
    </div>
    <div class="in-save ${saved?'selected':''}">${ui(suggested?'article':saved?'check':'bookmark-simple',suggested?'Study methods':saved?'Saved to My items':'Save post')}</div>
    <div class="in-actions">${ui('thumbs-up','Like')}${ui('chat-centered-text','Comment')}${ui('arrows-clockwise','Repost')}</div>
  </div>`;
  return header+(n===0?bio:n===3?lab:feed)+genericBar([['house','Home'],['users','Network'],['bell','Activity'],['briefcase','Jobs']]);
}
const scenes={meta:instagram,tiktok,booking,google,amazon,apple,linkedin};
function phoneMarkup(key,n,changed){
  return `<div class="mock app-${key}">${statusBar}${scenes[key](n,changed)}<div class="home-stroke"></div></div>`;
}
