import type { Lang } from './siteCopy';

export type GameId = 'time-market' | 'time-thief' | 'slow-dodge';

export type SixFaqs = readonly [
  { question: string; answer: string },
  { question: string; answer: string },
  { question: string; answer: string },
  { question: string; answer: string },
  { question: string; answer: string },
  { question: string; answer: string },
];

export interface GameTranslation {
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  mechanic: string;
  modes: readonly string[];
  session: string;
  offline: string;
  audience: string;
  features: readonly string[];
  disclaimer?: string;
  faqs: SixFaqs;
}

interface GameDefinition {
  id: GameId;
  slug: string;
  packageId: string;
  genre: string;
  icon: string;
  featureGraphic: string;
  screenshots: Record<Lang, string[]>;
  chest: string;
  ogImage: string;
  translations: Record<Lang, GameTranslation>;
}

function screenshotSet(game: GameId, lang: Lang, count: number): string[] {
  return Array.from({ length: count }, (_, index) =>
    `/screenshots/${game}/${lang}/${String(index + 1).padStart(2, '0')}.webp`,
  );
}

export const GAMES: Record<GameId, GameDefinition> = {
  'time-market': {
    id: 'time-market',
    slug: 'time-market',
    packageId: 'com.demrivo.timemarket',
    genre: 'Arcade, timing, strategy',
    icon: '/images/games/time-market/icon.webp',
    featureGraphic: '/images/games/time-market/feature.webp',
    screenshots: {
      en: screenshotSet('time-market', 'en', 4),
      tr: screenshotSet('time-market', 'tr', 4),
      de: screenshotSet('time-market', 'de', 4),
      es: screenshotSet('time-market', 'es', 4),
      pt: screenshotSet('time-market', 'pt', 4),
    },
    chest: '/images/games/time-market/vault-chest.webp',
    ogImage: '/images/og/time-market.png',
    translations: {
      en: {
        title: 'Time Market',
        subtitle: 'Trade your seconds',
        tagline: 'Read the signal. Choose when to exit. Your life clock keeps moving.',
        description: 'A timing arcade game about fictional time positions. Hold to open a position and release to realize its result: gains add seconds, losses take them away. Fill a session profit quota before your life clock runs out.',
        mechanic: 'Hold to open a fictional position, then release to close it. The life clock always runs; realized gains add time and losses subtract it.',
        modes: ['Session: reach the session profit quota before your life clock reaches zero.', 'Endless Market: survive as market phases and clock speed increase; unlocks after completing Session 3.'],
        session: 'Variable short runs. Sessions start with 35 seconds of life; realized profit can add time.',
        offline: 'The game simulation and saves work on-device. Google ads require a connection and may be unavailable offline.',
        audience: 'Players who enjoy timing choices, readable risk/reward and arcade score runs.',
        features: ['Fictional rising and falling price waves with short news hints; there is no live market feed.', 'Optional Freeze, Shield and 2× multiplier jokers; they affect in-game time only.', 'Daily quests, combo scoring and a legendary chest every fifth completed session.'],
        disclaimer: 'This is a fictional arcade game. It does not involve real money, deposits, withdrawals, real financial products or financial advice. In-game time and coins have no cash value.',
        faqs: [
          { question: 'Is Time Market a real trading or investing app?', answer: 'No. It is a fictional timing arcade game. There are no real assets, deposits, withdrawals, financial advice or real-money trades.' },
          { question: 'How do I play a session?', answer: 'Hold the screen to open a fictional position, then release to close it. Realized gains move the session quota forward and add life; losses reduce life.' },
          { question: 'What modes are available?', answer: 'Session mode has a rising profit quota. Endless Market removes the quota and increases pressure through phases; it unlocks after Session 3 is completed.' },
          { question: 'Can I play offline?', answer: 'The game simulation and local progress work on-device. Online ads are provided by Google and may not load without an internet connection.' },
          { question: 'What do the jokers do?', answer: 'Freeze, Shield and 2× multiplier are optional in-game helpers. They change the timing challenge, not real money or financial outcomes.' },
          { question: 'Does the game save my progress?', answer: 'Yes. Progress, settings and statistics are saved locally on your device. The Android version also integrates Google AdMob and UMP for advertising and consent choices where required.' },
        ],
      },
      tr: {
        title: 'Zaman Borsası',
        subtitle: 'Saniyeni yatır',
        tagline: 'Sinyali oku. Ne zaman çıkacağını seç. Ömür saatin işlemeye devam eder.',
        description: 'Kurgusal zaman pozisyonları üzerine bir zamanlama arcade oyunu. Pozisyon açmak için basılı tut, sonucu gerçekleştirmek için bırak: kâr saniye ekler, zarar saniye götürür. Ömür saatin bitmeden seans kâr kotasını doldur.',
        mechanic: 'Kurgusal pozisyon açmak için basılı tut, kapatmak için bırak. Ömür saati daima akar; gerçekleşen kâr süre ekler, zarar süre düşürür.',
        modes: ['Seans: ömür saatin sıfırlanmadan seans kâr kotasına ulaş.', 'Sonsuz Piyasa: piyasa evreleri ve saat hızı artarken dayan; 3. Seans tamamlanınca açılır.'],
        session: 'Süresi değişen kısa turlar. Seanslar 35 saniyelik ömürle başlar; gerçekleşen kâr süre ekleyebilir.',
        offline: 'Oyun simülasyonu ve kayıtlar cihazda çalışır. Google reklamları bağlantı gerektirir ve çevrimdışıyken gösterilemeyebilir.',
        audience: 'Zamanlama kararlarını, okunabilir risk-ödül dengesini ve arcade skor turlarını sevenler.',
        features: ['Kısa haber ipuçlarıyla kurgusal yükseliş ve düşüş dalgaları; canlı piyasa verisi yoktur.', 'İsteğe bağlı Dondur, Kalkan ve 2× Çarpan jokerleri yalnızca oyun içi süreyi etkiler.', 'Günlük görevler, kombo skoru ve tamamlanan her beşinci seansta efsanevi kasa.'],
        disclaimer: 'Bu kurgusal bir arcade oyunudur. Gerçek para, para yatırma/çekme, gerçek finansal ürün veya finansal tavsiye içermez. Oyun içi zaman ve jetonların nakit değeri yoktur.',
        faqs: [
          { question: 'Zaman Borsası gerçek bir yatırım veya alım satım uygulaması mı?', answer: 'Hayır. Kurgusal bir zamanlama arcade oyunudur. Gerçek varlık, para yatırma/çekme, finansal tavsiye veya gerçek parayla işlem yoktur.' },
          { question: 'Bir seansı nasıl oynarım?', answer: 'Kurgusal pozisyon açmak için ekrana basılı tut, kapatmak için bırak. Gerçekleşen kâr seans kotasını ilerletip ömür ekler; zarar ömrü azaltır.' },
          { question: 'Hangi modlar var?', answer: 'Seans modunda kâr kotası giderek yükselir. Sonsuz Piyasa’da kota yoktur, evrelerle baskı artar; 3. Seans tamamlanınca açılır.' },
          { question: 'Çevrimdışı oynayabilir miyim?', answer: 'Oyun simülasyonu ve yerel ilerleme cihazda çalışır. Google tarafından sunulan çevrimiçi reklamlar internet bağlantısı olmadan yüklenmeyebilir.' },
          { question: 'Jokerler ne işe yarar?', answer: 'Dondur, Kalkan ve 2× Çarpan isteğe bağlı oyun yardımcılarıdır. Zamanlama mücadelesini değiştirir; gerçek para veya finansal sonuçlarla ilgileri yoktur.' },
          { question: 'Oyun ilerlememi kaydediyor mu?', answer: 'Evet. İlerleme, ayarlar ve istatistikler cihazında yerel olarak saklanır. Android sürümünde reklam ve gerektiğinde rıza seçenekleri için Google AdMob ve UMP de bulunur.' },
        ],
      },
      de: {
        title: 'Time Market',
        subtitle: 'Handle mit Sekunden',
        tagline: 'Lies das Signal. Wähle den Ausstieg. Deine Lebensuhr läuft weiter.',
        description: 'Ein Timing-Arcade-Spiel mit fiktiven Zeitpositionen. Halte zum Öffnen einer Position und lasse zum Realisieren des Ergebnisses los: Gewinne bringen Sekunden, Verluste kosten sie. Fülle die Sitzungsquote, bevor deine Lebensuhr abläuft.',
        mechanic: 'Halte zum Öffnen einer fiktiven Position und lasse zum Schließen los. Die Lebensuhr läuft immer; realisierte Gewinne geben Zeit, Verluste nehmen sie.',
        modes: ['Sitzung: Erreiche die Gewinnquote, bevor deine Lebensuhr null erreicht.', 'Endlosmarkt: Überstehe steigende Marktphasen und Uhrgeschwindigkeit; nach Abschluss von Sitzung 3 verfügbar.'],
        session: 'Kurze Läufe mit variabler Dauer. Sitzungen beginnen mit 35 Sekunden Lebenszeit; realisierte Gewinne können Zeit hinzufügen.',
        offline: 'Spielsimulation und Speicherstände funktionieren auf dem Gerät. Google-Werbung benötigt Internet und ist offline eventuell nicht verfügbar.',
        audience: 'Für Fans von Timing-Entscheidungen, verständlichem Risiko und Arcade-Punkteläufen.',
        features: ['Fiktive Kurswellen mit kurzen Nachrichtenhinweisen; kein Live-Marktdaten-Feed.', 'Optionale Joker Freeze, Schild und 2×-Multiplikator wirken nur auf die Spielzeit.', 'Tägliche Aufgaben, Combo-Punkte und eine legendäre Truhe nach jeder fünften abgeschlossenen Sitzung.'],
        disclaimer: 'Dies ist ein fiktives Arcade-Spiel. Es gibt kein echtes Geld, keine Ein- oder Auszahlungen, keine realen Finanzprodukte und keine Finanzberatung. Spielzeit und Spielmünzen haben keinen Geldwert.',
        faqs: [
          { question: 'Ist Time Market eine echte Handels- oder Investment-App?', answer: 'Nein. Es ist ein fiktives Timing-Arcade-Spiel ohne echte Vermögenswerte, Ein- oder Auszahlungen, Finanzberatung oder Echtgeldhandel.' },
          { question: 'Wie spiele ich eine Sitzung?', answer: 'Halte den Bildschirm, um eine fiktive Position zu öffnen, und lasse zum Schließen los. Realisierte Gewinne erhöhen die Sitzungsquote und Lebenszeit; Verluste verringern sie.' },
          { question: 'Welche Modi gibt es?', answer: 'Im Sitzungsmodus steigt die Gewinnquote. Im Endlosmarkt entfällt die Quote und der Druck wächst mit den Phasen; freigeschaltet nach Abschluss von Sitzung 3.' },
          { question: 'Kann ich offline spielen?', answer: 'Spielsimulation und lokaler Fortschritt funktionieren auf dem Gerät. Online-Anzeigen von Google benötigen möglicherweise eine Internetverbindung.' },
          { question: 'Was bewirken die Joker?', answer: 'Freeze, Schild und 2×-Multiplikator sind optionale Spielhilfen. Sie verändern die Timing-Herausforderung, nicht echtes Geld oder Finanzergebnisse.' },
          { question: 'Speichert das Spiel meinen Fortschritt?', answer: 'Ja. Fortschritt, Einstellungen und Statistiken werden lokal gespeichert. Die Android-Version integriert außerdem Google AdMob und UMP für Werbung und erforderliche Einwilligungsoptionen.' },
        ],
      },
      es: {
        title: 'Time Market',
        subtitle: 'Invierte tus segundos',
        tagline: 'Lee la señal. Elige cuándo salir. Tu reloj de vida sigue avanzando.',
        description: 'Un arcade de reflejos con posiciones de tiempo ficticias. Mantén pulsado para abrir una posición y suelta para cerrar y realizar el resultado: las ganancias añaden segundos y las pérdidas los restan. Completa la cuota de la sesión antes de que se agote tu vida.',
        mechanic: 'Mantén pulsado para abrir una posición ficticia y suelta para cerrarla. El reloj de vida nunca se detiene: las ganancias realizadas añaden tiempo y las pérdidas lo restan.',
        modes: ['Sesión: alcanza la cuota de ganancias antes de que el reloj de vida llegue a cero.', 'Mercado infinito: resiste fases y velocidad crecientes; se desbloquea al completar la Sesión 3.'],
        session: 'Partidas cortas de duración variable. Las sesiones comienzan con 35 segundos de vida; las ganancias realizadas pueden añadir tiempo.',
        offline: 'La simulación y las partidas guardadas funcionan en el dispositivo. Los anuncios de Google requieren conexión y pueden no estar disponibles offline.',
        audience: 'Para quienes disfrutan las decisiones de ritmo, el riesgo y las puntuaciones arcade.',
        features: ['Ondas de precios ficticias con breves pistas de noticias; no hay datos de mercado en vivo.', 'Comodines opcionales Congelar, Escudo y multiplicador 2×; solo afectan al tiempo del juego.', 'Misiones diarias, combos y un cofre legendario cada cinco sesiones completadas.'],
        disclaimer: 'Es un juego arcade ficticio. No incluye dinero real, depósitos, retiros, productos financieros reales ni asesoramiento financiero. El tiempo y las monedas del juego no tienen valor en efectivo.',
        faqs: [
          { question: '¿Time Market es una aplicación real de inversión o trading?', answer: 'No. Es un arcade ficticio de reflejos. No hay activos reales, depósitos, retiros, asesoramiento financiero ni operaciones con dinero real.' },
          { question: '¿Cómo se juega una sesión?', answer: 'Mantén pulsada la pantalla para abrir una posición ficticia y suelta para cerrarla. Las ganancias realizadas avanzan la cuota y añaden vida; las pérdidas reducen la vida.' },
          { question: '¿Qué modos incluye?', answer: 'El modo Sesión tiene una cuota de ganancias creciente. Mercado infinito elimina la cuota y aumenta la presión por fases; se desbloquea al completar la Sesión 3.' },
          { question: '¿Puedo jugar sin conexión?', answer: 'La simulación y el progreso local funcionan en el dispositivo. Los anuncios online de Google pueden necesitar conexión a Internet.' },
          { question: '¿Para qué sirven los comodines?', answer: 'Congelar, Escudo y multiplicador 2× son ayudas opcionales dentro del juego. Cambian el reto de tiempo, no el dinero real ni resultados financieros.' },
          { question: '¿El juego guarda mi progreso?', answer: 'Sí. El progreso, los ajustes y las estadísticas se guardan localmente. La versión Android también integra Google AdMob y UMP para anuncios y opciones de consentimiento cuando corresponda.' },
        ],
      },
      pt: {
        title: 'Time Market',
        subtitle: 'Invista seus segundos',
        tagline: 'Leia o sinal. Escolha quando sair. Seu relógio de vida continua.',
        description: 'Um arcade de timing com posições de tempo fictícias. Segure para abrir uma posição e solte para fechar e realizar o resultado: ganhos adicionam segundos e perdas os retiram. Complete a meta de lucro da sessão antes que o tempo de vida acabe.',
        mechanic: 'Segure para abrir uma posição fictícia e solte para fechá-la. O relógio de vida nunca para: ganhos realizados adicionam tempo e perdas o reduzem.',
        modes: ['Sessão: alcance a meta de lucro antes que o relógio de vida chegue a zero.', 'Mercado sem fim: sobreviva a fases e velocidade crescentes; desbloqueado após concluir a Sessão 3.'],
        session: 'Partidas curtas de duração variável. As sessões começam com 35 segundos de vida; lucros realizados podem adicionar tempo.',
        offline: 'A simulação e os dados salvos funcionam no dispositivo. Anúncios do Google precisam de conexão e podem não aparecer offline.',
        audience: 'Para quem gosta de decisões de timing, risco compreensível e pontuações arcade.',
        features: ['Ondas de preços fictícias com breves dicas de notícias; não há dados de mercado ao vivo.', 'Curingas opcionais Congelar, Escudo e multiplicador 2× afetam apenas o tempo do jogo.', 'Missões diárias, combos e um baú lendário a cada cinco sessões concluídas.'],
        disclaimer: 'Este é um jogo arcade fictício. Não envolve dinheiro real, depósitos, saques, produtos financeiros reais nem aconselhamento financeiro. O tempo e as moedas do jogo não têm valor em dinheiro.',
        faqs: [
          { question: 'Time Market é um aplicativo real de investimento ou negociação?', answer: 'Não. É um arcade fictício de timing. Não há ativos reais, depósitos, saques, aconselhamento financeiro ou negociações com dinheiro real.' },
          { question: 'Como jogo uma sessão?', answer: 'Segure a tela para abrir uma posição fictícia e solte para fechá-la. Lucros realizados avançam a meta da sessão e adicionam vida; perdas reduzem a vida.' },
          { question: 'Quais modos estão disponíveis?', answer: 'O modo Sessão tem uma meta de lucro crescente. Mercado sem fim remove a meta e aumenta a pressão por fases; desbloqueia após concluir a Sessão 3.' },
          { question: 'Posso jogar offline?', answer: 'A simulação e o progresso local funcionam no dispositivo. Anúncios online do Google podem precisar de conexão com a Internet.' },
          { question: 'O que os curingas fazem?', answer: 'Congelar, Escudo e multiplicador 2× são ajudas opcionais do jogo. Eles alteram o desafio de timing, não dinheiro real nem resultados financeiros.' },
          { question: 'O jogo salva meu progresso?', answer: 'Sim. Progresso, configurações e estatísticas são salvos localmente. A versão Android também integra Google AdMob e UMP para anúncios e opções de consentimento quando necessário.' },
        ],
      },
    },
  },
  'time-thief': {
    id: 'time-thief',
    slug: 'time-thief',
    packageId: 'com.demrivo.timethief',
    genre: 'Arcade, timing, reflexes',
    icon: '/images/games/time-thief/icon.webp',
    featureGraphic: '/images/games/time-thief/feature.webp',
    screenshots: {
      en: screenshotSet('time-thief', 'en', 5),
      tr: screenshotSet('time-thief', 'tr', 5),
      de: screenshotSet('time-thief', 'en', 5),
      es: screenshotSet('time-thief', 'es', 5),
      pt: screenshotSet('time-thief', 'pt', 5),
    },
    chest: '/images/games/time-thief/vault-chest.webp',
    ogImage: '/images/og/time-thief.png',
    translations: {
      en: {
        title: 'Time Thief',
        subtitle: 'Crack the lock. Steal seconds.',
        tagline: 'Stop the spinning hand on green, open the vault and keep your clock alive.',
        description: 'Tap when a rotating hand reaches the green target to crack a vault lock and gain seconds. Miss the timing and you lose time. Clear level goals, build a streak and open the next vault before the clock runs out.',
        mechanic: 'Tap to stop the rotating hand inside the green target. Five successful locks open a vault; hits add time and misses take it away.',
        modes: ['Level Mode: clear vault goals that grow with progression.', 'Master Mode: an advanced, uncapped vault run unlocked at Level 10.', 'Daily Heist: a date-seeded daily challenge with a weekly vault reward.'],
        session: 'Short, variable timing runs. The clock and hit/miss time changes determine each run; there is no fixed total duration.',
        offline: 'The core game and saves work on-device. Google ads need a connection and may be unavailable offline.',
        audience: 'Players who like precision taps, quick retries and rising timing difficulty.',
        features: ['A five-lock vault loop, perfect-hit timing and a danger band in advanced play.', 'Freeze, Shield and 2× multiplier jokers; a revive may be available through an ad or in-game tokens.', 'Daily challenges, 12 achievements, legendary vaults and a shareable score card.'],
        faqs: [
          { question: 'How do I open a vault?', answer: 'Tap when the rotating hand is inside the green target. A vault opens after five successful locks; a miss costs time.' },
          { question: 'Which game modes are available?', answer: 'The game has Level Mode, Master Mode unlocked at Level 10, and a date-seeded Daily Heist. Daily Heist also contributes to a weekly vault reward.' },
          { question: 'Can I play Time Thief offline?', answer: 'The core game and local saves work without a connection. Google ads need internet and may be unavailable offline.' },
          { question: 'What are the jokers?', answer: 'Freeze, Shield and 2× multiplier are optional helpers that affect the game timer or a mistake. Their in-game tokens have no cash value.' },
          { question: 'Does Time Thief have a daily challenge?', answer: 'Yes. Daily Heist uses a date-seeded challenge. Completing daily play contributes stamps toward a weekly vault reward.' },
          { question: 'What information does the Android app use?', answer: 'Game progress and settings are stored locally. The Android app also integrates Google AdMob and UMP for ads and consent choices where required; see the linked privacy policy.' },
        ],
      },
      tr: {
        title: 'Saniye Hırsızı',
        subtitle: 'Kilidi aç. Saniyeyi kap.',
        tagline: 'Dönen ibreyi yeşilde durdur, kasayı aç ve saatin işlemeye devam etsin.',
        description: 'Dönen ibre yeşil hedefe geldiğinde dokunarak kasa kilidini aç ve saniye kazan. Zamanlamayı kaçırırsan süre kaybedersin. Saat sıfırlanmadan seviye hedeflerini tamamla, seri yap ve yeni kasaları aç.',
        mechanic: 'Dönen ibre yeşil hedefteyken dokun. Beş başarılı kilit kasayı açar; isabet süre kazandırır, ıska süre götürür.',
        modes: ['Seviye Modu: ilerledikçe büyüyen kasa hedeflerini tamamla.', 'Usta Modu: 10. seviyede açılan, sınırı olmayan ileri kasa koşusu.', 'Günlük Soygun: tarihe göre oluşturulan günlük meydan okuma ve haftalık kasa ödülü.'],
        session: 'Süresi değişen kısa zamanlama turları. Her turun uzunluğu isabetlere, ıskalara ve saate bağlıdır.',
        offline: 'Temel oyun ve kayıtlar cihazda çalışır. Google reklamları bağlantı gerektirir ve çevrimdışıyken gösterilemeyebilir.',
        audience: 'Hassas dokunuşları, hızlı yeniden başlamayı ve giderek zorlaşan zamanlamayı sevenler.',
        features: ['Beş kilitli kasa döngüsü, tam isabet zamanlaması ve ileri oyunda tehlike bandı.', 'Dondur, Kalkan ve 2× Çarpan jokerleri; reklam veya oyun içi jetonla İkinci Şans seçeneği.', 'Günlük meydan okumalar, 12 başarım, efsanevi kasalar ve paylaşılabilir skor kartı.'],
        faqs: [
          { question: 'Bir kasayı nasıl açarım?', answer: 'Dönen ibre yeşil hedefteyken dokun. Beş başarılı kilit kasayı açar; ıska süre kaybettirir.' },
          { question: 'Hangi oyun modları var?', answer: 'Seviye Modu, 10. seviyede açılan Usta Modu ve tarihe göre oluşturulan Günlük Soygun vardır. Günlük oyun haftalık kasa ödülüne de katkı sağlar.' },
          { question: 'Saniye Hırsızı çevrimdışı oynanır mı?', answer: 'Temel oyun ve yerel kayıtlar bağlantısız çalışır. Google reklamları internet gerektirir ve çevrimdışıyken gösterilemeyebilir.' },
          { question: 'Jokerler ne işe yarar?', answer: 'Dondur, Kalkan ve 2× Çarpan oyun saatine veya hataya karşı isteğe bağlı yardım sağlar. Oyun içi jetonların nakit değeri yoktur.' },
          { question: 'Günlük meydan okuma var mı?', answer: 'Evet. Günlük Soygun tarihe göre oluşturulur. Günlük oyun, haftalık kasa ödülüne yönelik damga kazandırır.' },
          { question: 'Android uygulaması hangi bilgileri kullanır?', answer: 'Oyun ilerlemesi ve ayarlar cihazda saklanır. Android uygulamasında reklam ve gerektiğinde rıza seçenekleri için Google AdMob ve UMP de bulunur; ayrıntılar gizlilik politikasındadır.' },
        ],
      },
      de: {
        title: 'Time Thief',
        subtitle: 'Knack das Schloss. Gewinne Sekunden.',
        tagline: 'Stoppe den Zeiger auf Grün, öffne den Tresor und halte deine Uhr am Laufen.',
        description: 'Tippe, wenn der rotierende Zeiger das grüne Ziel erreicht, um ein Tresorschloss zu knacken und Sekunden zu gewinnen. Verfehlst du den Moment, verlierst du Zeit. Erreiche Levelziele, baue Serien auf und öffne den nächsten Tresor, bevor die Uhr abläuft.',
        mechanic: 'Tippe, wenn der drehende Zeiger im grünen Ziel ist. Fünf erfolgreiche Schlösser öffnen einen Tresor; Treffer geben Zeit, Fehlschläge kosten sie.',
        modes: ['Levelmodus: Erreiche Tresorziele, die mit dem Fortschritt wachsen.', 'Meistermodus: Ein anspruchsvoller Tresorlauf ohne feste Grenze, ab Level 10 verfügbar.', 'Täglicher Raub: Eine datumsbasierte Herausforderung mit wöchentlicher Tresorbelohnung.'],
        session: 'Kurze Läufe mit variabler Dauer. Treffer, Fehlschläge und Uhr bestimmen die Länge; eine feste Gesamtdauer gibt es nicht.',
        offline: 'Spielkern und Speicherstände funktionieren auf dem Gerät. Google-Werbung benötigt Internet und ist offline eventuell nicht verfügbar.',
        audience: 'Für Fans präziser Taps, schneller Neustarts und steigender Timing-Schwierigkeit.',
        features: ['Tresorzyklus mit fünf Schlössern, perfektem Timing und Gefahrenzone im fortgeschrittenen Spiel.', 'Joker Freeze, Schild und 2×-Multiplikator; eine zweite Chance kann per Anzeige oder Spielmünzen verfügbar sein.', 'Tägliche Herausforderungen, 12 Erfolge, legendäre Tresore und eine teilbare Punktekarte.'],
        faqs: [
          { question: 'Wie öffne ich einen Tresor?', answer: 'Tippe, wenn der drehende Zeiger im grünen Ziel ist. Nach fünf erfolgreichen Schlössern öffnet sich der Tresor; ein Fehlschlag kostet Zeit.' },
          { question: 'Welche Spielmodi gibt es?', answer: 'Es gibt den Levelmodus, den ab Level 10 verfügbaren Meistermodus und den datumsbasierten täglichen Raub. Tägliches Spielen trägt zur Wochenbelohnung bei.' },
          { question: 'Kann ich Time Thief offline spielen?', answer: 'Der Spielkern und lokale Speicherstände funktionieren ohne Verbindung. Google-Werbung benötigt Internet und ist offline eventuell nicht verfügbar.' },
          { question: 'Was bewirken die Joker?', answer: 'Freeze, Schild und 2×-Multiplikator helfen optional bei Uhr oder Fehlern. Spielmünzen haben keinen Geldwert.' },
          { question: 'Gibt es eine tägliche Herausforderung?', answer: 'Ja. Der tägliche Raub wird anhand des Datums erstellt. Tägliches Spielen bringt Stempel für eine wöchentliche Tresorbelohnung.' },
          { question: 'Welche Informationen verwendet die Android-App?', answer: 'Spielfortschritt und Einstellungen werden lokal gespeichert. Android integriert außerdem Google AdMob und UMP für Werbung und erforderliche Einwilligungsoptionen; Details stehen in der Datenschutzerklärung.' },
        ],
      },
      es: {
        title: 'Time Thief',
        subtitle: 'Abre la caja. Gana segundos.',
        tagline: 'Detén la aguja en verde, abre la caja fuerte y mantén tu reloj activo.',
        description: 'Toca cuando la aguja giratoria llegue al objetivo verde para romper una cerradura y ganar segundos. Si fallas el momento, pierdes tiempo. Supera los objetivos de nivel, crea rachas y abre otra caja antes de que el reloj llegue a cero.',
        mechanic: 'Toca cuando la aguja giratoria esté dentro del objetivo verde. Cinco cerraduras acertadas abren una caja; los aciertos añaden tiempo y los fallos lo restan.',
        modes: ['Modo Niveles: supera objetivos de cajas que aumentan con el progreso.', 'Modo Maestro: una partida avanzada sin límite fijo, disponible en el nivel 10.', 'Robo diario: desafío generado por fecha con recompensa semanal de caja.'],
        session: 'Partidas cortas de duración variable. Los aciertos, fallos y el reloj determinan cada partida; no hay una duración total fija.',
        offline: 'El juego y las partidas guardadas funcionan en el dispositivo. Los anuncios de Google requieren conexión y pueden no estar disponibles offline.',
        audience: 'Para quienes disfrutan los toques precisos, los reintentos rápidos y la dificultad creciente.',
        features: ['Ciclo de caja con cinco cerraduras, aciertos perfectos y una zona peligrosa en el juego avanzado.', 'Comodines Congelar, Escudo y multiplicador 2×; puede haber una segunda oportunidad mediante anuncio o monedas del juego.', 'Desafíos diarios, 12 logros, cajas legendarias y una tarjeta de puntuación para compartir.'],
        faqs: [
          { question: '¿Cómo abro una caja fuerte?', answer: 'Toca cuando la aguja giratoria esté dentro del objetivo verde. Cinco cerraduras acertadas abren la caja; un fallo resta tiempo.' },
          { question: '¿Qué modos de juego hay?', answer: 'Incluye Modo Niveles, Modo Maestro desde el nivel 10 y Robo diario basado en la fecha. Las partidas diarias también contribuyen a una recompensa semanal.' },
          { question: '¿Puedo jugar Time Thief sin conexión?', answer: 'El juego y las partidas guardadas funcionan sin conexión. Los anuncios de Google necesitan Internet y pueden no mostrarse offline.' },
          { question: '¿Para qué sirven los comodines?', answer: 'Congelar, Escudo y multiplicador 2× son ayudas opcionales para el reloj o los errores. Las monedas del juego no tienen valor en efectivo.' },
          { question: '¿Hay un desafío diario?', answer: 'Sí. Robo diario se genera según la fecha. Jugar cada día aporta sellos para una recompensa semanal de caja.' },
          { question: '¿Qué información usa la aplicación Android?', answer: 'El progreso y los ajustes se guardan localmente. Android también integra Google AdMob y UMP para anuncios y opciones de consentimiento cuando corresponda; consulta la política de privacidad.' },
        ],
      },
      pt: {
        title: 'Time Thief',
        subtitle: 'Abra o cofre. Ganhe segundos.',
        tagline: 'Pare o ponteiro no verde, abra o cofre e mantenha seu relógio funcionando.',
        description: 'Toque quando o ponteiro giratório chegar ao alvo verde para abrir uma fechadura e ganhar segundos. Se errar o momento, perde tempo. Complete objetivos de nível, mantenha sequências e abra o próximo cofre antes que o relógio zere.',
        mechanic: 'Toque quando o ponteiro giratório estiver dentro do alvo verde. Cinco fechaduras acertadas abrem um cofre; acertos adicionam tempo e erros o retiram.',
        modes: ['Modo Níveis: complete objetivos de cofres que crescem com o progresso.', 'Modo Mestre: uma partida avançada sem limite fixo, desbloqueada no nível 10.', 'Assalto Diário: desafio gerado pela data com recompensa semanal de cofre.'],
        session: 'Partidas curtas de duração variável. Acertos, erros e o relógio determinam cada partida; não há duração total fixa.',
        offline: 'O jogo e os dados salvos funcionam no dispositivo. Anúncios do Google precisam de conexão e podem não aparecer offline.',
        audience: 'Para quem gosta de toques precisos, novas tentativas rápidas e dificuldade crescente.',
        features: ['Ciclo de cofre com cinco fechaduras, acertos perfeitos e uma faixa de perigo no jogo avançado.', 'Curingas Congelar, Escudo e multiplicador 2×; uma segunda chance pode estar disponível por anúncio ou moedas do jogo.', 'Desafios diários, 12 conquistas, cofres lendários e cartão de pontuação compartilhável.'],
        faqs: [
          { question: 'Como abro um cofre?', answer: 'Toque quando o ponteiro giratório estiver dentro do alvo verde. Cinco fechaduras acertadas abrem o cofre; um erro reduz o tempo.' },
          { question: 'Quais modos de jogo estão disponíveis?', answer: 'Há Modo Níveis, Modo Mestre desbloqueado no nível 10 e Assalto Diário baseado na data. Jogar diariamente também contribui para uma recompensa semanal.' },
          { question: 'Posso jogar Time Thief offline?', answer: 'O jogo e os dados salvos funcionam sem conexão. Anúncios do Google precisam de Internet e podem não aparecer offline.' },
          { question: 'O que os curingas fazem?', answer: 'Congelar, Escudo e multiplicador 2× são ajudas opcionais para o relógio ou para erros. As moedas do jogo não têm valor em dinheiro.' },
          { question: 'Existe um desafio diário?', answer: 'Sim. Assalto Diário é gerado pela data. Jogar diariamente rende selos para uma recompensa semanal de cofre.' },
          { question: 'Quais informações o aplicativo Android usa?', answer: 'O progresso e as configurações são salvos localmente. O Android também integra Google AdMob e UMP para anúncios e opções de consentimento quando necessário; consulte a política de privacidade.' },
        ],
      },
    },
  },
  'slow-dodge': {
    id: 'slow-dodge',
    slug: 'slow-dodge',
    packageId: 'com.demrivo.slowdodge',
    genre: 'Arcade, action, reflexes',
    icon: '/images/games/slow-dodge/icon.webp',
    featureGraphic: '/images/games/slow-dodge/feature.webp',
    screenshots: {
      en: screenshotSet('slow-dodge', 'en', 4),
      tr: screenshotSet('slow-dodge', 'tr', 4),
      de: screenshotSet('slow-dodge', 'de', 4),
      es: screenshotSet('slow-dodge', 'es', 4),
      pt: screenshotSet('slow-dodge', 'pt', 4),
    },
    chest: '/images/games/slow-dodge/vault-chest.webp',
    ogImage: '/images/og/slow-dodge.png',
    translations: {
      en: {
        title: 'Slow Dodge',
        subtitle: 'Laser arcade',
        tagline: 'Drag through the corridor. Lift your finger for slow motion—but your life drains twice as fast.',
        description: 'Guide an energy core through a vertical hazard corridor. Move with your finger to dodge bullets, lasers, beams, barriers and security cameras. Releasing slows the world to 0.35× while the life timer drains at 2×.',
        mechanic: 'Drag the core to steer. Lift your finger to slow the world to 0.35×; your life timer then drains at twice the normal rate.',
        modes: ['Level Mode: clear floors with hazards that unlock as you progress.', 'Endless Mode: keep going through rising phases; unlocks after clearing Floor 3.'],
        session: 'Short, variable floor runs. Each floor starts with 18 seconds on the life timer; clearing it advances to the next floor.',
        offline: 'The game simulation and saves work on-device. Google ads need a connection and may be unavailable offline.',
        audience: 'Players who enjoy movement, laser-dodging, near misses and deliberate slow-motion decisions.',
        features: ['Bullets, lasers, beams, wall and center blocks, collectible time orbs and sweeping cameras.', 'A forward boost rewards moving into the upper corridor; optional Freeze, Shield, Multiplier and Magnet jokers.', 'Floor progression, endless survival, a first-run tutorial, achievements and a vault reward every fifth cleared floor.'],
        faqs: [
          { question: 'How do I control the energy core?', answer: 'Drag your finger to steer the core through the corridor and avoid hazards. The core follows your target while staying inside the play area.' },
          { question: 'How does slow motion work?', answer: 'Lift your finger and the world ramps down to 0.35× speed. Your life timer drains at 2× while your finger is lifted, so slow motion is a trade-off.' },
          { question: 'Which modes are available?', answer: 'Level Mode advances floor by floor. Endless Mode continues through rising phases and unlocks after Floor 3 is cleared.' },
          { question: 'Can I play Slow Dodge offline?', answer: 'The simulation and local progress work on-device without a network connection. Google ads may need internet and may not load offline.' },
          { question: 'What hazards and jokers are in the game?', answer: 'Hazards include bullets, lasers, beams, blocks and camera-triggered targeting. Freeze, Shield, Multiplier and Magnet are optional in-game jokers.' },
          { question: 'Does the Android game use advertising?', answer: 'Yes. The Android app integrates Google AdMob and UMP for ads and consent choices where required. Game progress and settings are stored locally; see the privacy policy for details.' },
        ],
      },
      tr: {
        title: 'Slow Dodge',
        subtitle: 'Lazerden kaç',
        tagline: 'Koridorda sürükle. Parmağını kaldırınca ağır çekim—ama ömrün iki kat hızlı erir.',
        description: 'Enerji çekirdeğini dikey bir tehlike koridorunda yönlendir. Mermi, lazer, ışın, siper ve güvenlik kameralarından kaçmak için parmağınla hareket et. Parmağını kaldırınca dünya 0,35× yavaşlar, ömür saati ise 2× hızla akar.',
        mechanic: 'Çekirdeği yönlendirmek için sürükle. Parmağını kaldırınca dünya 0,35× yavaşlar; ömür saatin normal hızın iki katı erir.',
        modes: ['Bölüm Modu: ilerledikçe açılan tehlikelerle katları tamamla.', 'Sonsuz Mod: giderek zorlaşan evrelerde dayan; 3. Katı geçince açılır.'],
        session: 'Süresi değişen kısa kat turları. Her kat 18 saniyelik ömür saatiyle başlar; katı geçince yenisine ilerlersin.',
        offline: 'Oyun simülasyonu ve kayıtlar cihazda çalışır. Google reklamları bağlantı gerektirir ve çevrimdışıyken gösterilemeyebilir.',
        audience: 'Hareket, lazerlerden kaçış, kıl payı geçişler ve kontrollü ağır çekim kararlarını sevenler.',
        features: ['Mermiler, lazerler, ışınlar, duvar ve orta blokları, toplanabilir zaman küreleri ve tarayan kameralar.', 'Koridorun üst kısmına ilerleyince hız bonusu; isteğe bağlı Dondur, Kalkan, Çarpan ve Mıknatıs jokerleri.', 'Kat ilerlemesi, sonsuz hayatta kalma, ilk oyun öğreticisi, başarımlar ve geçilen her beşinci katta kasa ödülü.'],
        faqs: [
          { question: 'Enerji çekirdeğini nasıl kontrol ederim?', answer: 'Tehlikelerden kaçmak için parmağını sürükleyerek çekirdeği koridorda yönlendir. Çekirdek oynanabilir alanın içinde hedefini takip eder.' },
          { question: 'Ağır çekim nasıl çalışır?', answer: 'Parmağını kaldırınca dünya kademeli olarak 0,35× hıza iner. Parmağın havadayken ömür saati 2× hızla erir; ağır çekim bir tercih ve bedeldir.' },
          { question: 'Hangi modlar var?', answer: 'Bölüm Modu kat kat ilerler. Sonsuz Mod giderek zorlaşan evrelerde sürer ve 3. Katı geçince açılır.' },
          { question: 'Slow Dodge çevrimdışı oynanır mı?', answer: 'Simülasyon ve yerel ilerleme ağ bağlantısı olmadan cihazda çalışır. Google reklamları internet gerektirebilir ve çevrimdışıyken yüklenmeyebilir.' },
          { question: 'Oyunda hangi tehlikeler ve jokerler var?', answer: 'Tehlikeler arasında mermi, lazer, ışın, blok ve hedef alan kameralar var. Dondur, Kalkan, Çarpan ve Mıknatıs isteğe bağlı oyun jokerleridir.' },
          { question: 'Android oyunu reklam kullanıyor mu?', answer: 'Evet. Android uygulamasında reklam ve gerektiğinde rıza seçenekleri için Google AdMob ve UMP bulunur. Oyun ilerlemesi ve ayarlar cihazda saklanır; ayrıntılar gizlilik politikasındadır.' },
        ],
      },
      de: {
        title: 'Slow Dodge',
        subtitle: 'Laser-Arcade',
        tagline: 'Bewege dich durch den Korridor. Loslassen verlangsamt die Welt – deine Lebenszeit läuft doppelt so schnell ab.',
        description: 'Steuere einen Energiekern durch einen vertikalen Gefahrenkorridor. Weiche Kugeln, Lasern, Strahlen, Barrieren und Sicherheitskameras aus. Beim Loslassen verlangsamt sich die Welt auf 0,35×, während die Lebensuhr doppelt so schnell abläuft.',
        mechanic: 'Ziehe den Kern zum Steuern. Beim Loslassen sinkt das Welt-Tempo auf 0,35×; deine Lebensuhr läuft dann doppelt so schnell.',
        modes: ['Levelmodus: Schaffe Etagen mit Gefahren, die nach und nach freigeschaltet werden.', 'Endlosmodus: Überstehe immer schwierigere Phasen; nach Etage 3 verfügbar.'],
        session: 'Kurze Etagenläufe mit variabler Dauer. Jede Etage beginnt mit 18 Sekunden Lebenszeit; nach dem Abschluss geht es weiter.',
        offline: 'Spielsimulation und Speicherstände funktionieren auf dem Gerät. Google-Werbung benötigt Internet und ist offline eventuell nicht verfügbar.',
        audience: 'Für Fans von Bewegung, Laser-Ausweichmanövern, knappen Begegnungen und Zeitlupenentscheidungen.',
        features: ['Kugeln, Laser, Strahlen, Wand- und Mittelblöcke, Zeitkugeln und schwenkende Kameras.', 'Ein Vorwärts-Boost belohnt den oberen Korridor; optionale Joker Freeze, Schild, Multiplikator und Magnet.', 'Etagenfortschritt, Endlosüberleben, Tutorial, Erfolge und Tresorbelohnung nach jeder fünften geschafften Etage.'],
        faqs: [
          { question: 'Wie steuere ich den Energiekern?', answer: 'Ziehe mit dem Finger, um den Kern durch den Korridor zu lenken und Gefahren auszuweichen. Er folgt deinem Ziel innerhalb des Spielfelds.' },
          { question: 'Wie funktioniert Zeitlupe?', answer: 'Beim Loslassen verlangsamt sich die Welt auf 0,35×. Gleichzeitig läuft deine Lebensuhr doppelt so schnell – Zeitlupe ist also ein bewusster Tausch.' },
          { question: 'Welche Modi gibt es?', answer: 'Der Levelmodus führt Etage für Etage weiter. Der Endlosmodus läuft über immer schwierigere Phasen und wird nach Etage 3 freigeschaltet.' },
          { question: 'Kann ich Slow Dodge offline spielen?', answer: 'Simulation und lokaler Fortschritt funktionieren ohne Netzwerk auf dem Gerät. Google-Werbung benötigt eventuell Internet.' },
          { question: 'Welche Gefahren und Joker gibt es?', answer: 'Zu den Gefahren gehören Kugeln, Laser, Strahlen, Blöcke und Kameras, die Ziele erfassen. Freeze, Schild, Multiplikator und Magnet sind optionale Joker.' },
          { question: 'Enthält die Android-Version Werbung?', answer: 'Ja. Die Android-App integriert Google AdMob und UMP für Werbung und erforderliche Einwilligungsoptionen. Fortschritt und Einstellungen werden lokal gespeichert; Details stehen in der Datenschutzerklärung.' },
        ],
      },
      es: {
        title: 'Slow Dodge',
        subtitle: 'Arcade de láseres',
        tagline: 'Deslízate por el corredor. Al soltar, el mundo va a cámara lenta, pero tu vida se consume el doble.',
        description: 'Guía un núcleo de energía por un corredor vertical lleno de peligros. Esquiva balas, láseres, rayos, barreras y cámaras de seguridad. Al soltar el dedo, el mundo baja a 0,35× mientras el reloj de vida se consume a 2×.',
        mechanic: 'Arrastra para dirigir el núcleo. Al levantar el dedo, el mundo baja a 0,35× y el reloj de vida se consume al doble.',
        modes: ['Modo Niveles: supera pisos con peligros que se desbloquean al avanzar.', 'Modo Infinito: resiste fases cada vez más difíciles; se desbloquea al superar el Piso 3.'],
        session: 'Partidas cortas por pisos y de duración variable. Cada piso comienza con 18 segundos de vida; al superarlo avanzas al siguiente.',
        offline: 'La simulación y las partidas guardadas funcionan en el dispositivo. Los anuncios de Google requieren conexión y pueden no estar disponibles offline.',
        audience: 'Para quienes disfrutan el movimiento, esquivar láseres, los casi fallos y decisiones de cámara lenta.',
        features: ['Balas, láseres, rayos, bloques laterales y centrales, orbes de tiempo y cámaras móviles.', 'Un impulso hacia delante premia la zona superior; comodines opcionales Congelar, Escudo, Multiplicador e Imán.', 'Progreso por pisos, supervivencia infinita, tutorial, logros y cofre cada cinco pisos superados.'],
        faqs: [
          { question: '¿Cómo controlo el núcleo de energía?', answer: 'Arrastra el dedo para dirigir el núcleo por el corredor y esquivar peligros. El núcleo sigue tu objetivo dentro del área de juego.' },
          { question: '¿Cómo funciona la cámara lenta?', answer: 'Al levantar el dedo, el mundo baja gradualmente a 0,35×. Tu reloj de vida se consume a 2×, así que la cámara lenta implica un coste.' },
          { question: '¿Qué modos incluye?', answer: 'El Modo Niveles avanza piso a piso. El Modo Infinito continúa con fases crecientes y se desbloquea al superar el Piso 3.' },
          { question: '¿Puedo jugar Slow Dodge sin conexión?', answer: 'La simulación y el progreso local funcionan en el dispositivo sin red. Los anuncios de Google pueden necesitar conexión.' },
          { question: '¿Qué peligros y comodines hay?', answer: 'Hay balas, láseres, rayos, bloques y cámaras que apuntan al jugador. Congelar, Escudo, Multiplicador e Imán son comodines opcionales.' },
          { question: '¿La versión Android muestra anuncios?', answer: 'Sí. La aplicación Android integra Google AdMob y UMP para anuncios y opciones de consentimiento cuando corresponda. El progreso y los ajustes se guardan localmente; consulta la política de privacidad.' },
        ],
      },
      pt: {
        title: 'Slow Dodge',
        subtitle: 'Arcade de lasers',
        tagline: 'Deslize pelo corredor. Soltar deixa o mundo lento, mas sua vida acaba duas vezes mais rápido.',
        description: 'Guie um núcleo de energia por um corredor vertical de perigos. Desvie de balas, lasers, feixes, barreiras e câmeras de segurança. Ao tirar o dedo, o mundo desacelera para 0,35× enquanto o relógio de vida consome a 2×.',
        mechanic: 'Arraste para guiar o núcleo. Ao tirar o dedo, o mundo fica a 0,35× e o relógio de vida consome duas vezes mais rápido.',
        modes: ['Modo Fases: conclua andares com perigos desbloqueados conforme avança.', 'Modo Infinito: sobreviva a fases cada vez mais difíceis; desbloqueado após vencer o Andar 3.'],
        session: 'Partidas curtas por andar, com duração variável. Cada andar começa com 18 segundos de vida; ao concluí-lo, você avança.',
        offline: 'A simulação e os dados salvos funcionam no dispositivo. Anúncios do Google precisam de conexão e podem não aparecer offline.',
        audience: 'Para quem gosta de movimento, desviar de lasers, quase colisões e decisões em câmera lenta.',
        features: ['Balas, lasers, feixes, blocos laterais e centrais, orbes de tempo e câmeras móveis.', 'Impulso para a frente recompensa a parte superior do corredor; curingas opcionais Congelar, Escudo, Multiplicador e Ímã.', 'Progresso por andares, sobrevivência infinita, tutorial, conquistas e baú a cada cinco andares concluídos.'],
        faqs: [
          { question: 'Como controlo o núcleo de energia?', answer: 'Arraste o dedo para guiar o núcleo pelo corredor e desviar dos perigos. Ele acompanha seu alvo dentro da área de jogo.' },
          { question: 'Como funciona a câmera lenta?', answer: 'Ao tirar o dedo, o mundo desacelera gradualmente para 0,35×. O relógio de vida consome a 2×, então a câmera lenta tem um custo.' },
          { question: 'Quais modos estão disponíveis?', answer: 'O Modo Fases avança andar por andar. O Modo Infinito continua em fases crescentes e desbloqueia após vencer o Andar 3.' },
          { question: 'Posso jogar Slow Dodge offline?', answer: 'A simulação e o progresso local funcionam no dispositivo sem rede. Anúncios do Google podem precisar de conexão.' },
          { question: 'Quais perigos e curingas existem?', answer: 'Há balas, lasers, feixes, blocos e câmeras que miram no jogador. Congelar, Escudo, Multiplicador e Ímã são curingas opcionais.' },
          { question: 'A versão Android exibe anúncios?', answer: 'Sim. O aplicativo Android integra Google AdMob e UMP para anúncios e opções de consentimento quando necessário. O progresso e as configurações são salvos localmente; consulte a política de privacidade.' },
        ],
      },
    },
  },
};

export const GAME_IDS = Object.keys(GAMES) as GameId[];

export function googlePlayUrl(game: GameDefinition): string {
  return `https://play.google.com/store/apps/details?id=${game.packageId}`;
}

export function gameText(game: GameId, lang: Lang): GameTranslation {
  return GAMES[game].translations[lang];
}
