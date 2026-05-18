import React, { useEffect, useMemo, useRef, useState } from 'react';

const VIDEO_ASSETS = {
  jayz: '/assets/jayz-keynote.mp4',
  serena: '/assets/serena-keynote.mp4',
};

const ASSETS = {
  jayz: 'https://i.imgur.com/vuETHhi.jpeg',
  eddie: 'https://i.imgur.com/huxSYRg.jpeg',
  serena: 'https://i.imgur.com/dp5zYxk.jpeg',
  blackstreet: 'https://i.imgur.com/EO5XMX2.jpeg',
  blackstreetDraft: 'https://i.imgur.com/MLEYhxZ.jpeg',
  timberlandCloseup: 'https://i.imgur.com/4kLMEyi.jpeg',
  eddieMakingOf: 'https://i.imgur.com/B3oU2i8.jpeg',
  jayzAlbums: [
    'https://i.imgur.com/wHfcnFr.jpeg',
    'https://i.imgur.com/yNRDUfk.jpeg',
    'https://i.imgur.com/sr8GAEY.jpeg',
    'https://i.imgur.com/g6B1gmH.jpeg',
    'https://i.imgur.com/WUfVUm3.jpeg',
    'https://i.imgur.com/KWqcHx4.png',
  ],
  serenaNike: ['https://i.imgur.com/0xVm0BW.png', 'https://i.imgur.com/DpSHT6l.jpeg'],
};

const artworks = [
  {
    id: 'jayz',
    title: 'JAY-Z — Physical Edition',
    shortTitle: 'JAY-Z',
    vertical: 'Music',
    partner: 'Spotify',
    partnerColor: '#1DB954',
    partnerText: '#06140a',
    image: ASSETS.jayz,
    makingOf: ASSETS.jayz,
    video: VIDEO_ASSETS.jayz,
    subtitle: 'authorship, legacy and cultural power',
    reason: 'Yann chose JAY-Z because he embodies authorship, strategic vision, ambition and cultural power — an artist whose work shaped music, business and modern self-definition.',
    anecdote: 'The piece opens a conversation about artists who become more than performers: they become entrepreneurs, symbols and long-term cultural institutions.',
    layers: ['Voice-over', 'Cultural anecdotes', 'Studio making-of', 'Album references'],
    sponsorFeature: 'Discover the sound layer behind the artwork.',
    collectionTitle: 'Discover JAY-Z Discography',
    sponsorItems: [
      { title: 'Album archive', image: ASSETS.jayzAlbums[0] },
      { title: 'Blueprint era', image: ASSETS.jayzAlbums[1] },
      { title: 'Legacy catalog', image: ASSETS.jayzAlbums[2] },
      { title: 'Cultural references', image: ASSETS.jayzAlbums[3] },
      { title: 'Music layer', image: ASSETS.jayzAlbums[4] },
      { title: 'Sound memory', image: ASSETS.jayzAlbums[5] },
    ],
  },
  {
    id: 'eddie',
    title: 'Eddie Murphy — Physical Edition',
    shortTitle: 'Eddie Murphy',
    vertical: 'Movies',
    partner: 'Netflix',
    partnerColor: '#E50914',
    partnerText: '#ffffff',
    image: ASSETS.eddie,
    makingOf: ASSETS.eddieMakingOf,
    subtitle: 'comedy, cinema and Black entertainment legacy',
    reason: 'Yann chose Eddie Murphy because his career connects stand-up, cinema, charisma and global pop culture impact — entertainment as cultural power.',
    anecdote: 'The work reframes Eddie Murphy not only as a comedian, but as one of the defining entertainment architects of modern Black cinema.',
    layers: ['Scene references', 'Career timeline', 'Making-of', 'Cultural impact'],
    sponsorFeature: 'Discover Eddie Murphy filmography.',
    collectionTitle: 'Discover Eddie Murphy Filmography',
    sponsorItems: [
      { title: 'Beverly Hills Cop', image: 'https://i.imgur.com/hNCMl3b.jpeg' },
      { title: 'Nutty Professor', image: 'https://i.imgur.com/lxZ0YNS.jpeg' },
      { title: 'Coming to America', image: 'https://i.imgur.com/VIeo4St.jpeg' },
      { title: 'Raw', image: 'https://i.imgur.com/Zxtm5UA.jpeg' },
      { title: '48 Hours', image: 'https://i.imgur.com/0siFc0G.jpeg' },
      { title: 'Dolemite Is My Name', image: 'https://i.imgur.com/ngalR7O.jpeg' },
    ],
  },
  {
    id: 'serena',
    title: 'Serena Williams — Physical Edition',
    shortTitle: 'Serena Williams',
    vertical: 'Sport',
    partner: 'Nike',
    partnerColor: '#111111',
    partnerText: '#ffffff',
    image: ASSETS.serena,
    makingOf: ASSETS.serena,
    video: VIDEO_ASSETS.serena,
    subtitle: 'performance, dominance and legacy',
    reason: 'Yann chose Serena because she represents excellence under pressure: sport, style, identity, dominance and global cultural influence in one figure.',
    anecdote: 'The work positions Serena as a cultural icon beyond trophies — a visual symbol of power, discipline and self-definition.',
    layers: ['Performance archive', 'Voice narration', 'Legacy timeline', 'Making-of'],
    sponsorFeature: 'Explore performance, style and legacy.',
    collectionTitle: 'Explore Serena x Nike Legacy',
    sponsorItems: [
      { title: 'Nike archive', image: ASSETS.serenaNike[0] },
      { title: 'Performance style', image: ASSETS.serenaNike[1] },
    ],
  },
  {
    id: 'blackstreet',
    title: 'Blackstreet — Physical Edition',
    shortTitle: 'Blackstreet',
    vertical: 'Fashion',
    partner: 'Timberland',
    partnerColor: '#9b5a2e',
    partnerText: '#ffffff',
    image: ASSETS.blackstreet,
    makingOf: ASSETS.blackstreetDraft,
    subtitle: 'style, identity and fashion culture',
    reason: 'Yann chose Blackstreet because the group represents a precise R&B era where sound, silhouette and streetwear became one cultural language.',
    anecdote: 'The fashion layer reframes Timberland not only as a product, but as a cultural marker connected to music, identity and urban style codes.',
    layers: ['Fashion story', 'Materials', 'Brand culture', 'Boot detail'],
    sponsorFeature: 'Explore style, identity and fashion culture.',
    collectionTitle: 'Explore Timberland Culture',
    sponsorItems: [
      { title: 'Blackstreet artwork', image: ASSETS.blackstreet },
      { title: 'Studio draft', image: ASSETS.blackstreetDraft },
      { title: 'Boot detail', image: ASSETS.timberlandCloseup },
      { title: 'Material culture', image: ASSETS.blackstreet },
    ],
  },
];

