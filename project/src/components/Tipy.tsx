import { Link } from 'react-router-dom';

export default function Tipy() {
  return (
    <section
      id="tipy"
      className="py-20 sm:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 relative overflow-hidden"
      aria-labelledby="tipy-heading"
    >
      {/* Dekoratívne pozadie */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* ĽAVÁ STRANA - Marketing copy - NA MOBILE PRVÁ (order-1), CENTROVANÁ */}
          <div className="text-white space-y-6 order-1 lg:order-1">

            {/* VZOREC: Zadajte email a získajte ZADARMO - CENTROVANÝ */}
            <div className="flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2 bg-green-500/30 backdrop-blur-sm px-6 py-3 rounded-full border border-green-300/40 hover:bg-green-500/40 hover:scale-105 transition-all duration-300 cursor-pointer">
                <span className="text-4xl">🎁</span>
                <span className="font-bold text-white text-base sm:text-lg uppercase tracking-wide">
                  Zadajte email a získajte ZADARMO
                </span>
              </div>
            </div>

            {/* NADPIS - CENTROVANÝ NA MOBILE */}
            <h2
              id="tipy-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-center lg:text-left"
            >
              <span className="text-yellow-300">7 TRIKOV,</span> ktoré predĺžia životnosť vášho telefónu{' '}
              <span className="text-yellow-300 inline-block">
                o 3 roky
              </span>
            </h2>

            {/* PODNADPIS - CENTROVANÝ NA MOBILE */}
            <p className="text-xl sm:text-2xl text-blue-50 font-semibold leading-relaxed text-center lg:text-left">
              Servisní technici toto neprezradia zákazníkom.{' '}
              <span className="inline-block">
                Ušetrite <strong className="text-yellow-300">stovky eur</strong> na opravách.
              </span>
            </p>

            {/* ČO ZÍSKA - 3 hlavné benefity */}
            <div className="space-y-4 text-base sm:text-lg">
              {/* CENTROVANÝ NADPIS */}
              <p className="font-bold text-yellow-300 text-center lg:text-left">Napríklad zistíte:</p>
              
              <div className="space-y-2.5">
                <div className="flex items-start gap-2">
                  <span className="text-xl mt-1">🔋</span>
                  <p className="leading-relaxed text-blue-50">
                    Jednoduchý trik s nabíjaním, ktorý predĺži životnosť batérie o roky
                  </p>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="text-xl mt-1">⚠️</span>
                  <p className="leading-relaxed text-blue-50">
                    5 varovných signálov, že váš telefón zomrie do 30 dní
                  </p>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="text-xl mt-1">💰</span>
                  <p className="leading-relaxed text-blue-50">
                    Kedy sa oplatí oprava a kedy radšej kúpiť nový
                  </p>
                </div>
              </div>

              {/* FOMO BOX */}
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border-2 border-yellow-400/40 rounded-xl p-4 mt-4">
                <p className="font-bold text-yellow-300 text-base mb-1">
                  + Ďalšie 4 triky, ktoré...
                </p>
                <p className="text-sm text-white leading-relaxed">
                  ...vám žiadny konkurenčný servis neprezradí. Tieto informácie vás môžu stáť <strong>stovky eur</strong>, ak ich nebudete poznať.
                </p>
              </div>
            </div>

            {/* ČO MUSÍ UROBIŤ - JASNÁ VÝZVA */}
            <div className="bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-2xl p-5">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-3xl">👇</span>
                <div>
                  <p className="font-black text-xl text-yellow-300 mb-1">
                    {/* Desktop: "vpravo" | Mobile: "nižšie" */}
                    <span className="hidden lg:inline">Zadajte email vpravo →</span>
                    <span className="lg:hidden">Zadajte email nižšie ↓</span>
                  </p>
                  <p className="text-white text-sm leading-relaxed">
                    a okamžite získajte <strong>prístup k 7 trikom</strong> 
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100 pt-3 border-t border-white/20">
                <span className="flex items-center gap-1">
                  <span>⚡</span>
                  <span>Doručenie okamžite</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span>🔒</span>
                  <span>Bez spamu</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span>✓</span>
                  <span>540+ ľudí</span>
                </span>
              </div>
            </div>

            {/* SOCIAL PROOF + URGENTNOSŤ */}
            <div className="bg-red-500/20 backdrop-blur-sm border border-red-300/30 rounded-xl p-4">
              <p className="text-sm text-red-100 leading-relaxed">
                <strong className="text-white">💰 POZOR:</strong> Priemerná oprava telefónu stojí <strong className="text-yellow-300">€80-150</strong> (displej €80-120, batéria €60-80). 
                Už <strong className="text-yellow-300">540+ ľudí</strong> si stiahlo tieto triky a ušetrilo stovky eur. 
                Nezmeškajte príležitosť!
              </p>
            </div>

            <p className="text-xs text-blue-200 text-center lg:text-left">
              Odoslaním získate 7 trikov + exkluzívne zľavy na Fixanto služby.{' '}
              <Link to="/ochrana-osobnych-udajov" className="underline hover:text-white font-medium">
                Ochrana údajov
              </Link>
              . Odhlásenie jedným klikom.
            </p>
          </div>

          {/* PRAVÁ STRANA - FORMULÁR + VYKUP - NA MOBILE DRUHÁ (order-2) */}
          <div className="space-y-6 order-2 lg:order-2">

            {/* MailerLite Form - IFRAME EMBED */}
            <div className="bg-white rounded-2xl shadow-2xl relative overflow-hidden p-1">
              
              {/* Badge */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg z-20 whitespace-nowrap animate-pulse">
                <span className="hidden sm:inline">🔥 540+ ľudí si to už stiahlo!</span>
                <span className="sm:hidden">🔥 540+ stiahnutí</span>
              </div>

              {/* Form Container */}
              <div className="w-full pt-10 rounded-xl bg-gradient-to-br from-blue-50 via-white to-blue-50">
                <iframe
                  src="https://preview.mailerlite.io/forms/1953614/172475491924575429/share"
                  width="100%"
                  height="650"
                  frameBorder="0"
                  style={{ border: 'none', display: 'block' }}
                  title="MailerLite Form"
                  className="rounded-lg"
                ></iframe>
              </div>
            </div>

            {/* ORANŽOVÁ BUBLINKA - VYKUP */}
            <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-2xl shadow-xl overflow-hidden relative group hover:shadow-2xl transition-all duration-300">

              {/* Animované Apple ikony v pozadí */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-2 right-4 text-6xl animate-pulse">🍎</div>
                <div className="absolute bottom-2 left-4 text-6xl animate-pulse" style={{ animationDelay: '1s' }}>🍎</div>
              </div>

              <div className="relative p-4 sm:p-5">

                {/* Horný badge - CENTROVANÝ NA MOBILE */}
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full mb-2 mx-auto lg:mx-0">
                  <span className="text-yellow-300 text-lg">💰</span>
                  <span className="text-white text-xs sm:text-sm font-bold uppercase tracking-wide">
                    Férové ceny • Okamžitá ponuka
                  </span>
                </div>

                {/* Hlavný nadpis - CENTROVANÝ NA MOBILE */}
                <h3 className="text-white font-black text-lg sm:text-xl mb-2 leading-tight text-center lg:text-left">
                  Máte staré alebo poškodené Apple zariadenie?
                </h3>

                {/* Popis - CENTROVANÝ NA MOBILE */}
                <p className="text-orange-50 text-sm mb-3 leading-relaxed text-center lg:text-left">
                  Vykúpime <strong className="text-white">iPhone, MacBook, iPad, Apple Watch</strong> – s rozbitým displejom, nefunkčné, pokazené!
                </p>

                {/* Benefity */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-2 py-1.5">
                    <span className="text-yellow-300 text-base">✓</span>
                    <span className="text-white text-xs font-semibold">Poškodené OK</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-2 py-1.5">
                    <span className="text-yellow-300 text-base">✓</span>
                    <span className="text-white text-xs font-semibold">Férová cena</span>
                  </div>
                </div>

                {/* CTA tlačidlo */}
                <Link
                  to="/vykup-apple"
                  className="block w-full bg-white text-orange-600 text-center px-5 py-3 rounded-xl font-black text-base shadow-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-200"
                >
                  🍎 Zistiť cenu výkupu
                </Link>

                <p className="text-orange-100 text-xs text-center mt-2">
                  ⚡ iPhone • MacBook • iPad • Apple Watch
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
