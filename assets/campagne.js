/* Dalilphone — page Campagne (FR/AR).
   Lit window.DALILPHONE_CONFIG (../assets/config.js). Aucune dépendance externe.
   La source de la campagne (utm_source, utm_campaign, utm_content) est recopiée
   dans le message WhatsApp ou l'objet de l'e-mail : aucun cookie, aucune requête
   réseau, aucune mesure d'audience. */
(function () {
  "use strict";

  var C = window.DALILPHONE_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var PRICE_KEYS = ["priceSingle", "pricePack", "priceUpdates", "priceInstall"];

  var I18N = {
    fr: {
      "doc.title": "Commander Dalilphone Android {version} — Annuaire téléphonie et réparation en Algérie | NAMR-Tech",
      "seo.title": "Commander Dalilphone Android {version} — Annuaire téléphonie et réparation en Algérie",
      "seo.desc": "Annuaire téléphonie et réparation en Algérie : 99 fiches dans 12 wilayas, hors ligne FR/AR. Licence Dalilphone Android 4 900 DA, APK officiel NAMR-Tech.",
      "seo.ogDesc": "99 fiches de grossistes, boutiques et réparateurs téléphone dans 12 wilayas, en français et en arabe, sans Internet. Licence 1 appareil : 4 900 DA, pack 3 appareils : 12 900 DA.",
      "a11y.skip": "Aller au contenu",
      "a11y.nav": "Navigation principale",
      "brand.tag": "par NAMR-Tech",
      "nav.offers": "Offres",
      "nav.steps": "Installation",
      "nav.faq": "FAQ",
      "nav.site": "Site complet",
      "contact.missing": "Coordonnées de contact à compléter dans assets/config.js avant publication (WhatsApp et e-mail).",

      "hero.eyebrow": "Annuaire téléphonie et réparation · Algérie · hors ligne",
      "hero.title": "Grossistes, boutiques et réparateurs téléphone, dans votre poche.",
      "hero.lead": "Dalilphone réunit 99 fiches de grossistes, boutiques, réparateurs et centres de formation GSM dans 12 wilayas, issues de sources publiques. Consultez-les sans Internet, en français et en arabe, et créez vos devis depuis l’application.",
      "hero.cta": "Commander sur WhatsApp",
      "hero.secondary": "Voir l’offre et télécharger",
      "hero.price": "Licence 1 appareil : {priceSingle}",
      "hero.note": "Message WhatsApp prérempli, modifiable avant l’envoi. Réponse du dimanche au jeudi, de 9 h à 17 h (hors jours fériés).",
      "hero.disclaimer": "Fiches issues de sources publiques, non vérifiées par appel ou visite : vérifiez auprès du professionnel avant d’acheter ou de vous déplacer.",
      "stats.sheets": "fiches",
      "stats.wilayas": "wilayas",
      "stats.langs": "bilingue",
      "stats.offline": "de données mobiles pour consulter",
      "phone.search": "Produit, marque, grossiste, commune…",
      "phone.chip1": "Oran",
      "phone.chip2": "El Eulma",
      "phone.chip3": "Chargeurs",
      "phone.cta": "Créer un devis",

      "why.kicker": "Dans l’application",
      "why.title": "Tout l’annuaire, même sans réseau",
      "why.sub": "Dalilphone est pensé pour les professionnels de la téléphonie et de la réparation : retrouver un fournisseur, préparer un devis, organiser une livraison.",
      "why.f1t": "Trouver le bon professionnel",
      "why.f1p": "Recherche par produit, marque, grossiste ou commune, filtres, favoris et fiches détaillées sur 99 fiches dans 12 wilayas.",
      "why.f2t": "Appeler, écrire ou localiser",
      "why.f2p": "Depuis chaque fiche : appel, WhatsApp, site web et localisation. Les liens externes s’ouvrent quand Internet est disponible.",
      "why.f3t": "Créer devis et livraisons",
      "why.f3p": "Module de devis et module de livraison, export et partage de fichiers, import Excel : vos documents sont prêts depuis le téléphone.",
      "why.f4t": "Français et arabe, hors ligne",
      "why.f4p": "L’annuaire, les favoris, les devis et les préférences restent sur votre appareil. Pas de compte Dalilphone, pas de mesure d’audience.",
      "why.noteTitle": "À savoir :",
      "why.note": "les 99 fiches proviennent de sources publiques et n’ont pas toutes été confirmées. Vérifiez toujours auprès du professionnel avant un achat ou un déplacement.",

      "shots.kicker": "Aperçu réel de l’application",
      "shots.title": "Trois écrans réels de Dalilphone",
      "shots.lead": "Captures d’écran réelles de l’application Android : l’annuaire, une fiche fournisseur et le module de devis.",
      "shots.alt1": "Écran « Fournisseurs de téléphonie » de Dalilphone : filtres et fiche GR PHONE 31 à Oran.",
      "shots.cap1t": "L’annuaire",
      "shots.cap1p": "Recherchez par produit, marque, wilaya ou commune et filtrez les fournisseurs.",
      "shots.alt2": "Fiche fournisseur Accesso à Mila dans Dalilphone : activité, spécialités et coordonnées publiées.",
      "shots.cap2t": "La fiche fournisseur",
      "shots.cap2p": "Activité, spécialités, coordonnées publiées et liens utiles, consultables hors ligne.",
      "shots.alt3": "Écran « Créer un devis » de Dalilphone : formulaire de devis professionnel en PDF.",
      "shots.cap3t": "Le module de devis",
      "shots.cap3p": "Préparez un devis professionnel en PDF, enregistrez-le ou envoyez-le sur WhatsApp.",

      "steps.kicker": "Commande et activation",
      "steps.title": "Quatre étapes, sans compte",
      "steps.s1t": "Téléchargez et installez",
      "steps.s1p": "Ouvrez le fichier APK téléchargé, autorisez l’installation si Android le demande, puis lancez Dalilphone.",
      "steps.s2t": "Envoyez votre code appareil",
      "steps.s2p": "Au premier lancement, l’écran « Activer Dalilphone » affiche un code appareil (8 groupes de 4 caractères). Copiez-le et envoyez-le à NAMR-Tech par WhatsApp ou e-mail.",
      "steps.s3t": "Recevez votre colis et payez le livreur",
      "steps.s3p": "Le colis remis par {carrier} contient votre code de licence signé et votre reçu ; vous réglez en espèces au livreur (frais de livraison à votre charge).",
      "steps.s4t": "Activez hors ligne",
      "steps.s4p": "Collez le code de licence dans l’application et touchez « Activer ». C’est terminé : Dalilphone fonctionne sans Internet.",
      "steps.note": "L’activation se fait entièrement sur votre téléphone : le code de licence est vérifié cryptographiquement, sans compte et sans envoyer vos données.",

      "dl.kicker": "APK officiel",
      "dl.title": "L’APK Dalilphone pour Android",
      "dl.meta": "Version {version} · {size} · {minAndroid}",
      "dl.button": "Télécharger l’APK ({size})",
      "dl.verifyTitle": "Vérifier l’empreinte SHA-256 avant d’installer",
      "dl.verifyPc": "Sur Windows, ouvrez PowerShell dans le dossier du fichier téléchargé et exécutez :",
      "dl.verifyCompare": "Le résultat doit être identique au SHA-256 affiché ci-dessus. Sur Android, utilisez un gestionnaire de fichiers qui calcule le SHA-256, ou demandez-nous conseil.",

      "price.kicker": "Offres de lancement",
      "price.title": "Des tarifs simples, adaptés aux professionnels",
      "price.sub": "Chaque licence est liée à un appareil et fonctionne sans abonnement obligatoire. Tarifs et conditions : voir ci-dessous.",
      "price.recommended": "Recommandé",
      "price.order": "Commander",
      "price.p1t": "Licence 1 appareil",
      "price.p1s": "Licence à vie pour un téléphone Android. Support et mises à jour : {supportTerm}.",
      "price.p1a": "1 appareil, activation hors ligne",
      "price.p1b": "Annuaire 99 fiches, FR / AR, devis et livraison",
      "price.p1c": "Remplacement en cas de perte ou de changement de téléphone : {replacementPolicy}.",
      "price.p2t": "Pack 3 appareils",
      "price.p2s": "Pour une équipe ou une boutique avec plusieurs téléphones.",
      "price.p2a": "3 licences pour 3 appareils",
      "price.p2b": "Chaque licence est liée à son appareil",
      "price.p2c": "Activation hors ligne sur chaque téléphone",
      "price.p3t": "Mises à jour + support",
      "price.p3s": "Option pour recevoir les nouvelles versions et un support prioritaire : {updatesTerm}.",
      "price.p3a": "Nouvelles fiches et corrections",
      "price.p3b": "Assistance installation et activation",
      "price.p3c": "Accès aux nouvelles versions",
      "price.p4t": "Installation + prise en main",
      "price.p4s": "Prestation sur rendez-vous : {onSiteNote}.",
      "price.p4a": "Installation et activation sur votre téléphone",
      "price.p4b": "Prise en main : recherche, devis, livraison",
      "price.p4c": "Vérification du bon fonctionnement",

      "cfg.paymentLine": "Paiement et reçu : {paymentNote}.",
      "cfg.supportLine": "Support : {supportNote}.",
      "cfg.priceTbd": "[prix à compléter]",
      "cfg.tbd": "[à compléter]",
      "cfg.legalTbd": "NAMR-Tech — Alger — techr3625@gmail.com — +213 652 758 003",
      "cfg.shaTbd": "[SHA-256 à compléter]",

      "truth.kicker": "En toute transparence",
      "truth.title": "Ce que Dalilphone fait — et ce qu’il ne fait pas",
      "truth.g1": "Annuaire de 99 fiches dans 12 wilayas, consultable hors ligne, en français et en arabe.",
      "truth.g2": "Recherche, filtres, favoris, fiches détaillées, appel, WhatsApp, site et localisation.",
      "truth.g3": "Module de devis et module de livraison, export et partage de fichiers, import Excel.",
      "truth.g4": "Un spot publicitaire local pour Dalilphone et des cartes « Sponsorisé » (téléphones, pièces et réparation) sont intégrés à l’application : ils fonctionnent sans réseau et sans suivi.",
      "truth.g5": "Aucun compte Dalilphone, aucune donnée envoyée automatiquement à NAMR-Tech.",
      "truth.limitsTitle": "Les limites à connaître",
      "truth.l1": "Les coordonnées proviennent de sources publiques et n’ont pas toutes été confirmées : vérifiez auprès du professionnel avant d’acheter ou de vous déplacer.",
      "truth.l2": "L’application ne vend rien, ne réserve rien et ne garantit pas la disponibilité des produits.",
      "truth.l3": "La licence est liée à l’appareil. Un code ne fonctionne pas sur un autre téléphone et ne peut pas être révoqué à distance une fois activé.",
      "truth.l4": "Dalilphone n’est pas publié sur Google Play : l’APK officiel est distribué directement par NAMR-Tech.",

      "faq.kicker": "Questions fréquentes",
      "faq.title": "Ce qu’on nous demande avant d’acheter",
      "faq.q1": "L’application a-t-elle besoin d’Internet ?",
      "faq.a1": "Non pour consulter l’annuaire, créer des devis ou utiliser le module de livraison : tout est dans l’application. Internet n’est utile que pour ouvrir un lien externe (WhatsApp, site web, carte) ou partager un fichier.",
      "faq.q2": "Comment se passe l’achat et l’activation ?",
      "faq.a2": "Vous installez l’APK, l’application affiche un code appareil que vous nous envoyez avec votre commande. Nous préparons votre colis avec le code de licence signé et le reçu. À la livraison par {carrier}, vous payez le livreur en espèces, puis vous collez le code dans l’application. L’activation est immédiate et se fait hors ligne, sans compte.",
      "faq.q3": "Je change de téléphone ou je désinstalle l’application : que se passe-t-il ?",
      "faq.a3": "Le code de licence est lié à l’installation. Après un changement de téléphone ou une désinstallation, un nouveau code appareil apparaît : envoyez-le nous pour obtenir un nouveau code. Conditions de remplacement : {replacementPolicy}.",
      "faq.q4": "Comment payer et obtenir un reçu ?",
      "faq.a4": "{paymentNote}. Le code est valable pour cet appareil uniquement.",
      "faq.q5": "Pourquoi l’application n’est-elle pas sur Google Play ?",
      "faq.a5": "La publication sur Google Play ajoute des frais et des contraintes techniques. Pour ce lancement, l’APK officiel est distribué directement, avec son empreinte SHA-256 publiée. Une version Play Store pourra être proposée plus tard.",
      "faq.q6": "Les coordonnées des fournisseurs sont-elles garanties ?",
      "faq.a6": "Non. Les 99 fiches proviennent de sources publiques et certaines informations peuvent avoir changé. Vérifiez toujours auprès du professionnel avant un déplacement ou un achat. Chaque fiche indique sa source et permet de préparer un signalement.",
      "faq.q7": "Mes données sont-elles envoyées à NAMR-Tech ou à Google ?",
      "faq.a7": "Non. L’application n’a pas de compte Dalilphone, pas de publicité en ligne et pas de mesure d’audience : le spot vidéo local et les cartes « Sponsorisé » fonctionnent sans réseau. Vos favoris, devis et préférences restent sur votre téléphone. Seules les informations que vous nous envoyez volontairement (code appareil, coordonnées de commande) servent à la licence, au paiement et au support.",
      "faq.a7link": "Lire la politique de confidentialité",

      "cta.kicker": "Commander",
      "cta.title": "Prêt à commander Dalilphone ?",
      "cta.lead": "Écrivez-nous sur WhatsApp : nous vous guidons pour le téléchargement, le code appareil et la licence. Paiement à la livraison par HHD Express, en espèces au livreur.",
      "cta.wa": "Commander sur WhatsApp",
      "cta.apk": "Télécharger l’APK",
      "cta.site": "Voir le site complet",

      "sticky.note": "Licence 1 appareil",
      "sticky.cta": "Commander sur WhatsApp",

      "footer.about": "Annuaire professionnel de la téléphonie et de la réparation en Algérie, édité par NAMR-Tech. 99 fiches issues de sources publiques dans 12 wilayas.",
      "footer.links": "Liens utiles",
      "footer.site": "Site complet",
      "footer.privacy": "Politique de confidentialité",
      "footer.remove": "Corriger ou retirer une fiche",
      "footer.contact": "Contact",
      "footer.whatsapp": "WhatsApp NAMR-Tech",
      "footer.email": "E-mail NAMR-Tech",
      "footer.rights": "© {year} NAMR-Tech — Tous droits réservés",

      "wa.default": "Bonjour NAMR-Tech, je souhaite acheter Dalilphone pour Android (licence 1 appareil).",
      "wa.single": "Bonjour NAMR-Tech, je veux la licence Dalilphone 1 appareil (version 1.8.3).",
      "wa.pack": "Bonjour NAMR-Tech, je veux le pack Dalilphone 3 appareils (version 1.8.3).",
      "wa.updates": "Bonjour NAMR-Tech, je veux l’option mises à jour + support pour Dalilphone.",
      "wa.install": "Bonjour NAMR-Tech, je souhaite une installation + prise en main de Dalilphone.",
      "wa.source": "Source : {source}.",
      "source.campaign": "page campagne",
      "source.campaignPart": "campagne : {campaign}",
      "source.contentPart": "contenu : {content}",
      "mail.default": "Dalilphone — commande (campagne)"
    },

    ar: {
      "doc.title": "اطلب Dalilphone أندرويد {version} — دليل الهاتف والإصلاح في الجزائر | NAMR-Tech",
      "seo.title": "اطلب Dalilphone أندرويد {version} — دليل الهاتف والإصلاح في الجزائر",
      "seo.desc": "دليل الهاتف والإصلاح في الجزائر: 99 بطاقة في 12 ولاية، دون إنترنت وبالفرنسية والعربية. Dalilphone أندرويد، رخصة 4 900 دج، APK رسمي من NAMR-Tech.",
      "seo.ogDesc": "99 بطاقة لتجار الجملة والمحلات ومصلحي الهاتف في 12 ولاية، بالفرنسية والعربية ودون إنترنت. رخصة جهاز واحد: 4 900 دج، حزمة 3 أجهزة: 12 900 دج.",
      "a11y.skip": "الانتقال إلى المحتوى",
      "a11y.nav": "التنقل الرئيسي",
      "brand.tag": "من NAMR-Tech",
      "nav.offers": "العروض",
      "nav.steps": "التثبيت",
      "nav.faq": "أسئلة شائعة",
      "nav.site": "الموقع الكامل",
      "contact.missing": "بيانات الاتصال تُستكمل في assets/config.js قبل النشر (واتساب والبريد الإلكتروني).",

      "hero.eyebrow": "دليل الهاتف والإصلاح · الجزائر · دون إنترنت",
      "hero.title": "تجار الجملة والمحلات ومصلحو الهاتف، في جيبك.",
      "hero.lead": "يجمع Dalilphone 99 بطاقة لتجار الجملة والمحلات والمصلحين ومراكز تكوين GSM في 12 ولاية، من مصادر عمومية. تصفّحها دون إنترنت، بالفرنسية والعربية، وأنشئ عروض أسعارك من التطبيق.",
      "hero.cta": "اطلب عبر واتساب",
      "hero.secondary": "شاهد العرض وحمّل التطبيق",
      "hero.price": "رخصة جهاز واحد: {priceSingle}",
      "hero.note": "رسالة واتساب مُعدّة مسبقاً، يمكن تعديلها قبل الإرسال. نجيب من الأحد إلى الخميس، من 9:00 إلى 17:00 (باستثناء العطل الرسمية).",
      "hero.disclaimer": "البطاقات مأخوذة من مصادر عمومية ولم تُتحقق كلها بالاتصال أو الزيارة: تحقق من المهني قبل الشراء أو التنقل.",
      "stats.sheets": "بطاقة",
      "stats.wilayas": "ولاية",
      "stats.langs": "بلغتين",
      "stats.offline": "من بيانات الهاتف للتصفح",
      "phone.search": "منتوج، ماركة، موزّع، بلدية…",
      "phone.chip1": "وهران",
      "phone.chip2": "العلمة",
      "phone.chip3": "شواحن",
      "phone.cta": "إنشاء عرض سعر",

      "why.kicker": "داخل التطبيق",
      "why.title": "كل الدليل، حتى بدون شبكة",
      "why.sub": "Dalilphone مصمم لمهنيي الهاتف والإصلاح: إيجاد مورّد، إعداد عرض سعر، وتنظيم التوصيل.",
      "why.f1t": "اعثر على المهني المناسب",
      "why.f1p": "بحث بالمنتوج أو الماركة أو الموزّع أو البلدية، فلاتر، مفضلة وبطاقات مفصلة: 99 بطاقة في 12 ولاية.",
      "why.f2t": "اتصل، راسل أو حدّد الموقع",
      "why.f2p": "من كل بطاقة: اتصال، واتساب، موقع إلكتروني وخريطة. تُفتح الروابط الخارجية عند توفر الإنترنت.",
      "why.f3t": "أنشئ عروض أسعارك ونظّم التوصيل",
      "why.f3p": "وحدة عروض الأسعار ووحدة التوصيل، تصدير ومشاركة الملفات، واستيراد Excel: مستنداتك جاهزة من الهاتف.",
      "why.f4t": "بالفرنسية والعربية، دون إنترنت",
      "why.f4p": "الدليل والمفضلة وعروض الأسعار والتفضيلات تبقى على جهازك. لا حساب Dalilphone ولا قياس جمهور.",
      "why.noteTitle": "تنبيه:",
      "why.note": "البطاقات الـ99 مأخوذة من مصادر عمومية ولم تُؤكَّد كلها. تحقق دائماً من المهني قبل الشراء أو التنقل.",

      "shots.kicker": "نظرة حقيقية على التطبيق",
      "shots.title": "ثلاث شاشات حقيقية من Dalilphone",
      "shots.lead": "لقطات شاشة حقيقية لتطبيق أندرويد: الدليل، بطاقة مورّد، ووحدة عروض الأسعار.",
      "shots.alt1": "شاشة «مورّدو الهواتف» في Dalilphone: عوامل التصفية وبطاقة GR PHONE 31 في وهران.",
      "shots.cap1t": "الدليل",
      "shots.cap1p": "ابحث حسب المنتوج أو الماركة أو الولاية أو البلدية، ثم صفِّ المورّدين.",
      "shots.alt2": "بطاقة المورّد Accesso في ميلة داخل Dalilphone: النشاط والتخصصات وبيانات الاتصال المنشورة.",
      "shots.cap2t": "بطاقة المورّد",
      "shots.cap2p": "النشاط، التخصصات، بيانات الاتصال المنشورة والروابط المفيدة، متاحة دون إنترنت.",
      "shots.alt3": "شاشة «إنشاء عرض سعر» في Dalilphone: نموذج عرض سعر مهني بصيغة PDF.",
      "shots.cap3t": "وحدة عروض الأسعار",
      "shots.cap3p": "أنشئ عرض سعر مهنياً بصيغة PDF، واحفظه أو أرسله عبر واتساب.",

      "steps.kicker": "الطلب والتفعيل",
      "steps.title": "أربع خطوات، بدون حساب",
      "steps.s1t": "حمّل وثبّت",
      "steps.s1p": "افتح ملف APK المحمَّل، واسمح بالتثبيت إذا طلب أندرويد ذلك، ثم شغّل Dalilphone.",
      "steps.s2t": "أرسل رمز الجهاز",
      "steps.s2p": "عند أول تشغيل، تعرض شاشة «تفعيل Dalilphone» رمز الجهاز (8 مجموعات من 4 أحرف). انسخه وأرسله إلى NAMR-Tech عبر واتساب أو البريد الإلكتروني.",
      "steps.s3t": "استلم طردك وادفع لعامل التوصيل",
      "steps.s3p": "يحتوي الطرد الذي يسلّمه {carrier} على رمز رخصة موقّع وإيصال؛ تدفع المبلغ نقداً لعامل التوصيل (تكاليف التوصيل على عاتقك).",
      "steps.s4t": "فعّل دون إنترنت",
      "steps.s4p": "الصق رمز الرخصة في التطبيق واضغط «تفعيل». انتهى الأمر: يعمل Dalilphone دون إنترنت.",
      "steps.note": "يتم التفعيل بالكامل على هاتفك: يُتحقق من رمز الرخصة تشفيرياً، بدون حساب وبدون إرسال بياناتك.",

      "dl.kicker": "APK رسمي",
      "dl.title": "تطبيق Dalilphone لأندرويد",
      "dl.meta": "الإصدار {version} · {size} · {minAndroid}",
      "dl.button": "تحميل التطبيق ({size})",
      "dl.verifyTitle": "التحقق من بصمة SHA-256 قبل التثبيت",
      "dl.verifyPc": "على Windows، افتح PowerShell في مجلد الملف المحمَّل ونفّذ:",
      "dl.verifyCompare": "يجب أن تكون النتيجة مطابقة لبصمة SHA-256 المعروضة أعلاه. على أندرويد، استعمل مدير ملفات يحسب SHA-256 أو اتصل بنا.",

      "price.kicker": "عروض الإطلاق",
      "price.title": "أسعار بسيطة تناسب المهنيين",
      "price.sub": "كل رخصة مرتبطة بجهاز وتعمل دون اشتراك إلزامي. الأسعار والشروط: انظر أدناه.",
      "price.recommended": "موصى به",
      "price.order": "اطلب الآن",
      "price.p1t": "رخصة جهاز واحد",
      "price.p1s": "رخصة مدى الحياة لهاتف أندرويد واحد. الدعم والتحديثات: {supportTerm}.",
      "price.p1a": "جهاز واحد، تفعيل دون إنترنت",
      "price.p1b": "دليل 99 بطاقة، فرنسية / عربية، عروض أسعار وتوصيل",
      "price.p1c": "الاستبدال في حال الفقدان أو تغيير الهاتف: {replacementPolicy}.",
      "price.p2t": "حزمة 3 أجهزة",
      "price.p2s": "لفريق أو محل بعدة هواتف.",
      "price.p2a": "3 رخص لـ3 أجهزة",
      "price.p2b": "كل رخصة مرتبطة بجهازها",
      "price.p2c": "تفعيل دون إنترنت لكل جهاز",
      "price.p3t": "تحديثات + دعم",
      "price.p3s": "خيار لتلقي الإصدارات الجديدة ودعم ذي أولوية: {updatesTerm}.",
      "price.p3a": "بطاقات وتصحيحات جديدة",
      "price.p3b": "مساعدة في التثبيت والتفعيل",
      "price.p3c": "الوصول إلى الإصدارات الجديدة",
      "price.p4t": "تركيب + تدريب على الاستعمال",
      "price.p4s": "خدمة بموعد مسبق: {onSiteNote}.",
      "price.p4a": "تركيب وتفعيل على هاتفك",
      "price.p4b": "تدريب: البحث، عروض الأسعار، التوصيل",
      "price.p4c": "التحقق من حسن سير التطبيق",

      "cfg.paymentLine": "الدفع والإيصال: {paymentNote}.",
      "cfg.supportLine": "الدعم: {supportNote}.",
      "cfg.priceTbd": "[السعر يُستكمل]",
      "cfg.tbd": "[يُستكمل]",
      "cfg.legalTbd": "NAMR-Tech — الجزائر — techr3625@gmail.com — +213 652 758 003",
      "cfg.shaTbd": "[بصمة SHA-256 تُستكمل]",

      "truth.kicker": "بكل شفافية",
      "truth.title": "ما يفعله Dalilphone — وما لا يفعله",
      "truth.g1": "دليل 99 بطاقة في 12 ولاية، يُتصفَّح دون إنترنت، بالفرنسية والعربية.",
      "truth.g2": "بحث، فلاتر، مفضلة، بطاقات مفصلة، اتصال، واتساب، موقع وخريطة.",
      "truth.g3": "وحدة عروض الأسعار ووحدة التوصيل، تصدير ومشاركة الملفات، استيراد Excel.",
      "truth.g4": "إعلان محلي ذاتي الترويج لـ Dalilphone وبطاقات «برعاية» (هواتف، قطع غيار وإصلاح) مدمجة في التطبيق: تعمل دون إنترنت وبدون تتبع.",
      "truth.g5": "لا حساب Dalilphone ولا إرسال تلقائي لأي بيانات إلى NAMR-Tech.",
      "truth.limitsTitle": "حدود يجب معرفتها",
      "truth.l1": "بيانات الاتصال مأخوذة من مصادر عمومية ولم تُؤكَّد كلها: تحقق من المهني قبل الشراء أو التنقل.",
      "truth.l2": "التطبيق لا يبيع ولا يحجز ولا يضمن توفر المنتجات.",
      "truth.l3": "الرخصة مرتبطة بالجهاز. الرمز لا يعمل على هاتف آخر ولا يمكن سحبه عن بُعد بعد التفعيل.",
      "truth.l4": "Dalilphone غير منشور على Google Play: يوزّع NAMR-Tech ملف APK الرسمي مباشرة.",

      "faq.kicker": "أسئلة شائعة",
      "faq.title": "كل ما يُسأل عنه قبل الشراء",
      "faq.q1": "هل يحتاج التطبيق إلى إنترنت؟",
      "faq.a1": "لا لتصفح الدليل أو إنشاء عروض الأسعار أو استعمال وحدة التوصيل: كل شيء داخل التطبيق. الإنترنت مفيد فقط لفتح رابط خارجي (واتساب، موقع، خريطة) أو لمشاركة ملف.",
      "faq.q2": "كيف يتم الشراء والتفعيل؟",
      "faq.a2": "تثبّت ملف APK، يعرض التطبيق رمز الجهاز وترسله لنا مع طلبك. نُعِدّ طردك برمز الرخصة الموقّع والإيصال. عند الاستلام عبر {carrier}، تدفع نقداً لعامل التوصيل ثم تلصق الرمز في التطبيق. التفعيل فوري ويتم دون إنترنت وبدون حساب.",
      "faq.q3": "أغيّر الهاتف أو أحذف التطبيق: ماذا يحدث؟",
      "faq.a3": "رمز الرخصة مرتبط بالتثبيت. بعد تغيير الهاتف أو الحذف يظهر رمز جهاز جديد: أرسله لنا للحصول على رمز جديد. شروط الاستبدال: {replacementPolicy}.",
      "faq.q4": "كيف أدفع وكيف أحصل على إيصال؟",
      "faq.a4": "{paymentNote}. الرمز صالح لهذا الجهاز فقط.",
      "faq.q5": "لماذا التطبيق غير موجود على Google Play؟",
      "faq.a5": "النشر على Google Play يضيف رسوماً ومتطلبات تقنية. في هذا الإطلاق، يوزّع ملف APK الرسمي مباشرة مع نشر بصمة SHA-256. يمكن اقتراح نسخة Play Store لاحقاً.",
      "faq.q6": "هل بيانات اتصال المورّدين مضمونة؟",
      "faq.a6": "لا. البطاقات الـ99 مأخوذة من مصادر عمومية وقد تتغير بعض المعلومات. تحقق دائماً من المهني قبل التنقل أو الشراء. كل بطاقة تذكر مصدرها وتتيح إعداد إبلاغ.",
      "faq.q7": "هل تُرسل بياناتي إلى NAMR-Tech أو Google؟",
      "faq.a7": "لا. التطبيق بلا حساب Dalilphone، بلا إعلانات عبر الإنترنت وبلا قياس جمهور: الإعلان المحلي وبطاقات «برعاية» تعمل دون إنترنت. مفضلتك وعروض أسعارك وتفضيلاتك تبقى على هاتفك. فقط ما ترسله لنا طوعاً (رمز الجهاز، بيانات الطلب) يُستعمل للرخصة والدفع والدعم.",
      "faq.a7link": "اقرأ سياسة الخصوصية",

      "cta.kicker": "اطلب الآن",
      "cta.title": "جاهز لطلب Dalilphone؟",
      "cta.lead": "راسلنا عبر واتساب: نرشدك في التحميل ورمز الجهاز والرخصة. الدفع عند الاستلام عبر HHD Express، نقداً لعامل التوصيل.",
      "cta.wa": "اطلب عبر واتساب",
      "cta.apk": "تحميل التطبيق",
      "cta.site": "زيارة الموقع الكامل",

      "sticky.note": "رخصة جهاز واحد",
      "sticky.cta": "اطلب عبر واتساب",

      "footer.about": "دليل مهني للهاتف والإصلاح في الجزائر، تصدره NAMR-Tech. 99 بطاقة من مصادر عمومية في 12 ولاية.",
      "footer.links": "روابط مفيدة",
      "footer.site": "الموقع الكامل",
      "footer.privacy": "سياسة الخصوصية",
      "footer.remove": "تصحيح أو سحب بطاقة",
      "footer.contact": "الاتصال",
      "footer.whatsapp": "واتساب NAMR-Tech",
      "footer.email": "بريد NAMR-Tech الإلكتروني",
      "footer.rights": "© {year} NAMR-Tech — جميع الحقوق محفوظة",

      "wa.default": "مرحباً NAMR-Tech، أريد شراء Dalilphone لأندرويد (رخصة جهاز واحد).",
      "wa.single": "مرحباً NAMR-Tech، أريد رخصة Dalilphone لجهاز واحد (الإصدار 1.8.3).",
      "wa.pack": "مرحباً NAMR-Tech، أريد حزمة Dalilphone لـ3 أجهزة (الإصدار 1.8.3).",
      "wa.updates": "مرحباً NAMR-Tech، أريد خيار التحديثات + الدعم لتطبيق Dalilphone.",
      "wa.install": "مرحباً NAMR-Tech، أريد خدمة التركيب والتدريب على استعمال Dalilphone.",
      "wa.source": "المصدر: {source}.",
      "source.campaign": "صفحة الحملة",
      "source.campaignPart": "الحملة: {campaign}",
      "source.contentPart": "المحتوى: {content}",
      "mail.default": "Dalilphone — طلب (حملة)"
    }
  };

  var lang = (function () {
    try {
      var query = new URLSearchParams(window.location.search).get("lang");
      if (query === "ar" || query === "fr") return query;
      return localStorage.getItem("dalilphone-site-lang") === "ar" ? "ar" : "fr";
    } catch (error) { return "fr"; }
  })();

  function readUtm() {
    var out = {};
    try {
      var params = new URLSearchParams(window.location.search);
      ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (key) {
        var value = params.get(key);
        if (value) out[key] = value;
      });
    } catch (error) { /* URL illisible : pas de source */ }
    return out;
  }
  var utm = readUtm();

  function clean(value, max) {
    return String(value || "")
      .replace(/[\u0000-\u001f\u007f]/g, "")
      .replace(/[^A-Za-z0-9 _.-]/g, "")
      .replace(/\.{2,}/g, ".")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^[.-]+|[.-]+$/g, "")
      .slice(0, max || 24);
  }

  var CHANNELS = {
    facebook: "Facebook", fb: "Facebook", meta: "Meta (Facebook/Instagram)",
    instagram: "Instagram", ig: "Instagram", messenger: "Messenger",
    tiktok: "TikTok", ouedkniss: "Ouedkniss", youtube: "YouTube",
    whatsapp: "WhatsApp", wa: "WhatsApp", qr: "QR code", google: "Google",
    site: "Site Dalilphone", web: "Site Dalilphone"
  };

  function cfgRaw(base) {
    var localized = base + (lang === "ar" ? "Ar" : "Fr");
    var value = C[localized];
    if (value === undefined || value === null || String(value).trim() === "") value = C[base];
    return value === undefined || value === null ? "" : String(value).trim();
  }

  function globalVars() {
    var min = cfgRaw("minAndroid");
    return {
      version: String(C.version || "1.8.3"),
      size: String(C.apkSize || "").trim(),
      minAndroid: min || (lang === "ar" ? "أندرويد 6.0 (API 23) أو أحدث" : "Android 6.0 (API 23) ou plus récent"),
      year: String(new Date().getFullYear())
    };
  }

  function t(key, vars) {
    var pack = I18N[lang] || I18N.fr;
    var value = pack[key] !== undefined ? pack[key] : (I18N.fr[key] !== undefined ? I18N.fr[key] : key);
    if (vars) {
      value = value.replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
      });
    }
    return value;
  }

  function carrierName() {
    var value = cfgRaw("carrier");
    if (value) return value;
    return lang === "ar" ? "[اسم شركة التوصيل يُستكمل]" : "[nom du transporteur à compléter]";
  }

  function cfgText(key) {
    var value = cfgRaw(key);
    if (value) return value.replace(/\{carrier\}/g, carrierName());
    if (PRICE_KEYS.indexOf(key) >= 0) return t("cfg.priceTbd");
    if (key === "legalLine") return t("cfg.legalTbd");
    return t("cfg.tbd");
  }

  function varsFor(el, base) {
    var vars = {};
    Object.keys(base).forEach(function (k) { vars[k] = base[k]; });
    var list = el.getAttribute("data-i18n-vars");
    if (list) {
      list.split(",").forEach(function (name) {
        name = name.trim();
        if (name) vars[name] = cfgText(name);
      });
    }
    return vars;
  }

  function waNumber() {
    return String(C.whatsapp || "").replace(/\D/g, "");
  }

  function emailAddress() {
    var value = String(C.email || "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : "";
  }

  function sourceLabel() {
    var source = clean(utm.utm_source, 24);
    if (!source) return t("source.campaign");
    var channel = CHANNELS[source.toLowerCase()] || source;
    var parts = [channel];
    var campaign = clean(utm.utm_campaign, 32);
    var content = clean(utm.utm_content, 24);
    if (campaign) parts.push(t("source.campaignPart", { campaign: campaign }));
    if (content) parts.push(t("source.contentPart", { content: content }));
    return parts.join(" — ");
  }

  function waMessage(type) {
    var key = "wa." + (type || "default");
    var base;
    if (key === "wa.default") {
      var custom = cfgRaw("whatsappMessage");
      base = custom || t(key);
    } else {
      base = t(key);
    }
    var source = sourceLabel();
    return base + (base ? " " : "") + t("wa.source", { source: source });
  }

  function mailSubject(type) {
    return t("mail." + (type || "default")) + " — " + sourceLabel();
  }

  function applySeo(base) {
    var path = window.location.pathname.replace(/index\.html$/, "");
    var url = window.location.origin + path + (lang === "ar" ? "?lang=ar" : "");
    var setAttr = function (selector, attr, value) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    setAttr('link[rel="canonical"]', "href", url);
    setAttr('meta[property="og:url"]', "content", url);
    setAttr('meta[property="og:locale"]', "content", lang === "ar" ? "ar_DZ" : "fr_FR");
    setAttr('meta[property="og:locale:alternate"]', "content", lang === "ar" ? "fr_FR" : "ar_DZ");
    setAttr('meta[property="og:title"]', "content", t("seo.title", base));
    setAttr('meta[property="og:description"]', "content", t("seo.ogDesc", base));
    setAttr('meta[name="twitter:title"]', "content", t("seo.title", base));
    setAttr('meta[name="twitter:description"]', "content", t("seo.ogDesc", base));
    setAttr('meta[name="description"]', "content", t("seo.desc", base));
  }

  function applyI18n() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    var base = globalVars();
    document.title = t("doc.title", base);
    applySeo(base);

    $$("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"), varsFor(el, base));
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"), base));
    });
    $$("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"), base));
    });
    $$("[data-cfg-text]").forEach(function (el) {
      el.textContent = cfgText(el.getAttribute("data-cfg-text"));
    });

    var langBtn = $("#lang-btn");
    if (langBtn) {
      langBtn.textContent = lang === "ar" ? "FR" : "العربية";
      langBtn.setAttribute("aria-label", lang === "ar" ? "Passer en français" : "التبديل إلى العربية");
    }
  }

  function applyConfig() {
    var version = String(C.version || "1.8.3");
    var apkFile = String(C.apkFile || ("Dalilphone-v" + version + "-release.apk"));
    var sha = String(C.apkSha256 || "").trim().toUpperCase();

    $$(".js-apk").forEach(function (link) {
      link.setAttribute("href", "../" + apkFile);
      link.setAttribute("download", apkFile);
    });
    var shaEl = $("#apk-sha");
    if (shaEl) shaEl.textContent = sha || t("cfg.shaTbd");

    var number = waNumber();
    var hasWa = number.length >= 10 && number.length <= 15;
    var email = emailAddress();
    var hasMail = Boolean(email);

    $$(".js-wa-only").forEach(function (el) { el.hidden = !hasWa; });
    $$(".js-wa").forEach(function (link) {
      if (!hasWa) {
        link.hidden = true;
        link.removeAttribute("href");
        return;
      }
      link.hidden = false;
      link.setAttribute("href", "https://wa.me/" + number + "?text=" + encodeURIComponent(waMessage(link.getAttribute("data-wa-msg") || "default")));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
    $$(".js-mail").forEach(function (link) {
      if (!hasMail) {
        link.hidden = true;
        link.removeAttribute("href");
        return;
      }
      link.hidden = false;
      var type = link.getAttribute("data-mail-subject") || "default";
      link.setAttribute("href", "mailto:" + email + "?subject=" + encodeURIComponent(mailSubject(type)));
    });
    $$(".js-contact-missing").forEach(function (el) { el.hidden = hasWa || hasMail; });
  }

  function apply() {
    applyI18n();
    applyConfig();
    document.documentElement.setAttribute("data-site-ready", "1");
  }

  var langBtn = $("#lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      lang = lang === "ar" ? "fr" : "ar";
      try { localStorage.setItem("dalilphone-site-lang", lang); } catch (error) { /* stockage indisponible */ }
      apply();
    });
  }

  apply();
})();