const scenes = [
  { id: 'intro', artworkIndex: 0, label: 'A new cultural OS', side: 'right', duration: 3000 },
  { id: 'universe', artworkIndex: 0, label: 'Music. Movies. Sport. Fashion.', side: 'left', duration: 3600 },
  { id: 'scan', artworkIndex: 0, label: 'Scan the artwork', side: 'right', duration: 3400 },
  { id: 'reveal', artworkIndex: 0, label: 'JAY-Z unlocked', side: 'left', duration: 3000 },
  { id: 'experience', artworkIndex: 0, label: 'Cultural layer unlocked', side: 'right', duration: 4200 },
  { id: 'makingof', artworkIndex: 0, label: 'JAY-Z making-of', side: 'left', duration: 4200 },
  { id: 'partner', artworkIndex: 0, label: 'Spotify becomes contextual', side: 'right', duration: 3600 },
  { id: 'scan', artworkIndex: 1, label: 'Same system. New vertical.', side: 'left', duration: 3200 },
  { id: 'reveal', artworkIndex: 1, label: 'Eddie Murphy unlocked', side: 'right', duration: 3000 },
  { id: 'partner', artworkIndex: 1, label: 'Netflix layer integrated', side: 'left', duration: 3600 },
  { id: 'reveal', artworkIndex: 2, label: 'Sport vertical: Serena', side: 'right', duration: 3000 },
  { id: 'makingof', artworkIndex: 2, label: 'Serena making-of', side: 'left', duration: 4200 },
  { id: 'partner', artworkIndex: 2, label: 'Nike performance layer', side: 'right', duration: 3300 },
  { id: 'reveal', artworkIndex: 3, label: 'Fashion vertical: Blackstreet', side: 'left', duration: 3000 },
  { id: 'makingof', artworkIndex: 3, label: 'Timberland details', side: 'right', duration: 3800 },
  { id: 'partner', artworkIndex: 3, label: 'Timberland culture layer', side: 'left', duration: 3400 },
  { id: 'memory', artworkIndex: 0, label: 'The visit becomes portable', side: 'right', duration: 3400 },
  { id: 'proof', artworkIndex: 0, label: 'Sponsor proof generated', side: 'left', duration: 4000 },
  { id: 'close', artworkIndex: 0, label: 'Scan the artwork. Unlock the culture.', side: 'right', duration: 3600 },
];

function ArtworkImage({ src, alt, className = '' }) {
  return <div className={`artImage ${className}`}><img src={src} alt={alt} /></div>;
}

