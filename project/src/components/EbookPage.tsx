import React from 'react';
import { Helmet } from 'react-helmet-async';
import '../styles/ebook.css';

export default function EbookPage() {
  return (
    <>
      {/* SEO OCHRANA - Google NEINDEXUJE túto stránku */}
      <Helmet>
        <title>7 Trikov pre váš telefón - Fixanto</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
        <meta name="description" content="Exkluzívny e-book pre registrovaných užívateľov Fixanto." />
        <link rel="canonical" href="https://fixanto.sk/" />
      </Helmet>

      <div className="ebook-container">
        
        {/* STRANA 1: COVER */}
        <div className="page cover">
          <div style={{background: 'rgba(0,0,0,0.3)', padding: '15px 25px', borderRadius: '10px', marginBottom: '20px', border: '2px solid rgba(255,215,0,0.5)'}}>
            <p style={{fontSize: '1.1em', margin: 0, fontWeight: 'bold', color: '#FFD700'}}>
              🔒 Tajné informácie servisných technikov
            </p>
          </div>
          
          <h1>7 TRIKOV, KTORÉ PREDĹŽIA ŽIVOT TELEFÓNU O 3+ ROKY</h1>
          <p className="subtitle">Informácie, ktoré žiadny konkurenčný servis nechce, aby ste poznali</p>
          
          <div className="warning-box">
            <p style={{fontSize: '1.2em', marginBottom: '15px'}}><strong>💡 540+ ľudí už vie:</strong></p>
            <p style={{fontSize: '1.1em', lineHeight: '1.6'}}>
              Ako ušetriť €100-€500 ročne na opravách a predĺžiť životnosť telefónu bez drahých nákladov.
            </p>
            <p style={{fontSize: '1.15em', marginTop: '15px', color: '#FFD700', fontWeight: 'bold'}}>
              NEBUĎTE POSLEDNÝ, KTO TO ZISTÍ.
            </p>
          </div>
          
          <p className="author"><strong>Štefan Hupčík | Fixanto Servis</strong><br/>Certifikovaný technik • 5+ rokov skúseností</p>
        </div>

        {/* STRANA 2: INTRO */}
        <div className="page">
          <h2>🔥 Prečo 70% opráv by sa nikdy nemalo stať?</h2>
          
          <p>Volám sa Štefan a každý deň vidím v servise ten istý scenár: <strong>Ľudia platia stovky eur za opravy, ktorým sa dalo zabrániť.</strong></p>
          
          <div className="warning">
            <p><strong>Pravda:</strong> Väčšina servisov zarába práve na opravách, ktoré by sa nikdy nemali stať. Prečo by vám radili, ako im predísť?</p>
          </div>
          
          <p>V tomto e-booku sa s vami delím o know-how z tisícok opráv. <strong>Aplikujte týchto 7 trikov a ušetríte minimálne €200-€500 ročne.</strong></p>
        </div>

        {/* STRANA 3: TIP 1-2 */}
        <div className="page">
          <h2>💡 7 Trikov Servisných Technikov</h2>
          
          <div className="tip-box">
            <h3><span className="tip-number">1</span> Batéria: Nabíjajte inteligentne</h3>
            
            <p><strong>Problém:</strong> Batéria drží rok, potom náhle vydrží len 3 hodiny → výmena €70-€90.</p>
            
            <p><strong>Riešenie (predĺži životnosť batérie o 2x):</strong></p>
            <ul>
              <li><strong>Nabíjajte medzi 20-80%</strong> (nie 0-100%). iPhone: Nastavenia → Batéria → Optimalizované nabíjanie. Android: AccuBattery app</li>
              <li><strong>NIE cez noc!</strong> Telefón "trickle charge" ničí kapacitu o 15-25% rýchlejšie</li>
              <li><strong>Vyhnite sa horúčave</strong> – nabíjanie v aute na slnku (&gt;30°C) = 3x rýchlejšia degradácia</li>
              <li><strong>Používajte originálne nabíjačky</strong> (alebo Anker/Belkin) – lacné z Aliexpress = prepäťové poškodenie</li>
            </ul>
            
            <div className="success">
              <p><strong>💰 Ušetríte:</strong> €70-€90 každé 2-3 roky + telefón vydrží dlhšie</p>
            </div>
          </div>
          
          <div className="tip-box">
            <h3><span className="tip-number">2</span> Displej: 3-vrstvová ochrana</h3>
            
            <p><strong>Problém:</strong> Rozbitý displej = €80-€350 (najčastejšia oprava).</p>
            
            <p><strong>Riešenie (zníži riziko poškodenia o 90%):</strong></p>
            <ul>
              <li><strong>KVALITNÉ ochranné sklo</strong> (€15-€25) – Spigen, ESR, Nillkin. NIE čínske za €3 – neprenášajú náraz správne</li>
              <li><strong>Obal s "raised edges"</strong> – ochrana pri páde na rovinu (okraje vyčnievajú 1-2mm nad displej)</li>
              <li><strong>Výmena skla každých 6-12 mesiacov</strong> – aj keď nie je viditeľne poškodené, strácalo ochranné vlastnosti</li>
            </ul>
            
            <div className="warning">
              <p><strong>🚩 Test kvality skla:</strong> Zľahka poklopte prstom – nekvalitné sklo "duní", kvalitné je pevne prilepené bez medzery.</p>
            </div>
            
            <div className="success">
              <p><strong>💰 Ušetríte:</strong> €80-€350 na výmene displeja</p>
            </div>
          </div>
        </div>

        {/* STRANA 4: TIP 3-4 */}
        <div className="page">
          <div className="tip-box">
            <h3><span className="tip-number">3</span> Konektor: Prach = €80 oprava</h3>
            
            <p><strong>Problém:</strong> Telefón sa nabíja pomaly/vôbec → myslíte si že konektor/batéria → €40-€90 oprava. <strong>V 60% prípadov je to len prach.</strong></p>
            
            <p><strong>Riešenie (2 minúty práce):</strong></p>
            <ol>
              <li>Osviťte konektor baterkou – vidíte prach?</li>
              <li><strong>DREVENÝ špáradlo</strong> (NIE kovové špendlíky!) – jemne vyškrabte prach</li>
              <li>Ofúknite alebo vysajte (suchý vysávač na najnižšiu)</li>
              <li>Opakujte každé 2 mesiace</li>
            </ol>
            
            <div className="warning">
              <p><strong>⚠️ POZOR:</strong> Kovové predmety = skrat a poškodenie kontaktov!</p>
            </div>
            
            <div className="success">
              <p><strong>💰 Ušetríte:</strong> €40-€90 na výmene konektora + batéria vydrží dlhšie (lepšie nabíjanie)</p>
            </div>
          </div>
          
          <div className="tip-box">
            <h3><span className="tip-number">4</span> Softvér: 90% problémov vyriešite ZADARMO</h3>
            
            <p><strong>Problém:</strong> Telefón sa zasekáva/spomaľuje → myslíte si že matičná doska (€150-€300). <strong>V 70% prípadov je to len softvér.</strong></p>
            
            <p><strong>Vyskúšajte PRED návštevou servisu:</strong></p>
            <ol>
              <li><strong>Vynútený reštart:</strong> iPhone (Vol↑ → Vol↓ → držte Power), Android (Power + Vol↓ 10s)</li>
              <li><strong>Vyčistite úložisko:</strong> Zálohujte fotky do Google Photos/iCloud, vymažte cache (Nastavenia → Úložisko)</li>
              <li><strong>Aktualizujte systém:</strong> iOS/Android updaty opravujú 70% "záhadných" chýb</li>
              <li><strong>Továrne nastavenia</strong> (až ako posledná možnosť – ZÁLOHUJTE DÁTA!)</li>
            </ol>
            
            <div className="warning">
              <p><strong>🚩 Červená vlajka:</strong> Servis navrhuje výmenu matičnej dosky BEZ diagnostiky? Podozrivé. Vyžiadajte si diagnostický report!</p>
            </div>
            
            <div className="success">
              <p><strong>💰 Ušetríte:</strong> €80-€300 na zbytočných opravách</p>
            </div>
          </div>
        </div>

        {/* STRANA 5: TIP 5-6 */}
        <div className="page">
          <div className="tip-box">
            <h3><span className="tip-number">5</span> Vlhkosť: Neviditeľný zabijak</h3>
            
            <p><strong>Problém:</strong> Nejde len o "spadol do vody". Pára z kúpeľne, potenie v lete, kondenzácia = postupné poškodenie (€150-€400).</p>
            
            <p><strong>Varovné signály:</strong></p>
            <ul>
              <li>Hmla pod kamerou (iPhone častý problém)</li>
              <li>Skreslený zvuk z reproduktora</li>
              <li>Varovanie "Konektor mokrý" aj keď je suchý</li>
            </ul>
            
            <p><strong>Prevencia:</strong></p>
            <ul>
              <li><strong>NIE do kúpeľne pri sprche</strong> – para prenikne aj cez IP68 (vodotesnosť platí len na čistú vodu, nie paru)</li>
              <li><strong>Nikdy nenabíjajte</strong> ak vidíte varovanie "Liquid detected" – počkajte 3-4 hodiny</li>
              <li>Rosenie (zima→teplo)? Nechajte telefón vypnutý 30 min pred použitím</li>
            </ul>
            
            <div className="warning">
              <p><strong>⚠️ Mýtus:</strong> "Ryža vysušuje telefón" – NIE! Používajte silikagél (malé vrecúška) alebo ventilátor 24h.</p>
            </div>
            
            <div className="success">
              <p><strong>💰 Ušetríte:</strong> €150-€400 na opravách po kontakte s vodou</p>
            </div>
          </div>
          
          <div className="tip-box">
            <h3><span className="tip-number">6</span> Aplikácie: Vyčistite digitálny bordel</h3>
            
            <p><strong>Problém:</strong> Batéria drží 3 hodiny, telefón sa prehreje → myslíte si batéria/hardvér. <strong>V 50% prípadov sú to "zombie" aplikácie.</strong></p>
            
            <p><strong>Aplikácie, ktoré vysávajú batériu (vypnite/vymažte):</strong></p>
            <ul>
              <li><strong>Facebook app</strong> – používajte web verziu (3x menšia spotreba)</li>
              <li><strong>Messenger</strong> – konštantne beží v pozadí</li>
              <li><strong>TikTok/Instagram</strong> – auto-play videá aj keď je app v pozadí</li>
              <li><strong>Antivírusy</strong> (na iPhone zbytočné, Android stačí Google Play Protect)</li>
            </ul>
            
            <p><strong>Kontrola:</strong> Nastavenia → Batéria → Battery Usage. Vidíte appku nad 20%? Vypnite "Background App Refresh".</p>
            
            <div className="success">
              <p><strong>💰 Ušetríte:</strong> Predĺžite životnosť batérie o 30-50% BEZ výmeny</p>
            </div>
          </div>
        </div>

        {/* STRANA 6: TIP 7 + KEDY DO SERVISU */}
        <div className="page">
          <div className="tip-box">
            <h3><span className="tip-number">7</span> Updaty: Bezpečnosť = dlhšia životnosť</h3>
            
            <p><strong>Problém:</strong> Ignorujete updaty → malware/spyware → ukradnuté dáta/pomalý telefón → myslíte si že telefón je starý → kupujete nový.</p>
            
            <p><strong>Riešenie (1x za 2 týždne):</strong></p>
            <ul>
              <li><strong>iOS:</strong> Nastavenia → Všeobecné → Aktualizácia softvéru</li>
              <li><strong>Android:</strong> Nastavenia → Systém → Aktualizácia systému</li>
              <li><strong>Aplikácie:</strong> Zapnite auto-update (Google Play / App Store)</li>
            </ul>
            
            <div className="success">
              <p><strong>💰 Ušetríte:</strong> Predĺžite životnosť telefónu o 1-2 roky + bezpečnosť dát</p>
            </div>
          </div>
          
          <h2>📌 Kedy NAOZAJ potrebujete servis?</h2>
          
          <div className="warning">
            <p><strong>ÁNO, choďte do servisu:</strong></p>
            <ul>
              <li>Batéria &lt;50% kapacity (Settings → Battery Health)</li>
              <li>Fyzické poškodenie (praskliny, mrtvé pixely)</li>
              <li>Prehrievanie nad 45°C bez záťaže</li>
              <li>Mechanické poškodenie (pád do vody, rozbitý konektor)</li>
            </ul>
          </div>
          
          <div className="success">
            <p><strong>NIE, skúste najprv vyššie tipy:</strong></p>
            <ul>
              <li>Telefón len spomalil</li>
              <li>Aplikácie crashujú</li>
              <li>Slabý signál (98% = problém operátora)</li>
              <li>Rýchle vybíjanie (najprv vypnite background apps)</li>
            </ul>
          </div>
        </div>

        {/* STRANA 7: ZHRNUTIE + PONUKA */}
        <div className="page">
          <h2>🎯 Zhrnutie: Koľko ušetríte?</h2>
          
          <div className="stats-box">
            <div className="stat">
              <span className="stat-number">€300-€500</span>
              <span className="stat-label">ročne na opravách</span>
            </div>
            <div className="stat">
              <span className="stat-number">2-3 roky</span>
              <span className="stat-label">dlhšia životnosť telefónu</span>
            </div>
            <div className="stat">
              <span className="stat-number">7 trikov</span>
              <span className="stat-label">ktoré môžete použiť DNES</span>
            </div>
          </div>
          
          <h2>💬 Zdieľajte tieto informácie!</h2>
          
          <p>Pomohli vám tieto tipy? <strong>Zdieľajte tento odkaz s priateľmi a rodinou.</strong> Pomôžete im ušetriť stovky eur.</p>
          
          <div className="coupon upsell">
            <div style={{background: 'rgba(0,0,0,0.3)', padding: '15px 25px', borderRadius: '10px', marginBottom: '20px', border: '2px solid rgba(255,215,0,0.5)'}}>
              <p style={{fontSize: '1.1em', margin: 0, fontWeight: 'bold', color: '#FFD700'}}>
                🎁 BONUS pre čitateľov e-booku
              </p>
            </div>
            
            <h2>KOMPLETNÁ DIAGNOSTIKA + ČISTENIE</h2>
            
            <p style={{fontSize: '2em', margin: '20px 0', fontWeight: 'black', color: '#FFD700'}}>
              LEN €15
            </p>
            <p style={{fontSize: '1.1em', marginBottom: '20px'}}>
              (Bežná cena: €30 | Ušetríte 50%)
            </p>
            
            <div className="success">
              <p><strong>✅ Čo zahŕňa:</strong></p>
              <ul style={{textAlign: 'left', marginLeft: '20px'}}>
                <li>Kontrola stavu batérie (kapacita, cykly nabíjania)</li>
                <li>Profesionálne čistenie konektora ultrazvukom</li>
                <li>Test nabíjania a reproduktorov</li>
                <li>Kontrola displejových pixelov</li>
                <li>Odborné odporúčanie (oprava áno/nie?)</li>
              </ul>
            </div>
            
            <p style={{fontSize: '1.3em', marginTop: '25px'}}><strong>Trvanie: 15-20 minút | Záruka: 30 dní</strong></p>
            
            <a href="https://fixanto.sk/kontakt" className="cta-button" style={{fontSize: '1.3em', padding: '20px 40px', margin: '30px auto', display: 'block', width: 'fit-content', textDecoration: 'none'}}>
              📅 OBJEDNAŤ ZA €15
            </a>
            
            <p style={{fontSize: '1.2em', color: '#FFD700', marginTop: '20px'}}>
              ⏰ Ponuka platí 30 dní od stiahnutia e-booku
            </p>
            
            <div style={{background: 'rgba(255,255,255,0.15)', padding: '20px', borderRadius: '10px', marginTop: '25px'}}>
              <p><strong>📍 FIXANTO Servis</strong></p>
              <p>Dolná Súča 877, 913 26</p>
              <p><strong>📞 0949 344 600</strong></p>
              <p>⏰ Po-Pia 9:00-17:00 | So 9:00-12:00</p>
            </div>
          </div>
          
          <div className="footer">
            <p><strong>S pozdravom,</strong></p>
            <p style={{fontSize: '1.3em', margin: '15px 0'}}><strong>Štefan Hupčík | Fixanto Servis</strong></p>
            <p><em>"Férové ceny = spokojní zákazníci"</em></p>
            <p style={{marginTop: '25px', fontSize: '0.95em'}}>
              <strong>P.S.</strong> Diagnostika za €15 platí len 30 dní – využite ju kým je čas! ⏳
            </p>
            
            <hr style={{margin: '30px 0'}}/>
            
            <p style={{fontSize: '0.85em'}}>
              © 2025 Fixanto - Servis mobilov<br/>
              Dolná Súča 877, 913 26 | 📞 0949 344 600<br/>
              E-book len na osobné použitie. Všetky práva vyhradené.
            </p>
          </div>
        </div>

      </div>
    </>
  );
}
