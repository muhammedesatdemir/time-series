export const LANGS = ['en', 'tr', 'de', 'es', 'pt'] as const;
export type Lang = (typeof LANGS)[number];

export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: 'English',
  tr: 'Türkçe',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
};

export interface SiteCopy {
  navHome: string;
  navGames: string;
  navPrivacy: string;
  languageLabel: string;
  skipLink: string;
  studioEyebrow: string;
  hubTitle: string;
  hubIntro: string;
  hubOfflineNote: string;
  comparisonTitle: string;
  comparisonDescription: string;
  comparisonGame: string;
  comparisonMechanic: string;
  comparisonModes: string;
  comparisonSession: string;
  comparisonOffline: string;
  comparisonAudience: string;
  compareOfflineYes: string;
  compareOfflineWithCaveat: string;
  detailsLink: string;
  playStore: string;
  playStoreFor: string;
  modesLabel: string;
  featuresLabel: string;
  howItPlays: string;
  screenshotLabel: string;
  screenshotFallback: string;
  faqHeading: string;
  breadcrumbHome: string;
  privacyLink: string;
  privacyHeading: string;
  privacyIntro: string;
  privacyDataHeading: string;
  privacyLocalHeading: string;
  privacyLocalBody: string;
  privacyAdsHeading: string;
  privacyAdsBody: string;
  privacySharingHeading: string;
  privacySharingBody: string;
  privacyRetentionHeading: string;
  privacyRetentionBody: string;
  privacyChildrenHeading: string;
  privacyChildrenBody: string;
  privacyRightsHeading: string;
  privacyRightsBody: string;
  privacySecurityHeading: string;
  privacySecurityBody: string;
  privacyExternalHeading: string;
  privacyExternalBody: string;
  privacyContactHeading: string;
  privacyContactBody: string;
  privacyAgeHeading: string;
  privacyAgeBody: string;
  privacyDate: string;
  privacyGoogleLink: string;
  privacyNoAccount: string;
  footerRights: string;
  offlineDisclaimer: string;
}

