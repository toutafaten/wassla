// Titres (≈60 car.) et descriptions (≈155 car.) par page et par langue : [titre, description]
module.exports = {
  langs: {
    fr: { prefix: '', dir: 'ltr', loc: 'fr_DZ' },
    ar: { prefix: '/ar', dir: 'rtl', loc: 'ar_DZ' },
    en: { prefix: '/en', dir: 'ltr', loc: 'en_US' }
  },
  pages: ['', 'livreurs', 'restaurants', 'aide', 'contact'],
  seo: {
    '': {
      fr: ['Wassla – Livraison de repas, courses, colis et ride en Algérie', 'Wassla, l’app algérienne de livraison de repas, courses et colis et de ride. Prix affiché avant de commander, suivi en direct. Sidi Bel Abbès, Oran et toute l’Algérie.'],
      ar: ['وصلة – توصيل الطعام والمشتريات والطرود وسيارة أجرة في الجزائر', 'وصلة تطبيق جزائري لتوصيل الوجبات من المطاعم الشريكة والمشتريات والطرود ونقل الأشخاص. تتبّع موصّلك مباشرة. سيدي بلعباس، وهران وكامل الجزائر.'],
      en: ['Wassla – Food, grocery & parcel delivery and rides in Algeria', 'Wassla is the Algerian app for restaurant food delivery, groceries, parcels and rides. Track your courier live. Sidi Bel Abbès, Oran and across Algeria.']
    },
    livreurs: {
      fr: ['Devenir livreur Wassla – Travaillez à votre rythme en Algérie', 'Devenez livreur ou chauffeur Wassla : choisissez vos horaires, recevez des commandes près de vous à Sidi Bel Abbès et Oran, suivez vos revenus avec l’app Wassla Driver.'],
      ar: ['كن موصّلاً مع وصلة – اعمل بوتيرتك في الجزائر', 'انضم إلى وصلة كموصّل: اختر أوقات عملك، استقبل طلبات قريبة منك وتابع أرباحك عبر تطبيق Wassla Driver.'],
      en: ['Become a Wassla courier – Work at your own pace in Algeria', 'Join Wassla as a courier: pick your hours, get orders near you and track your earnings with the Wassla Driver app.']
    },
    restaurants: {
      fr: ['Restaurants partenaires Wassla – Vendez plus en Algérie', 'Inscrivez votre restaurant sur Wassla : recevez les commandes, gérez menu et horaires, livreurs inclus. Appelez Sidi Bel Abbès ou Oran.'],
      ar: ['مطاعم شريكة مع وصلة – بيعوا أكثر في الجزائر', 'سجّل مطعمك في وصلة: استقبل الطلبات، أدر القائمة والأوقات مع موصّلين جاهزين. اتصل بنا في سيدي بلعباس أو وهران.'],
      en: ['Wassla partner restaurants – Sell more in Algeria', 'Register your restaurant on Wassla: receive orders, manage your menu and hours, couriers included. Call us in Sidi Bel Abbès or Oran.']
    },
    aide: {
      fr: ['Aide et questions fréquentes – Wassla', 'Réponses sur Wassla : commander, prix, suivi de livraison, code promo, devenir livreur ou restaurant partenaire.'],
      ar: ['المساعدة والأسئلة الشائعة – وصلة', 'إجابات حول وصلة: الطلب، الأسعار، تتبّع التوصيل، رمز الخصم، وكيف تصبح موصّلاً أو مطعماً شريكاً.'],
      en: ['Help and FAQ – Wassla', 'Answers about Wassla: ordering, prices, delivery tracking, promo codes, becoming a courier or partner restaurant.']
    },
    contact: {
      fr: ['Contact Wassla – Sidi Bel Abbès, Oran, e-mail et réseaux', 'Contactez Wassla : tél. 05 60 30 06 65, bureaux de Sidi Bel Abbès et Oran, e-mail, Instagram et Facebook.'],
      ar: ['اتصل بوصلة – سيدي بلعباس، وهران، البريد والشبكات', 'تواصل مع وصلة: الهاتف 05 60 30 06 65، مكاتب سيدي بلعباس ووهران، البريد الإلكتروني، إنستغرام وفيسبوك.'],
      en: ['Contact Wassla – Sidi Bel Abbès, Oran, email and social', 'Contact Wassla: phone 05 60 30 06 65, Sidi Bel Abbès and Oran offices, email, Instagram and Facebook.']
    }
  },
  faq: {
    fr: [["Où Wassla est-il disponible ?", "Partout en Algérie, avec des équipes locales à Sidi Bel Abbès et à Oran."], ["Les restaurants travaillent-ils avec Wassla ?", "Oui, des restaurants partenaires reçoivent leurs commandes via l’app Wassla Restaurant."], ["Comment contacter Wassla par téléphone ?", "Appelez-nous au 05 60 30 06 65."], ["Comment passer une commande ?", "Ouvrez l’app, choisissez un service, indiquez les adresses, vérifiez le prix puis confirmez."], ["Le prix est-il affiché avant la commande ?", "Oui. Il est calculé selon la distance et le véhicule choisi, et s’affiche avant que vous confirmiez."], ["Puis-je suivre ma livraison ?", "Oui, en direct sur la carte. Vous pouvez aussi discuter avec le livreur depuis l’app."], ["Comment utiliser un code promo ?", "Saisissez-le dans l’app avant de confirmer votre demande."], ["Aucun livreur n’est disponible, que faire ?", "Réessayez dans quelques minutes. Votre demande est envoyée aux livreurs en service près de vous."], ["Comment annuler une demande ?", "Vous pouvez l’annuler depuis l’app."], ["Comment devenir livreur ou partenaire ?", "Téléchargez l’app concernée et suivez les étapes."], ["Comment supprimer mon compte ?", "Suivez la procédure sur la page dédiée."]],
    ar: [["أين تتوفر وصلة؟", "في كامل الجزائر، مع فرق محلية في سيدي بلعباس ووهران."], ["هل تعمل المطاعم مع وصلة؟", "نعم، مطاعم شريكة تستقبل طلباتها عبر تطبيق Wassla Restaurant."], ["كيف أتصل بوصلة هاتفيًا؟", "اتصل بنا على الرقم 05 60 30 06 65."], ["كيف أقدّم طلبًا؟", "افتح التطبيق، اختر الخدمة، حدّد العناوين، تحقّق من السعر ثم أكّد."], ["هل يظهر السعر قبل الطلب؟", "نعم. يُحسب حسب المسافة والمركبة المختارة ويظهر قبل التأكيد."], ["هل يمكنني تتبّع توصيلتي؟", "نعم، مباشرة على الخريطة، ويمكنك التواصل مع الموصّل من التطبيق."], ["كيف أستعمل رمز الخصم؟", "أدخله في التطبيق قبل تأكيد طلبك."], ["لا يوجد موصّل متاح، ماذا أفعل؟", "أعد المحاولة بعد دقائق. يُرسل طلبك إلى الموصّلين المتاحين قربك."], ["كيف ألغي طلبًا؟", "يمكنك إلغاؤه من التطبيق."], ["كيف أصبح موصّلاً أو شريكًا؟", "حمّل التطبيق المناسب واتبع الخطوات."], ["كيف أحذف حسابي؟", "اتبع الإجراء في الصفحة المخصصة."]],
    en: [["Where is Wassla available?", "Across Algeria, with local teams in Sidi Bel Abbès and Oran."], ["Do restaurants work with Wassla?", "Yes, partner restaurants receive orders through the Wassla Restaurant app."], ["How do I call Wassla?", "Call us on 05 60 30 06 65."], ["How do I place an order?", "Open the app, choose a service, enter the addresses, check the price, then confirm."], ["Is the price shown before I order?", "Yes. It is based on the distance and the vehicle you choose, and shown before you confirm."], ["Can I track my delivery?", "Yes, live on the map. You can also chat with the courier in the app."], ["How do I use a promo code?", "Enter it in the app before confirming your request."], ["No courier is available, what can I do?", "Try again in a few minutes. Your request goes to on-duty couriers near you."], ["How do I cancel a request?", "You can cancel it from the app."], ["How do I become a courier or partner?", "Download the relevant app and follow the steps."], ["How do I delete my account?", "Follow the procedure on the dedicated page."]]
  },
  // Fil d'Ariane (nom de la page par langue)
  crumbs: {
    home: { fr: 'Accueil', ar: 'الرئيسية', en: 'Home' },
    livreurs: { fr: 'Devenir livreur', ar: 'كن موصّلاً', en: 'Become a courier' },
    restaurants: { fr: 'Restaurants partenaires', ar: 'المطاعم الشريكة', en: 'Partner restaurants' },
    aide: { fr: 'Aide et FAQ', ar: 'المساعدة والأسئلة الشائعة', en: 'Help and FAQ' },
    contact: { fr: 'Contact', ar: 'اتصل بنا', en: 'Contact' }
  },
  // Texte alternatif de l’image de partage (og:image)
  ogAlt: {
    fr: 'Wassla : une cliente réserve un ride avec l’application depuis une voiture',
    ar: 'وصلة: عميلة تطلب رحلة عبر التطبيق من داخل سيارة',
    en: 'Wassla: a customer books a ride with the app from inside a car'
  },
  // Services (données structurées Service)
  services: [
    { fr: 'Ride – transport de personnes', ar: 'نقل الأشخاص (سيارة أجرة)', en: 'Ride – passenger transport', type: 'Taxi service' },
    { fr: 'Livraison de repas', ar: 'توصيل الوجبات', en: 'Restaurant food delivery', type: 'Food delivery' },
    { fr: 'Livraison de courses', ar: 'توصيل المشتريات', en: 'Grocery delivery', type: 'Grocery delivery' },
    { fr: 'Envoi de colis', ar: 'إرسال الطرود', en: 'Parcel delivery', type: 'Courier service' }
  ]
};