function AutoVideo({ src, poster, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.load();
    const attempt = () => video.play().catch(() => {});
    const timer = setTimeout(attempt, 80);
    video.addEventListener('loadeddata', attempt);
    video.addEventListener('canplay', attempt);
    return () => {
      clearTimeout(timer);
      video.removeEventListener('loadeddata', attempt);
      video.removeEventListener('canplay', attempt);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      autoPlay
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      controls={false}
    />
  );
}

function PhoneFrame({ children }) {
  return (
    <div className="phoneFrame">
      <div className="phoneInner">
        <div className="speaker" />
        <div className="phoneContent">{children}</div>
      </div>
    </div>
  );
}

function Pill({ children, tone = 'light', style }) {
  return <div className={`pill ${tone === 'dark' ? 'darkPill' : ''}`} style={style}>{children}</div>;
}

function MetricCard({ label, value }) {
  return <div className="metricCard"><span>{label}</span><strong>{value}</strong></div>;
}

function IntroScreen() {
  return (
    <div className="screen introScreen">
      <div>
        <div className="rowBetween"><Pill>Physical Edition</Pill><span className="smallMuted">Keynote Preview</span></div>
        <h1>Not a museum app.<br />A culture operating layer.</h1>
        <p>Scan an artwork. Unlock its story, sound, making-of, memory and sponsor layer.</p>
      </div>
      <div className="whiteBlock">
        <strong>The category exists. The taste does not.</strong>
        <p>Physical Edition makes visitor technology cultural, desirable and scalable across entertainment.</p>
      </div>
    </div>
  );
}

function UniverseScreen({ activeIndex }) {
  return (
    <div className="screen universeScreen">
      <div className="kicker">Entertainment universe</div>
      <h2>One system.<br />Four cultural<br />worlds.</h2>
      <p>Music, movies, sport and fashion become interactive cultural objects inside the same companion logic.</p>
      <div className="universeList">
        {artworks.map((artwork, index) => (
          <div key={artwork.id} className={`universeRow ${index === activeIndex ? 'activeUniverseRow' : ''}`}>
            <ArtworkImage src={artwork.image} alt={artwork.title} className="universeThumb" />
            <div>
              <span style={{ color: artwork.partnerColor }}>{artwork.vertical} / {artwork.partner}</span>
              <strong>{artwork.title}</strong>
              <p>{artwork.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScanScreen({ artwork, scanPhase }) {
  const status = scanPhase === 0 ? 'Scanning…' : scanPhase === 1 ? 'Analyzing visual signature…' : 'Match found';
  const recognized = scanPhase >= 2;
  return (
    <div className="screen scanScreen">
      <div className="kicker">Artwork Recognition</div>
      <h2>Point. Scan. Unlock.</h2>
      <p>The camera recognizes the physical work and launches the dedicated cultural experience.</p>
      <div className="cameraCard">
        <div className="cameraView">
          <ArtworkImage src={artwork.image} alt={artwork.title} className="cameraImage" />
          <div className="shade" />
          <div className="scanBox" />
          <div className="scanLine" />
          <div className="cameraPill left">Camera active</div>
          <div className="cameraPill right" style={{ background: recognized ? artwork.partnerColor : 'rgba(0,0,0,.65)', color: recognized ? artwork.partnerText : '#fff' }}>{status}</div>
          <div className="glassCard">
            <span>{recognized ? 'Recognized artwork' : 'Recognition in progress'}</span>
            <strong>{recognized ? artwork.title : 'Hold camera on artwork'}</strong>
          </div>
        </div>
      </div>
      <div className="actionButton" style={{ background: recognized ? artwork.partnerColor : '#111', color: recognized ? artwork.partnerText : '#fff' }}>{recognized ? 'Open dedicated experience' : 'Scanning artwork…'}</div>
    </div>
  );
}

function RevealScreen({ artwork }) {
  return (
    <div className="revealScreen">
      <ArtworkImage src={artwork.image} alt={artwork.title} className="revealImage" />
      <div className="revealGradient" />
      <div className="revealCopy">
        <div className="unlockPill" style={{ background: artwork.partnerColor, color: artwork.partnerText }}>{artwork.vertical} unlocked</div>
        <h2>{artwork.title}</h2>
        <p>{artwork.subtitle}</p>
      </div>
    </div>
  );
}

function ExperienceScreen({ artwork }) {
  return (
    <div className="screen experienceScreen">
      <div className="kicker">Experience Layer</div>
      <h2>Not information. Cultural access.</h2>
      <div className="contentStack">
        <div className="whiteBlock"><strong>Why Yann chose this work</strong><p>{artwork.reason}</p></div>
        <div className="whiteBlock"><strong>Cultural anecdote</strong><p>{artwork.anecdote}</p></div>
        <div className="layerGrid">{artwork.layers.map((layer) => <div key={layer}>{layer}</div>)}</div>
      </div>
    </div>
  );
}

function MakingOfScreen({ artwork }) {
  const hasVideo = Boolean(artwork.video);
  return (
    <div className="screen makingOfScreen">
      <div className="kicker">Making-of Layer</div>
      <h2>{hasVideo ? 'The process becomes content.' : 'From studio process to cultural artifact.'}</h2>
      <div className="videoCard">
        {hasVideo ? <AutoVideo src={artwork.video} poster={artwork.image} className="videoMedia" /> : <ArtworkImage src={artwork.makingOf} alt={`${artwork.title} making of`} className="videoMedia" />}
        <div className="videoShade" />
        {!hasVideo && <div className="playFallback">▶</div>}
        <div className="videoCaption">
          <span>{hasVideo ? 'Live making-of' : 'Detail layer'}</span>
          <strong>{artwork.id === 'blackstreet' ? 'materials / boot detail / style codes' : 'studio process / objects / memory'}</strong>
        </div>
      </div>
    </div>
  );
}

function PartnerScreen({ artwork }) {
  return (
    <div className="screen partnerScreen">
      <div className="kicker" style={{ color: artwork.partnerColor }}>Partner Layer</div>
      <div className="partnerHero" style={{ background: artwork.partnerColor, color: artwork.partnerText }}>
        <h2>Powered by {artwork.partner}</h2>
        <p>{artwork.sponsorFeature}</p>
      </div>
      <div className="whiteBlock collectionBlock">
        <strong>{artwork.collectionTitle}</strong>
        <div className={`collectionGrid ${artwork.sponsorItems.length > 2 ? 'grid3' : 'grid2'}`}>
          {artwork.sponsorItems.map((item) => (
            <div className="collectionItem" key={item.title}>
              <img src={item.image} alt={item.title} />
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MemoryScreen({ artwork }) {
  return (
    <div className="screen memoryScreen">
      <div className="kicker">Memory Pass</div>
      <h2>A visit people keep.</h2>
      <p>The visit becomes a saved digital object: artwork, story, making-of, partner layer and recap.</p>
      <div className="memoryCard">
        <ArtworkImage src={artwork.image} alt={artwork.title} className="memoryImage" />
        <strong>{artwork.vertical} Memory Pass</strong>
        <span>1 artwork saved • 4 layers unlocked • {artwork.partner} layer added</span>
      </div>
    </div>
  );
}

function ProofScreen() {
  return (
    <div className="screen proofScreen">
      <div className="kicker">Operator Dashboard</div>
      <h2>Proof across entertainment verticals.</h2>
      <div className="metricsGrid">
        <MetricCard label="Visitors" value="3,240" />
        <MetricCard label="Scan rate" value="61%" />
        <MetricCard label="Avg session" value="8m 04s" />
        <MetricCard label="CRM opt-in" value="34%" />
        <MetricCard label="Sponsor recall" value="71%" />
        <MetricCard label="Memory saves" value="1,206" />
      </div>
      <div className="investorRead"><strong>Investor read</strong><p>Music. Movies. Sport. Fashion. One companion system, multiple monetizable verticals.</p></div>
    </div>
  );
}

function CloseScreen() {
  return (
    <div className="closeScreen">
      <div className="kicker">Physical Edition Interactive</div>
      <h2>Scan the artwork.<br />Unlock the culture.</h2>
      <p>A new cultural layer for physical art, brands and cities.</p>
    </div>
  );
}

function CurrentScreen({ scene, scanPhase }) {
  const artwork = artworks[scene.artworkIndex];
  if (scene.id === 'intro') return <IntroScreen />;
  if (scene.id === 'universe') return <UniverseScreen activeIndex={scene.artworkIndex} />;
  if (scene.id === 'scan') return <ScanScreen artwork={artwork} scanPhase={scanPhase} />;
  if (scene.id === 'reveal') return <RevealScreen artwork={artwork} />;
  if (scene.id === 'experience') return <ExperienceScreen artwork={artwork} />;
  if (scene.id === 'makingof') return <MakingOfScreen artwork={artwork} />;
  if (scene.id === 'partner') return <PartnerScreen artwork={artwork} />;
  if (scene.id === 'memory') return <MemoryScreen artwork={artwork} />;
  if (scene.id === 'proof') return <ProofScreen />;
  return <CloseScreen />;
}

function SideBubble({ scene }) {
  return (
    <>
      <div className={`sideBubble desktopBubble ${scene.side === 'left' ? 'leftBubble' : 'rightBubble'}`} key={`desktop-${scene.id}-${scene.label}`}>
        {scene.label}
      </div>
      <div className="mobileBubble" key={`mobile-${scene.id}-${scene.label}`}>{scene.label}</div>
    </>
  );
}

export default function App() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [scanPhase, setScanPhase] = useState(0);
  const scene = scenes[sceneIndex];
  const progress = useMemo(() => ((sceneIndex + 1) / scenes.length) * 100, [sceneIndex]);

  useEffect(() => {
    const timer = setTimeout(() => setSceneIndex((prev) => (prev + 1) % scenes.length), scene.duration);
    return () => clearTimeout(timer);
  }, [sceneIndex, scene.duration]);

  useEffect(() => {
    setScanPhase(0);
    if (scene.id !== 'scan') return undefined;
    const t1 = setTimeout(() => setScanPhase(1), 950);
    const t2 = setTimeout(() => setScanPhase(2), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [sceneIndex, scene.id]);

  return (
    <main className="keynoteRoot">
      <style>{css}</style>
      <div className="topLeft">Physical Edition Interactive</div>
      <div className="topRight">Keynote V13</div>
      <SideBubble scene={scene} />
      <div className="phoneCamera" key={`${scene.id}-${sceneIndex}`}>
        <PhoneFrame><CurrentScreen scene={scene} scanPhase={scanPhase} /></PhoneFrame>
      </div>
      <div className="sceneDots">
        {scenes.map((item, index) => <button key={`${item.id}-${index}`} aria-label={item.label} onClick={() => setSceneIndex(index)} className={index === sceneIndex ? 'activeDot' : ''} />)}
      </div>
      <div className="progressBar"><span style={{ width: `${progress}%` }} /></div>
    </main>
  );
}

const css = `
:root{--cream:#f6f0e7;--ink:#111;--muted:#777067;--brown:#9b5a2e;--line:rgba(0,0,0,.08)}*{box-sizing:border-box}html,body,#root{margin:0;min-height:100%;background:var(--cream)}body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:var(--ink);overflow:hidden}.keynoteRoot{position:relative;display:flex;align-items:center;justify-content:center;width:100vw;height:100svh;min-height:100svh;overflow:hidden;background:radial-gradient(circle at 10% 0%,rgba(255,255,255,.95),transparent 30%),radial-gradient(circle at 90% 95%,rgba(155,90,46,.13),transparent 35%),linear-gradient(135deg,#fbf7ef 0%,#f6f0e7 48%,#e9dcc9 100%)}.topLeft,.topRight{position:absolute;top:26px;z-index:5;font-size:11px;font-weight:800;letter-spacing:.26em;text-transform:uppercase;color:#9d968e}.topLeft{left:28px}.topRight{right:28px}.progressBar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(0,0,0,.06)}.progressBar span{display:block;height:100%;background:var(--brown);transition:width .35s ease}.phoneCamera{position:relative;z-index:3;animation:phoneCamera 2.8s ease-out forwards}@keyframes phoneCamera{0%{opacity:0;transform:translateY(18px) scale(.982)}16%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:1;transform:translateY(-4px) scale(1.012)}}.phoneFrame{width:min(86vw,395px);height:min(78svh,730px);min-height:560px;border-radius:48px;border:1px solid #d8d0c6;background:#070707;padding:10px;box-shadow:0 34px 90px rgba(0,0,0,.22)}.phoneInner{position:relative;display:flex;flex-direction:column;width:100%;height:100%;overflow:hidden;border-radius:38px;background:#f6f0e7}.speaker{position:absolute;top:14px;left:50%;z-index:10;width:76px;height:6px;border-radius:99px;background:#d8d2cc;transform:translateX(-50%)}.phoneContent{height:100%;overflow:hidden}.screen{height:100%;background:#f6f0e7;color:#111;padding:44px 22px 22px}.kicker{font-size:10px;font-weight:900;letter-spacing:.28em;text-transform:uppercase;color:var(--brown)}.screen h1,.screen h2{margin:14px 0 0;font-size:42px;line-height:.9;letter-spacing:-.075em}.screen p{margin:14px 0 0;color:var(--muted);font-size:15px;line-height:1.45}.rowBetween{display:flex;align-items:center;justify-content:space-between;gap:12px}.pill{display:inline-flex;border-radius:999px;background:#fff;padding:8px 11px;font-size:9px;font-weight:900;letter-spacing:.22em;text-transform:uppercase;color:#777;box-shadow:0 8px 24px rgba(0,0,0,.06)}.smallMuted{font-size:12px;font-weight:700;color:#aaa}.introScreen{display:flex;flex-direction:column;justify-content:space-between}.introScreen h1{font-size:48px}.whiteBlock{border-radius:26px;background:#fff;padding:17px;box-shadow:0 10px 28px rgba(0,0,0,.07)}.whiteBlock strong{display:block;font-size:16px;letter-spacing:-.03em}.whiteBlock p{margin-top:8px;font-size:14px;line-height:1.42}.universeScreen h2{font-size:36px}.universeList{display:grid;gap:9px;margin-top:16px}.universeRow{display:flex;gap:10px;align-items:center;border-radius:22px;background:#fff;padding:9px;box-shadow:0 10px 25px rgba(0,0,0,.07);transition:.2s}.activeUniverseRow{box-shadow:0 0 0 2px #111,0 12px 30px rgba(0,0,0,.1)}.artImage{overflow:hidden;background:#ddd}.artImage img{width:100%;height:100%;object-fit:cover;display:block}.universeThumb{width:66px;height:66px;border-radius:16px;flex:0 0 auto}.universeRow span{display:block;font-size:7px;font-weight:900;letter-spacing:.22em;text-transform:uppercase}.universeRow strong{display:block;margin-top:4px;font-size:15px;line-height:1.05;letter-spacing:-.03em}.universeRow p{margin-top:3px;font-size:11px;line-height:1.15;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}.cameraCard{margin-top:15px;border-radius:24px;background:#111;padding:10px}.cameraView{position:relative;height:310px;overflow:hidden;border-radius:20px;background:#222}.cameraImage{height:100%;width:100%}.shade{position:absolute;inset:0;background:rgba(0,0,0,.26)}.scanBox{position:absolute;inset:48px 26px 92px;border:2px solid rgba(255,255,255,.92);border-radius:24px}.scanLine{position:absolute;left:34px;right:34px;top:24%;height:2px;background:#fff;box-shadow:0 0 22px #fff;animation:scanline 1.35s linear infinite}@keyframes scanline{0%{top:18%;opacity:.35}50%{opacity:1}100%{top:72%;opacity:.35}}.cameraPill{position:absolute;top:14px;border-radius:999px;background:rgba(0,0,0,.65);padding:8px 10px;font-size:8px;font-weight:900;letter-spacing:.18em;text-transform:uppercase;color:#fff;backdrop-filter:blur(14px)}.cameraPill.left{left:14px}.cameraPill.right{right:14px}.glassCard{position:absolute;left:14px;right:14px;bottom:14px;border-radius:18px;background:rgba(0,0,0,.72);padding:12px;color:#fff;backdrop-filter:blur(16px)}.glassCard span{display:block;font-size:8px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.55)}.glassCard strong{display:block;margin-top:5px;font-size:15px}.actionButton{margin-top:14px;border-radius:18px;padding:13px;text-align:center;font-size:13px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.revealScreen{position:relative;height:100%;background:#111;color:#fff}.revealImage{height:100%;width:100%}.revealGradient{position:absolute;inset:0;background:linear-gradient(180deg,transparent 35%,rgba(0,0,0,.78) 100%)}.revealCopy{position:absolute;left:22px;right:22px;bottom:26px}.unlockPill{display:inline-flex;border-radius:999px;padding:8px 10px;font-size:8px;font-weight:900;letter-spacing:.17em;text-transform:uppercase}.revealCopy h2{margin:12px 0 0;font-size:42px;line-height:.9;letter-spacing:-.075em}.revealCopy p{margin:10px 0 0;color:rgba(255,255,255,.72);font-size:14px;line-height:1.4}.contentStack{display:grid;gap:10px;margin-top:16px}.layerGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.layerGrid div{border-radius:18px;background:#fff;padding:12px;font-size:12px;font-weight:800;box-shadow:0 8px 22px rgba(0,0,0,.06)}.videoCard{position:relative;margin-top:18px;height:430px;border-radius:27px;overflow:hidden;background:#111;box-shadow:0 12px 36px rgba(0,0,0,.11)}.videoMedia{width:100%;height:100%;object-fit:cover}.videoShade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.12),rgba(0,0,0,.58))}.videoCaption{position:absolute;left:16px;right:16px;bottom:16px;border-radius:18px;background:rgba(0,0,0,.62);padding:13px;color:#fff;backdrop-filter:blur(15px)}.videoCaption span{display:block;font-size:8px;font-weight:900;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.55)}.videoCaption strong{display:block;margin-top:5px;font-size:16px}.playFallback{position:absolute;top:50%;left:50%;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.9);transform:translate(-50%,-50%)}.partnerHero{margin-top:16px;border-radius:27px;padding:22px;box-shadow:0 12px 36px rgba(0,0,0,.1)}.partnerHero h2{margin:0;font-size:36px;line-height:.9}.partnerHero p{color:currentColor;opacity:.72}.collectionBlock{margin-top:14px}.collectionGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:13px}.collectionGrid img{width:100%;height:126px;object-fit:cover;border-radius:18px}.memoryCard{margin-top:18px;border-radius:27px;background:#fff;padding:13px;box-shadow:0 10px 28px rgba(0,0,0,.07)}.memoryImage{height:170px;border-radius:20px}.memoryCard strong{display:block;margin-top:13px;font-size:21px;letter-spacing:-.04em}.memoryCard span{display:block;margin-top:6px;color:var(--muted);font-size:13px}.metricsGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}.metricCard{border-radius:19px;background:#fff;padding:14px;box-shadow:0 8px 22px rgba(0,0,0,.06)}.metricCard span{display:block;font-size:8px;font-weight:900;letter-spacing:.16em;text-transform:uppercase;color:#999}.metricCard strong{display:block;margin-top:6px;font-size:22px;letter-spacing:-.05em}.investorRead{margin-top:14px;border-radius:24px;background:#111;padding:18px;color:#fff}.investorRead p{color:rgba(255,255,255,.65);font-size:13px}.closeScreen{display:flex;height:100%;flex-direction:column;justify-content:center;background:#111;padding:34px;color:#fff}.closeScreen .kicker{color:rgba(255,255,255,.42)}.closeScreen h2{margin:18px 0 0;font-size:48px;line-height:.9;letter-spacing:-.08em}.closeScreen p{color:rgba(255,255,255,.62)}.sideBubble{position:absolute;top:50%;z-index:2;max-width:260px;border-radius:24px;background:#fff;padding:16px 22px;font-size:16px;font-weight:800;box-shadow:0 20px 50px rgba(0,0,0,.14);animation:bubble .45s ease-out both}.leftBubble{left:7vw}.rightBubble{right:7vw}.mobileBubble{display:none}.sceneDots{position:absolute;bottom:22px;left:50%;z-index:5;display:flex;gap:7px;transform:translateX(-50%)}.sceneDots button{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:#cfc8be;transition:.25s}.sceneDots .activeDot{width:32px;background:#111}@keyframes bubble{0%{opacity:0;transform:translateY(14px) scale(.96)}100%{opacity:1;transform:translateY(0) scale(1)}}
@media(max-width:860px){.topLeft,.topRight{display:none}.keynoteRoot{padding:10px 0 0}.phoneFrame{width:min(86vw,348px);height:min(76svh,650px);min-height:0;border-radius:42px;padding:8px}.phoneInner{border-radius:34px}.speaker{top:12px;width:68px;height:5px}.screen{padding:36px 16px 16px}.screen h1,.screen h2{font-size:32px}.screen p{font-size:13px;line-height:1.36}.introScreen h1{font-size:38px}.whiteBlock{border-radius:21px;padding:14px}.whiteBlock strong{font-size:14px}.whiteBlock p{font-size:12px}.kicker{font-size:8px;letter-spacing:.23em}.universeScreen h2{font-size:28px}.universeList{gap:7px;margin-top:12px}.universeRow{border-radius:17px;padding:7px;gap:8px}.universeThumb{width:50px;height:50px;border-radius:12px}.universeRow span{font-size:5.8px}.universeRow strong{font-size:12px}.universeRow p{font-size:9px}.cameraCard{margin-top:11px;border-radius:20px;padding:8px}.cameraView{height:285px;border-radius:16px}.scanBox{inset:42px 21px 86px;border-radius:19px}.cameraPill{top:11px;padding:6px 8px;font-size:6px}.glassCard{left:11px;right:11px;bottom:11px;border-radius:16px;padding:10px}.glassCard span{font-size:6px}.glassCard strong{font-size:12px}.actionButton{padding:11px;border-radius:15px;font-size:10px}.revealCopy{left:16px;right:16px;bottom:20px}.revealCopy h2{font-size:36px}.videoCard{height:380px;border-radius:23px}.partnerHero{border-radius:22px;padding:18px}.partnerHero h2{font-size:30px}.collectionGrid img{height:110px}.memoryImage{height:145px}.closeScreen h2{font-size:42px}.desktopBubble{display:none}.mobileBubble{position:absolute;left:50%;bottom:50px;z-index:6;display:block;max-width:88vw;white-space:nowrap;border-radius:999px;background:#fff;padding:12px 18px;font-size:13px;font-weight:800;box-shadow:0 16px 40px rgba(0,0,0,.16);transform:translateX(-50%);animation:bubbleMobile .45s ease-out both}.sceneDots{bottom:18px}@keyframes bubbleMobile{0%{opacity:0;transform:translate(-50%,12px) scale(.96)}100%{opacity:1;transform:translate(-50%,0) scale(1)}}}
@media(max-width:390px){.phoneFrame{width:min(84vw,320px);height:min(72svh,590px)}.screen{padding:34px 14px 14px}.introScreen h1{font-size:34px}.screen h1,.screen h2{font-size:29px}.cameraView{height:250px}.videoCard{height:330px}.universeThumb{width:45px;height:45px}.universeRow strong{font-size:11px}.mobileBubble{font-size:12px;padding:11px 15px}.sceneDots button{width:6px;height:6px}.sceneDots .activeDot{width:26px}}
@media(max-height:720px) and (max-width:860px){.phoneFrame{height:calc(100svh - 96px);width:min(76vw,300px)}.mobileBubble{bottom:42px}.sceneDots{bottom:14px}.screen{padding-top:32px}.introScreen h1{font-size:31px}.screen h1,.screen h2{font-size:27px}.videoCard{height:300px}.cameraView{height:230px}.collectionGrid img{height:84px}.memoryImage{height:120px}.closeScreen h2{font-size:35px}.phonePanel p,.screen p{font-size:12px}.universeList{gap:5px}.universeRow{padding:6px}.universeThumb{width:40px;height:40px}.universeRow p{display:none}}
/* V5 BALANCED FINAL OVERRIDES */
.universeScreen{padding:42px 20px 18px}.universeScreen h2{margin:13px 0 9px!important;font-size:34px!important;line-height:.88!important;letter-spacing:-.08em!important}.universeScreen>p{max-width:92%;font-size:13px!important;line-height:1.34!important;margin:0!important;color:var(--muted)}.universeList{display:grid!important;gap:8px!important;margin-top:12px!important}.universeRow{display:flex!important;gap:9px!important;align-items:center!important;padding:8px!important;border-radius:19px!important;background:#fff!important;box-shadow:0 10px 25px rgba(0,0,0,.07)!important;transition:.25s!important}.activeUniverseRow{transform:scale(1.012)!important;box-shadow:0 0 0 2px #111,0 14px 30px rgba(0,0,0,.11)!important}.universeThumb{width:54px!important;height:54px!important;border-radius:13px!important;flex:0 0 auto!important}.universeRow span{font-size:6.5px!important;font-weight:900!important;letter-spacing:.18em!important;text-transform:uppercase!important}.universeRow strong{display:block!important;margin-top:3px!important;font-size:14.5px!important;line-height:1.03!important;letter-spacing:-.045em!important}.universeRow p{display:-webkit-box!important;margin-top:1px!important;color:var(--muted)!important;font-size:11px!important;line-height:1.18!important;-webkit-line-clamp:1!important;-webkit-box-orient:vertical!important;overflow:hidden!important}.collectionGrid{display:grid!important;gap:8px!important;margin-top:10px!important}.collectionGrid.grid3{grid-template-columns:repeat(3,1fr)!important}.collectionGrid.grid2{grid-template-columns:repeat(2,1fr)!important}.collectionItem{position:relative;overflow:hidden;height:78px;border-radius:16px;background:#111;box-shadow:0 8px 20px rgba(20,16,11,.12)}.collectionItem:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 35%,rgba(0,0,0,.68) 100%)}.collectionItem img{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:0!important}.collectionItem span{position:absolute;z-index:2;left:7px;right:7px;bottom:7px;color:#fff;font-size:7px;font-weight:900;line-height:1.1;letter-spacing:.04em;text-transform:uppercase}.collectionBlock{padding:13px!important}.partnerHero{margin-top:13px!important}.partnerHero h2{font-size:34px!important}.partnerHero p{font-size:13px!important;line-height:1.3!important}
@media(max-width:860px){.universeScreen{padding:38px 15px 14px!important}.universeScreen h2{font-size:28px!important;margin:10px 0 7px!important}.universeScreen>p{font-size:11.5px!important;line-height:1.25!important;max-width:94%!important}.universeList{gap:6px!important;margin-top:9px!important}.universeRow{padding:6px!important;border-radius:16px!important;gap:7px!important}.universeThumb{width:43px!important;height:43px!important;border-radius:10px!important}.universeRow strong{font-size:12px!important}.universeRow p{font-size:9px!important}.universeRow span{font-size:5.5px!important;letter-spacing:.16em!important}.collectionGrid{gap:6px!important}.collectionItem{height:62px!important;border-radius:14px!important}.collectionItem span{font-size:6px!important}.partnerHero{padding:16px!important}.partnerHero h2{font-size:28px!important}.partnerHero p{font-size:12px!important}}
@media(max-width:390px){.universeScreen{padding-top:36px!important}.universeScreen h2{font-size:26px!important}.universeThumb{width:40px!important;height:40px!important}.universeRow strong{font-size:11px!important}.universeRow p{display:block!important;font-size:8.5px!important}.collectionItem{height:55px!important}.collectionItem span{font-size:5.5px!important}}


/* FINAL UI BALANCE OVERRIDES — V7
   Keeps the validated mobile/video behavior, improves visual weight on Universe and Partner screens. */
.universeScreen{padding:40px 20px 18px!important}.universeScreen h2{margin:11px 0 8px!important;font-size:33px!important;line-height:.88!important;letter-spacing:-.08em!important}.universeScreen>p{max-width:92%!important;font-size:12.5px!important;line-height:1.30!important;margin:0!important;color:var(--muted)!important}.universeList{gap:8px!important;margin-top:13px!important}.universeRow{padding:9px!important;border-radius:20px!important;gap:10px!important}.universeThumb{width:60px!important;height:60px!important;border-radius:14px!important}.universeRow strong{font-size:15px!important;line-height:1.03!important}.universeRow p{font-size:11px!important;line-height:1.18!important}.collectionBlock{margin-top:16px!important;padding:16px!important;border-radius:27px!important}.collectionBlock>strong{font-size:20px!important;line-height:1.02!important;letter-spacing:-.055em!important}.partnerHero{margin-top:13px!important;min-height:148px!important;border-radius:28px!important;padding:24px!important;display:flex!important;flex-direction:column!important;justify-content:center!important}.partnerHero h2{font-size:36px!important;line-height:.86!important;letter-spacing:-.085em!important}.partnerHero p{margin-top:12px!important;font-size:14.5px!important;line-height:1.24!important}.collectionGrid{gap:10px!important;margin-top:14px!important}.collectionItem{height:96px!important;border-radius:18px!important}.collectionItem span{font-size:7px!important}.collectionGrid.grid2 .collectionItem{height:126px!important}.partnerChips span,.layerGrid div{font-size:11px!important}
@media(max-width:860px){.universeScreen{padding:36px 15px 14px!important}.universeScreen h2{font-size:27px!important;margin:9px 0 6px!important}.universeScreen>p{font-size:11px!important;line-height:1.23!important;max-width:94%!important}.universeList{gap:6px!important;margin-top:9px!important}.universeRow{padding:7px!important;border-radius:17px!important;gap:8px!important}.universeThumb{width:46px!important;height:46px!important;border-radius:11px!important}.universeRow strong{font-size:12.5px!important}.universeRow p{font-size:9px!important}.collectionBlock{margin-top:12px!important;padding:14px!important;border-radius:23px!important}.collectionBlock>strong{font-size:18px!important}.partnerHero{min-height:122px!important;padding:18px 20px!important;border-radius:24px!important}.partnerHero h2{font-size:29px!important}.partnerHero p{font-size:12.5px!important;margin-top:9px!important}.collectionGrid{gap:7px!important;margin-top:10px!important}.collectionItem{height:76px!important;border-radius:15px!important}.collectionItem span{font-size:6.5px!important}.collectionGrid.grid2 .collectionItem{height:96px!important}}
@media(max-width:390px){.universeScreen{padding-top:34px!important}.universeScreen h2{font-size:25px!important}.universeThumb{width:42px!important;height:42px!important}.universeRow strong{font-size:11.5px!important}.universeRow p{display:block!important;font-size:8.5px!important}.collectionItem{height:68px!important}.collectionItem span{font-size:5.8px!important}.collectionGrid.grid2 .collectionItem{height:86px!important}.partnerHero h2{font-size:26px!important}.collectionBlock>strong{font-size:16px!important}}

`;