export const SITE_COPY = {
  en: {
    navHome: 'Home',
    navGames: 'Games',
    navPrivacy: 'Privacy',
    languageLabel: 'Language',
    skipLink: 'Skip to content',
    studioEyebrow: 'Demrivo Time Series',
    hubTitle: 'Small games. Every second counts.',
    hubIntro: 'Three original Android arcade games built around time, quick decisions and short, replayable runs. Pick the rhythm that fits you.',
    hubOfflineNote: 'Core gameplay and saves work on-device. Internet is needed for Google Play downloads and may be needed for Android ads.',
    comparisonTitle: 'Find your kind of time game',
    comparisonDescription: 'Compare the core mechanic, modes, run length, offline play and who each game is for.',
    comparisonGame: 'Game',
    comparisonMechanic: 'Core mechanic',
    comparisonModes: 'Modes',
    comparisonSession: 'A run',
    comparisonOffline: 'Offline play',
    comparisonAudience: 'Best for',
    compareOfflineYes: 'Core game works offline; ads need a connection',
    compareOfflineWithCaveat: 'Playable offline; online ads may be unavailable',
    detailsLink: 'Explore game',
    playStore: 'Get it on Google Play',
    playStoreFor: 'Get {game} on Google Play',
    modesLabel: 'Game modes',
    featuresLabel: 'What makes it different',
    howItPlays: 'How it plays',
    screenshotLabel: 'Gameplay',
    screenshotFallback: 'Gameplay screenshots will appear here when available.',
    faqHeading: 'Frequently asked questions',
    breadcrumbHome: 'Home',
    privacyLink: 'Privacy policy',
    privacyHeading: 'Privacy policy',
    privacyIntro: 'This notice describes how Demrivo handles information in {game}. The game is published for Android by Demrivo Time Series.',
    privacyDataHeading: 'Information and on-device saves',
    privacyLocalHeading: 'Information stored on your device',
    privacyLocalBody: 'Game progress, settings, scores and game statistics are stored locally in the app on your device. The publisher does not operate a game account, game server, analytics service or crash-reporting service for this game. Local data can be removed by clearing app data or uninstalling; Android backup and restore, if enabled on your device, are controlled by Android and your Google account settings.',
    privacyAdsHeading: 'Google Mobile Ads and consent',
    privacyAdsBody: 'The Android app integrates Google AdMob for rewarded and/or interstitial advertising and Google User Messaging Platform (UMP) for consent choices where required. When ads are requested or shown, Google may process information such as IP address, device or advertising identifiers, app activity and ad interactions, diagnostics, and information needed to deliver, measure, secure or limit ads. What is processed can depend on your region, consent choices, device settings and Google services. The game publisher does not receive or control all information processed by Google.',
    privacySharingHeading: 'Sharing and service providers',
    privacySharingBody: 'The publisher does not sell personal information or run its own service that sends game-save data to a publisher server. Google processes information through AdMob and UMP under Google’s own terms and privacy disclosures. Review Google’s privacy policy and the consent choices shown in the app.',
    privacyRetentionHeading: 'Retention and deletion',
    privacyRetentionBody: 'Local game data remains on your device until you clear app storage or uninstall the app. Google determines retention for information it processes through its services under its own policies. The publisher cannot delete data held by Google on your behalf; use Google’s privacy controls or contact Google for those requests.',
    privacyChildrenHeading: 'Children and age',
    privacyChildrenBody: 'The games are intended for people aged 13 and older and are not designed for children under 13. The games do not ask for a name, email address or date of birth and do not implement age verification. Parents or guardians who believe a child has provided information to Google through an ad should contact Google and may contact the publisher.',
    privacyRightsHeading: 'Your choices',
    privacyRightsBody: 'You can clear locally stored game data through Android app settings. Where Google UMP requires a privacy-options entry for your region, the app provides it in Settings. You can also manage advertising ID and privacy choices using Android and Google controls. Available rights and procedures depend on your location.',
    privacySecurityHeading: 'Security',
    privacySecurityBody: 'The publisher does not maintain a central database of game progress. Device security, app-storage protections and backups are provided by Android and the device manufacturer. No method of storage or transmission is completely secure.',
    privacyExternalHeading: 'Third-party links',
    privacyExternalBody: 'Google services are governed by Google’s own terms and privacy notices. This policy does not cover websites or services operated by others.',
    privacyContactHeading: 'Contact',
    privacyContactBody: 'For questions about this policy or the publisher’s handling of information, email support.demrivo@gmail.com.',
    privacyAgeHeading: 'Intended age group',
    privacyAgeBody: 'These games are intended for ages 13+. They are not directed to children under 13, and no age gate is built into the games.',
    privacyDate: 'Last updated: 30 November 2026',
    privacyGoogleLink: 'Google Privacy Policy',
    privacyNoAccount: 'No account is required.',
    footerRights: 'Independent mobile games about time, reflexes and decisions.',
    offlineDisclaimer: 'Offline play refers to the game simulation and local saves. Store downloads and Google ads require an internet connection.',
  },
  tr: {
    navHome: 'Ana sayfa',
    navGames: 'Oyunlar',
    navPrivacy: 'Gizlilik',
    languageLabel: 'Dil',
    skipLink: 'İçeriğe geç',
    studioEyebrow: 'Demrivo Time Series',
    hubTitle: 'Kısa oyunlar. Her saniye önemli.',
    hubIntro: 'Zaman, hızlı kararlar ve tekrar oynanabilir kısa turlar üzerine kurulu üç özgün Android arcade oyunu. Sana uyan ritmi seç.',
    hubOfflineNote: 'Temel oynanış ve kayıtlar cihazda çalışır. Google Play indirmeleri ve Android reklamları için internet gerekebilir.',
    comparisonTitle: 'Sana uygun zaman oyununu bul',
    comparisonDescription: 'Temel mekaniği, modları, tur süresini, çevrimdışı oynanışı ve hedef oyuncuyu karşılaştır.',
    comparisonGame: 'Oyun',
    comparisonMechanic: 'Temel mekanik',
    comparisonModes: 'Modlar',
    comparisonSession: 'Bir tur',
    comparisonOffline: 'Çevrimdışı',
    comparisonAudience: 'Kimlere uygun',
    compareOfflineYes: 'Temel oyun çevrimdışı; reklamlar için bağlantı gerekir',
    compareOfflineWithCaveat: 'Çevrimdışı oynanır; çevrimiçi reklamlar kullanılamayabilir',
    detailsLink: 'Oyunu keşfet',
    playStore: 'Google Play’den indir',
    playStoreFor: '{game} oyununu Google Play’den indir',
    modesLabel: 'Oyun modları',
    featuresLabel: 'Öne çıkanlar',
    howItPlays: 'Oynanış',
    screenshotLabel: 'Oyun görüntüleri',
    screenshotFallback: 'Oyun ekran görüntüleri eklendiğinde burada gösterilecek.',
    faqHeading: 'Sık sorulan sorular',
    breadcrumbHome: 'Ana sayfa',
    privacyLink: 'Gizlilik politikası',
    privacyHeading: 'Gizlilik politikası',
    privacyIntro: 'Bu bildirim, Demrivo’nun {game} oyununda bilgileri nasıl işlediğini açıklar. Oyun Android için Demrivo Time Series tarafından yayımlanır.',
    privacyDataHeading: 'Bilgiler ve cihazdaki kayıtlar',
    privacyLocalHeading: 'Cihazınızda saklanan bilgiler',
    privacyLocalBody: 'Oyun ilerlemesi, ayarlar, skorlar ve oyun istatistikleri cihazınızdaki uygulamada yerel olarak saklanır. Yayımcı bu oyun için kullanıcı hesabı, oyun sunucusu, analiz veya çökme raporlama hizmeti işletmez. Uygulama verisini temizlemek veya uygulamayı kaldırmak yerel verileri silebilir; cihaz yedekleme ve geri yükleme açıksa bunlar Android ve Google hesabı ayarlarınızca yönetilir.',
    privacyAdsHeading: 'Google Mobile Ads ve rıza',
    privacyAdsBody: 'Android uygulaması, ödüllü ve/veya geçiş reklamları için Google AdMob’u; gerektiği yerlerde rıza tercihleri için Google User Messaging Platform’u (UMP) kullanır. Reklam istendiğinde veya gösterildiğinde Google; IP adresi, cihaz/reklam kimlikleri, uygulama etkinliği ve reklam etkileşimleri, tanılama bilgileri ile reklam sunma, ölçme, güvenlik veya sıklık sınırı için gereken bilgileri işleyebilir. İşlenen bilgiler bölgenize, rıza tercihlerinize, cihaz ayarlarınıza ve Google hizmetlerine göre değişebilir. Yayımcı, Google’ın işlediği tüm bilgiler üzerinde kontrol sahibi değildir.',
    privacySharingHeading: 'Paylaşım ve hizmet sağlayıcılar',
    privacySharingBody: 'Yayımcı kişisel bilgileri satmaz ve oyun kayıtlarını kendi sunucusuna gönderen bir hizmet işletmez. Google, AdMob ve UMP aracılığıyla bilgileri kendi şartları ve gizlilik açıklamalarına göre işler. Google gizlilik politikasını ve uygulamada gösterilen rıza seçeneklerini inceleyin.',
    privacyRetentionHeading: 'Saklama ve silme',
    privacyRetentionBody: 'Yerel oyun verileri uygulama depolamasını temizleyene veya uygulamayı kaldırana kadar cihazda kalır. Google hizmetleri aracılığıyla işlenen bilgilerin saklama süresini Google kendi politikalarına göre belirler. Yayımcı, Google’da tutulan verileri sizin adınıza silemez; bu talepler için Google’ın gizlilik kontrollerini kullanın veya Google ile iletişime geçin.',
    privacyChildrenHeading: 'Çocuklar ve yaş',
    privacyChildrenBody: 'Oyunlar 13 yaş ve üzerindekiler için tasarlanmıştır; 13 yaşından küçük çocuklara yönelik değildir. Oyunlar ad, e-posta veya doğum tarihi istemez ve yaş doğrulaması yapmaz. Bir çocuğun reklam aracılığıyla Google’a bilgi verdiğini düşünen ebeveyn veya vasiler Google ile iletişime geçebilir; yayımcıya da yazabilir.',
    privacyRightsHeading: 'Tercihleriniz',
    privacyRightsBody: 'Cihazda saklanan oyun verilerini Android uygulama ayarlarından silebilirsiniz. Bölgenizde Google UMP gizlilik seçenekleri girişi gerekiyorsa uygulama bunu Ayarlar’da sunar. Reklam kimliğini ve gizlilik tercihlerini Android ve Google kontrollerinden de yönetebilirsiniz. Hak ve başvuru yolları konumunuza göre değişebilir.',
    privacySecurityHeading: 'Güvenlik',
    privacySecurityBody: 'Yayımcı oyun ilerlemesini tutan merkezi bir veritabanı işletmez. Cihaz güvenliği, uygulama depolama korumaları ve yedeklemeler Android ile cihaz üreticisi tarafından sağlanır. Hiçbir saklama veya aktarım yöntemi tamamen güvenli değildir.',
    privacyExternalHeading: 'Üçüncü taraf bağlantıları',
    privacyExternalBody: 'Google hizmetleri Google’ın kendi şartlarına ve gizlilik bildirimlerine tabidir. Bu politika başkalarının işlettiği site ve hizmetleri kapsamaz.',
    privacyContactHeading: 'İletişim',
    privacyContactBody: 'Bu politika veya yayımcının bilgi işleme uygulamaları hakkındaki sorularınız için support.demrivo@gmail.com adresine yazın.',
    privacyAgeHeading: 'Hedef yaş grubu',
    privacyAgeBody: 'Bu oyunlar 13 yaş ve üzeri için tasarlanmıştır. 13 yaşından küçük çocuklara yönelik değildir ve oyunlarda yaş doğrulama adımı bulunmaz.',
    privacyDate: 'Son güncelleme: 30 Kasım 2026',
    privacyGoogleLink: 'Google Gizlilik Politikası',
    privacyNoAccount: 'Hesap gerekmez.',
    footerRights: 'Zaman, refleks ve kararlar üzerine bağımsız mobil oyunlar.',
    offlineDisclaimer: 'Çevrimdışı oynanabilirlik oyun simülasyonu ve yerel kayıtlar içindir. Mağaza indirmeleri ve Google reklamları internet bağlantısı gerektirir.',
  },
  de: {
    navHome: 'Startseite',
    navGames: 'Spiele',
    navPrivacy: 'Datenschutz',
    languageLabel: 'Sprache',
    skipLink: 'Zum Inhalt springen',
    studioEyebrow: 'Demrivo Time Series',
    hubTitle: 'Kurze Spiele. Jede Sekunde zählt.',
    hubIntro: 'Drei originelle Android-Arcade-Spiele rund um Zeit, schnelle Entscheidungen und kurze, wiederholbare Läufe. Finde deinen Rhythmus.',
    hubOfflineNote: 'Spielkern und Speicherstände funktionieren auf dem Gerät. Für Google-Play-Downloads und Android-Werbung kann Internet nötig sein.',
    comparisonTitle: 'Finde dein Zeitspiel',
    comparisonDescription: 'Vergleiche Kernmechanik, Modi, Spieldauer, Offline-Spiel und Zielgruppe.',
    comparisonGame: 'Spiel',
    comparisonMechanic: 'Kernmechanik',
    comparisonModes: 'Modi',
    comparisonSession: 'Ein Lauf',
    comparisonOffline: 'Offline-Spiel',
    comparisonAudience: 'Geeignet für',
    compareOfflineYes: 'Spielkern offline; Werbung benötigt Verbindung',
    compareOfflineWithCaveat: 'Offline spielbar; Online-Werbung eventuell nicht verfügbar',
    detailsLink: 'Spiel entdecken',
    playStore: 'Bei Google Play laden',
    playStoreFor: '{game} bei Google Play laden',
    modesLabel: 'Spielmodi',
    featuresLabel: 'Das Besondere',
    howItPlays: 'Spielprinzip',
    screenshotLabel: 'Gameplay',
    screenshotFallback: 'Gameplay-Screenshots erscheinen hier, sobald sie verfügbar sind.',
    faqHeading: 'Häufige Fragen',
    breadcrumbHome: 'Startseite',
    privacyLink: 'Datenschutzerklärung',
    privacyHeading: 'Datenschutzerklärung',
    privacyIntro: 'Diese Erklärung beschreibt, wie Demrivo Informationen in {game} verarbeitet. Das Spiel wird für Android von Demrivo Time Series veröffentlicht.',
    privacyDataHeading: 'Informationen und lokale Spielstände',
    privacyLocalHeading: 'Auf deinem Gerät gespeicherte Informationen',
    privacyLocalBody: 'Spielfortschritt, Einstellungen, Punktzahlen und Spielstatistiken werden lokal in der App auf deinem Gerät gespeichert. Der Herausgeber betreibt für dieses Spiel kein Spielkonto, keinen Spielserver, keinen Analysedienst und keinen Absturzmeldedienst. Durch das Löschen der App-Daten oder die Deinstallation können lokale Daten entfernt werden. Android-Sicherung und -Wiederherstellung werden, sofern aktiviert, durch Android und deine Google-Kontoeinstellungen gesteuert.',
    privacyAdsHeading: 'Google Mobile Ads und Einwilligung',
    privacyAdsBody: 'Die Android-App verwendet Google AdMob für Belohnungs- und/oder Interstitial-Anzeigen sowie die Google User Messaging Platform (UMP) für Einwilligungsoptionen, sofern erforderlich. Bei einer Werbeanfrage oder -anzeige kann Google beispielsweise IP-Adresse, Geräte- oder Werbe-IDs, App-Aktivität und Anzeigeninteraktionen, Diagnosedaten sowie Informationen zur Auslieferung, Messung, Sicherheit oder Begrenzung von Werbung verarbeiten. Die Verarbeitung hängt möglicherweise von Region, Einwilligung, Geräteeinstellungen und Google-Diensten ab. Der Herausgeber kontrolliert nicht alle von Google verarbeiteten Informationen.',
    privacySharingHeading: 'Weitergabe und Dienstleister',
    privacySharingBody: 'Der Herausgeber verkauft keine personenbezogenen Informationen und betreibt keinen eigenen Dienst, der Spielstände an einen Herausgeber-Server sendet. Google verarbeitet Informationen über AdMob und UMP nach den eigenen Bedingungen und Datenschutzhinweisen von Google. Lies Googles Datenschutzerklärung und die in der App angezeigten Einwilligungsoptionen.',
    privacyRetentionHeading: 'Speicherung und Löschung',
    privacyRetentionBody: 'Lokale Spieldaten bleiben auf deinem Gerät, bis du den App-Speicher löschst oder die App deinstallierst. Google bestimmt die Speicherung der über seine Dienste verarbeiteten Informationen nach eigenen Richtlinien. Der Herausgeber kann bei Google gespeicherte Daten nicht für dich löschen; nutze dafür Googles Datenschutzeinstellungen oder wende dich an Google.',
    privacyChildrenHeading: 'Kinder und Alter',
    privacyChildrenBody: 'Die Spiele sind für Personen ab 13 Jahren bestimmt und nicht für Kinder unter 13 konzipiert. Sie fragen weder nach Name, E-Mail-Adresse noch Geburtsdatum und prüfen das Alter nicht. Eltern oder Erziehungsberechtigte, die vermuten, dass ein Kind Google über eine Anzeige Informationen übermittelt hat, können Google und den Herausgeber kontaktieren.',
    privacyRightsHeading: 'Deine Wahlmöglichkeiten',
    privacyRightsBody: 'Du kannst lokal gespeicherte Spieldaten in den Android-App-Einstellungen löschen. Wenn in deiner Region ein UMP-Eintrag für Datenschutzeinstellungen erforderlich ist, stellt die App ihn in den Einstellungen bereit. Werbe-ID und Datenschutzoptionen lassen sich auch über Android- und Google-Einstellungen verwalten. Rechte und Verfahren hängen von deinem Standort ab.',
    privacySecurityHeading: 'Sicherheit',
    privacySecurityBody: 'Der Herausgeber betreibt keine zentrale Datenbank mit Spielfortschritt. Gerätesicherheit, App-Speicherschutz und Sicherungen werden von Android und dem Gerätehersteller bereitgestellt. Keine Speicher- oder Übertragungsmethode ist vollkommen sicher.',
    privacyExternalHeading: 'Links zu Drittanbietern',
    privacyExternalBody: 'Für Google-Dienste gelten Googles eigene Bedingungen und Datenschutzhinweise. Diese Erklärung umfasst keine Websites oder Dienste Dritter.',
    privacyContactHeading: 'Kontakt',
    privacyContactBody: 'Fragen zu dieser Erklärung oder zum Umgang des Herausgebers mit Informationen: support.demrivo@gmail.com.',
    privacyAgeHeading: 'Vorgesehene Altersgruppe',
    privacyAgeBody: 'Diese Spiele sind für Personen ab 13 Jahren bestimmt und nicht an Kinder unter 13 gerichtet. Eine Altersprüfung ist nicht eingebaut.',
    privacyDate: 'Zuletzt aktualisiert: 30. November 2026',
    privacyGoogleLink: 'Google Datenschutzerklärung',
    privacyNoAccount: 'Kein Konto erforderlich.',
    footerRights: 'Unabhängige Mobile Games über Zeit, Reflexe und Entscheidungen.',
    offlineDisclaimer: 'Offline-Spiel bezieht sich auf Simulation und lokale Speicherstände. Store-Downloads und Google-Werbung benötigen eine Internetverbindung.',
  },
  es: {
    navHome: 'Inicio',
    navGames: 'Juegos',
    navPrivacy: 'Privacidad',
    languageLabel: 'Idioma',
    skipLink: 'Saltar al contenido',
    studioEyebrow: 'Demrivo Time Series',
    hubTitle: 'Juegos cortos. Cada segundo cuenta.',
    hubIntro: 'Tres juegos arcade originales para Android sobre el tiempo, las decisiones rápidas y partidas breves para repetir. Elige tu ritmo.',
    hubOfflineNote: 'La jugabilidad principal y las partidas guardadas funcionan en el dispositivo. Google Play y los anuncios de Android pueden requerir Internet.',
    comparisonTitle: 'Encuentra tu juego de tiempo',
    comparisonDescription: 'Compara la mecánica principal, los modos, la duración, el juego sin conexión y para quién es cada juego.',
    comparisonGame: 'Juego',
    comparisonMechanic: 'Mecánica principal',
    comparisonModes: 'Modos',
    comparisonSession: 'Una partida',
    comparisonOffline: 'Sin conexión',
    comparisonAudience: 'Ideal para',
    compareOfflineYes: 'El juego funciona sin conexión; los anuncios necesitan Internet',
    compareOfflineWithCaveat: 'Jugable sin conexión; los anuncios online pueden no estar disponibles',
    detailsLink: 'Descubrir juego',
    playStore: 'Descargar en Google Play',
    playStoreFor: 'Descargar {game} en Google Play',
    modesLabel: 'Modos de juego',
    featuresLabel: 'Qué lo hace diferente',
    howItPlays: 'Cómo se juega',
    screenshotLabel: 'Juego en acción',
    screenshotFallback: 'Las capturas del juego aparecerán aquí cuando estén disponibles.',
    faqHeading: 'Preguntas frecuentes',
    breadcrumbHome: 'Inicio',
    privacyLink: 'Política de privacidad',
    privacyHeading: 'Política de privacidad',
    privacyIntro: 'Este aviso explica cómo Demrivo gestiona la información en {game}. Demrivo Time Series publica el juego para Android.',
    privacyDataHeading: 'Información y partidas guardadas en el dispositivo',
    privacyLocalHeading: 'Información almacenada en tu dispositivo',
    privacyLocalBody: 'El progreso, los ajustes, las puntuaciones y las estadísticas se guardan localmente en la aplicación de tu dispositivo. El editor no opera una cuenta de juego, servidor, servicio de analítica ni servicio de informes de fallos para este juego. Borrar los datos de la aplicación o desinstalarla puede eliminar los datos locales. Las copias de seguridad y restauraciones de Android, si están activadas, dependen de Android y de los ajustes de tu cuenta de Google.',
    privacyAdsHeading: 'Google Mobile Ads y consentimiento',
    privacyAdsBody: 'La aplicación Android integra Google AdMob para anuncios recompensados y/o intersticiales, y Google User Messaging Platform (UMP) para las opciones de consentimiento cuando corresponda. Al solicitar o mostrar anuncios, Google puede procesar datos como la dirección IP, identificadores del dispositivo o publicitarios, actividad en la aplicación e interacciones con anuncios, diagnósticos e información necesaria para servir, medir, proteger o limitar anuncios. El tratamiento puede variar según la región, el consentimiento, los ajustes del dispositivo y los servicios de Google. El editor no controla toda la información que procesa Google.',
    privacySharingHeading: 'Compartición y proveedores',
    privacySharingBody: 'El editor no vende información personal ni opera un servicio propio que envíe partidas guardadas a sus servidores. Google procesa información mediante AdMob y UMP conforme a sus propias condiciones y avisos de privacidad. Consulta la política de Google y las opciones de consentimiento de la aplicación.',
    privacyRetentionHeading: 'Conservación y eliminación',
    privacyRetentionBody: 'Los datos locales permanecen en el dispositivo hasta que borres el almacenamiento de la aplicación o la desinstales. Google determina la conservación de los datos procesados por sus servicios según sus propias políticas. El editor no puede borrar por ti los datos que Google conserve; utiliza los controles de privacidad de Google o contacta con Google.',
    privacyChildrenHeading: 'Menores y edad',
    privacyChildrenBody: 'Los juegos están destinados a personas de 13 años o más y no están diseñados para menores de 13. No solicitan nombre, correo electrónico ni fecha de nacimiento, y no verifican la edad. Los padres o tutores que crean que un menor proporcionó información a Google mediante un anuncio pueden contactar con Google y con el editor.',
    privacyRightsHeading: 'Tus opciones',
    privacyRightsBody: 'Puedes borrar los datos locales desde los ajustes de aplicaciones de Android. Cuando la normativa de tu región requiera una opción de privacidad de UMP, la aplicación la ofrece en Ajustes. También puedes gestionar el identificador publicitario y tus opciones de privacidad mediante Android y Google. Los derechos y procedimientos dependen de tu ubicación.',
    privacySecurityHeading: 'Seguridad',
    privacySecurityBody: 'El editor no mantiene una base de datos central del progreso del juego. Android y el fabricante del dispositivo proporcionan la seguridad del dispositivo, la protección del almacenamiento y las copias de seguridad. Ningún método de almacenamiento o transmisión es completamente seguro.',
    privacyExternalHeading: 'Enlaces de terceros',
    privacyExternalBody: 'Los servicios de Google se rigen por sus propias condiciones y avisos de privacidad. Esta política no cubre sitios web ni servicios de terceros.',
    privacyContactHeading: 'Contacto',
    privacyContactBody: 'Para preguntas sobre esta política o el tratamiento de información por el editor, escribe a support.demrivo@gmail.com.',
    privacyAgeHeading: 'Edad prevista',
    privacyAgeBody: 'Estos juegos están pensados para mayores de 13 años y no se dirigen a menores de 13. No incluyen verificación de edad.',
    privacyDate: 'Última actualización: 30 de noviembre de 2026',
    privacyGoogleLink: 'Política de privacidad de Google',
    privacyNoAccount: 'No se necesita una cuenta.',
    footerRights: 'Juegos móviles independientes sobre tiempo, reflejos y decisiones.',
    offlineDisclaimer: 'El juego sin conexión incluye la simulación y las partidas locales. Las descargas de la tienda y los anuncios de Google requieren Internet.',
  },
  pt: {
    navHome: 'Início',
    navGames: 'Jogos',
    navPrivacy: 'Privacidade',
    languageLabel: 'Idioma',
    skipLink: 'Ir para o conteúdo',
    studioEyebrow: 'Demrivo Time Series',
    hubTitle: 'Jogos curtos. Cada segundo conta.',
    hubIntro: 'Três jogos arcade originais para Android sobre tempo, decisões rápidas e partidas curtas para repetir. Escolha o seu ritmo.',
    hubOfflineNote: 'A jogabilidade principal e os dados salvos funcionam no dispositivo. O Google Play e anúncios no Android podem exigir Internet.',
    comparisonTitle: 'Encontre seu jogo de tempo',
    comparisonDescription: 'Compare a mecânica principal, os modos, a duração, o jogo offline e para quem cada jogo é indicado.',
    comparisonGame: 'Jogo',
    comparisonMechanic: 'Mecânica principal',
    comparisonModes: 'Modos',
    comparisonSession: 'Uma partida',
    comparisonOffline: 'Offline',
    comparisonAudience: 'Ideal para',
    compareOfflineYes: 'O jogo funciona offline; anúncios precisam de conexão',
    compareOfflineWithCaveat: 'Jogável offline; anúncios online podem não estar disponíveis',
    detailsLink: 'Conhecer o jogo',
    playStore: 'Baixar no Google Play',
    playStoreFor: 'Baixar {game} no Google Play',
    modesLabel: 'Modos de jogo',
    featuresLabel: 'O que o diferencia',
    howItPlays: 'Como funciona',
    screenshotLabel: 'Gameplay',
    screenshotFallback: 'As capturas de tela aparecerão aqui quando estiverem disponíveis.',
    faqHeading: 'Perguntas frequentes',
    breadcrumbHome: 'Início',
    privacyLink: 'Política de privacidade',
    privacyHeading: 'Política de privacidade',
    privacyIntro: 'Este aviso explica como a Demrivo trata informações no {game}. O jogo é publicado para Android pela Demrivo Time Series.',
    privacyDataHeading: 'Informações e dados salvos no dispositivo',
    privacyLocalHeading: 'Informações armazenadas no seu dispositivo',
    privacyLocalBody: 'O progresso, as configurações, as pontuações e as estatísticas do jogo são armazenados localmente no aplicativo no seu dispositivo. A publicadora não opera conta de jogo, servidor, serviço de análise nem serviço de relatório de falhas para este jogo. Limpar os dados do aplicativo ou desinstalá-lo pode remover os dados locais. O backup e a restauração do Android, quando ativados, são controlados pelo Android e pelas configurações da sua Conta do Google.',
    privacyAdsHeading: 'Google Mobile Ads e consentimento',
    privacyAdsBody: 'O aplicativo Android integra o Google AdMob para anúncios premiados e/ou intersticiais e a Google User Messaging Platform (UMP) para opções de consentimento quando necessário. Ao solicitar ou exibir anúncios, o Google pode tratar informações como endereço IP, identificadores do dispositivo ou de publicidade, atividade no aplicativo e interações com anúncios, diagnósticos e dados necessários para veicular, medir, proteger ou limitar anúncios. O tratamento pode depender da região, das escolhas de consentimento, das configurações do dispositivo e dos serviços do Google. A publicadora não controla todas as informações tratadas pelo Google.',
    privacySharingHeading: 'Compartilhamento e prestadores',
    privacySharingBody: 'A publicadora não vende informações pessoais nem opera serviço próprio que envie dados salvos do jogo para um servidor da publicadora. O Google trata informações por meio do AdMob e da UMP conforme seus próprios termos e avisos de privacidade. Consulte a política do Google e as opções de consentimento exibidas no aplicativo.',
    privacyRetentionHeading: 'Armazenamento e exclusão',
    privacyRetentionBody: 'Os dados locais permanecem no dispositivo até que você limpe o armazenamento do aplicativo ou o desinstale. O Google define a retenção de informações tratadas por seus serviços conforme suas próprias políticas. A publicadora não pode excluir em seu nome os dados mantidos pelo Google; use os controles de privacidade do Google ou entre em contato com o Google.',
    privacyChildrenHeading: 'Crianças e idade',
    privacyChildrenBody: 'Os jogos são destinados a pessoas com 13 anos ou mais e não foram desenvolvidos para crianças menores de 13 anos. Eles não solicitam nome, e-mail ou data de nascimento e não verificam a idade. Pais ou responsáveis que acreditam que uma criança forneceu informações ao Google por meio de um anúncio podem entrar em contato com o Google e com a publicadora.',
    privacyRightsHeading: 'Suas escolhas',
    privacyRightsBody: 'Você pode limpar os dados locais nas configurações de aplicativos do Android. Quando a região exigir uma opção de privacidade da UMP, o aplicativo a disponibiliza em Configurações. Também é possível gerenciar o identificador de publicidade e as opções de privacidade pelos controles do Android e do Google. Direitos e procedimentos dependem da sua localização.',
    privacySecurityHeading: 'Segurança',
    privacySecurityBody: 'A publicadora não mantém um banco de dados central do progresso do jogo. A segurança do dispositivo, a proteção do armazenamento do aplicativo e os backups são fornecidos pelo Android e pelo fabricante do dispositivo. Nenhum método de armazenamento ou transmissão é totalmente seguro.',
    privacyExternalHeading: 'Links de terceiros',
    privacyExternalBody: 'Os serviços do Google são regidos pelos próprios termos e avisos de privacidade. Esta política não cobre sites ou serviços de terceiros.',
    privacyContactHeading: 'Contato',
    privacyContactBody: 'Para dúvidas sobre esta política ou sobre o tratamento de informações pela publicadora, escreva para support.demrivo@gmail.com.',
    privacyAgeHeading: 'Faixa etária pretendida',
    privacyAgeBody: 'Estes jogos são destinados a pessoas com 13 anos ou mais e não são direcionados a menores de 13. Os jogos não têm verificação de idade.',
    privacyDate: 'Última atualização: 30 de novembro de 2026',
    privacyGoogleLink: 'Política de Privacidade do Google',
    privacyNoAccount: 'Não é necessário criar uma conta.',
    footerRights: 'Jogos móveis independentes sobre tempo, reflexos e decisões.',
    offlineDisclaimer: 'O jogo offline inclui a simulação e os dados salvos localmente. Downloads da loja e anúncios do Google precisam de Internet.',
  },
} satisfies Record<Lang, SiteCopy>;
