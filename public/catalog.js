// Indian business contact details.
const whatsappNumber="6379064475";
const contactEmail="seshajalam007@gmail.com";
const districts=["Vellore","Ranipet","Tirupathur","Tiruvannamalai"];
const districtTamil=["வேலூர்","இராணிப்பேட்டை","திருப்பத்தூர்","திருவண்ணாமலை"];
const plotRates = { rural: 1499, city: 2999 };
const listings=[
 {slug:"vellore-courtyard",type:"house",name:["Courtyard Villa","முற்றம் கொண்ட வில்லா"],district:0,town:["Katpadi","காட்பாடி"],price:9200000, size: 1800, bedrooms: 3, bathrooms: 3, halls: 1, kitchens: 1,details:[["2,400 sq ft land","2,400 சதுர அடி நிலம்"]],photos:["/media/villa-cover.webp"],video:"",
  description: [
   "This Katpadi villa pairs a three-bedroom home with a 2,400 sq ft plot. It has the largest built-up area among the sample villas.",
   "காட்பாடியில் 2,400 சதுர அடி மனையில் அமைந்த மூன்று படுக்கையறைகள் கொண்ட வீடு. மாதிரி வில்லாக்களில் இதன் கட்டிடப் பரப்பளவே அதிகம்."
  ]
 },
 {slug:"ranipet-grove",type:"plot",name:["Grove Layout","சோலை மனைப்பிரிவு"],district:1,town:["Walajapet","வாலாஜாபேட்டை"],size: 1200, setting: "rural",details:[["30 × 40 ft","30 × 40 அடி"],["30 ft access road","30 அடி அணுகு சாலை"]],plots:["A1","A2"],photos:["/media/plot-cover.webp"],video:"",layout:"",
  description: [
   "In Walajapet, Grove Layout offers a rectangular 30 × 40 ft plot with a 30 ft access road. Choose A1 or A2 when you enquire.",
   "வாலாஜாபேட்டையில் உள்ள இந்த மனைப்பிரிவில் 30 அடி அகல அணுகுசாலையுடன் 30 × 40 அடி செவ்வக மனை உள்ளது. விசாரிக்கும்போது A1 அல்லது A2 மனையைத் தேர்வு செய்யலாம்."
  ]
 },
 {"slug": "vellore-villa-2", "type": "house", "name": ["Vellore Villa 2", "வேலூர் வில்லா 2"], "district": 0, "price": 8600000, size: 1500, bedrooms: 3, bathrooms: 2, halls: 1, kitchens: 1, "photos": ["/media/vellore-villa-2.webp"], "details": [],
  description: [
   "Three bedrooms share 1,500 sq ft in this Vellore home. One could serve as a study or guest room if you need only two for sleeping.",
   "வேலூரில் உள்ள இந்த 1,500 சதுர அடி வீட்டில் மூன்று படுக்கையறைகள் உள்ளன. இரண்டு படுக்கையறைகள் போதுமெனில், மற்றொன்றைப் படிப்பறையாகவோ விருந்தினர் அறையாகவோ பயன்படுத்தலாம்."
  ]
 },
 {"slug": "vellore-villa-3", "type": "house", "name": ["Vellore Villa 3", "வேலூர் வில்லா 3"], "district": 0, "price": 8200000, size: 1600, bedrooms: 3, bathrooms: 3, halls: 1, kitchens: 1, "photos": ["/media/vellore-villa-3.webp"], "details": [],
  description: [
   "With three bedrooms and three bathrooms, this Vellore villa suits a household where several people get ready at the same time.",
   "மூன்று படுக்கையறைகளும் மூன்று குளியலறைகளும் கொண்ட இந்த வேலூர் வீடு, காலையில் பலரும் ஒரே நேரத்தில் கிளம்பும் குடும்பத்திற்கு ஏற்றது."
  ]
 },
 {"slug": "ranipet-villa-1", "type": "house", "name": ["Ranipet Villa 1", "இராணிப்பேட்டை வில்லா 1"], "district": 1, "price": 6400000, size: 1200, bedrooms: 2, bathrooms: 2, halls: 1, kitchens: 1, "photos": ["/media/ranipet-villa-1.webp"], "details": [],
  description: [
   "This two-bedroom Ranipet home includes a second bathroom, useful when guests stay over. The built-up area is 1,200 sq ft.",
   "இராணிப்பேட்டையில் உள்ள இந்த 1,200 சதுர அடி வீட்டில் இரண்டு படுக்கையறைகள் உள்ளன. விருந்தினர்கள் தங்கும்போது இரண்டாவது குளியலறை வசதியாக இருக்கும்."
  ]
 },
 {"slug": "ranipet-villa-2", "type": "house", "name": ["Ranipet Villa 2", "இராணிப்பேட்டை வில்லா 2"], "district": 1, "price": 7000000, size: 1500, bedrooms: 3, bathrooms: 2, halls: 1, kitchens: 1, "photos": ["/media/ranipet-villa-2.webp"], "details": [],
  description: [
   "For buyers comparing the two Ranipet villas, this home adds a third bedroom and 300 sq ft of built-up space.",
   "இராணிப்பேட்டையின் இரண்டு வில்லாக்களையும் ஒப்பிடும்போது, இந்த வீட்டில் கூடுதலாக ஒரு படுக்கையறையும் 300 சதுர அடி கட்டிடப் பரப்பளவும் கிடைக்கின்றன."
  ]
 },
 {"slug": "tirupathur-villa-1", "type": "house", "name": ["Tirupathur Villa 1", "திருப்பத்தூர் வில்லா 1"], "district": 2, "price": 5100000, size: 800, bedrooms: 2, bathrooms: 1, halls: 1, kitchens: 1, "photos": ["/media/tirupathur-villa-1.webp"], "details": [],
  description: [
   "Two bedrooms, a hall and a kitchen fit into 800 sq ft in this Tirupathur home, the most compact villa in the sample catalogue.",
   "திருப்பத்தூரில் 800 சதுர அடியில் இரண்டு படுக்கையறைகள், ஒரு வரவேற்பறை, ஒரு சமையலறை கொண்ட வீடு. மாதிரி வில்லாக்களில் இதுவே சிறியது."
  ]
 },
 {"slug": "tiruvannamalai-villa-1", "type": "house", "name": ["Tiruvannamalai Villa 1", "திருவண்ணாமலை வில்லா 1"], "district": 3, "price": 7100000, size: 1200, bedrooms: 2, bathrooms: 2, halls: 1, kitchens: 1, "photos": ["/media/tiruvannamalai-villa-1.webp"], "details": [],
  description: [
   "In this Tiruvannamalai villa, the hall gives everyone a place to gather while both bedrooms can stay private.",
   "இந்தத் திருவண்ணாமலை வில்லாவில் உள்ள வரவேற்பறை குடும்பத்தினர் ஒன்றாக அமர இடமளிக்கிறது. இரண்டு படுக்கையறைகளையும் தனிப்பயன்பாட்டிற்கு வைத்துக்கொள்ளலாம்."
  ]
 },
 {"slug": "vellore-layout-1", "type": "plot", "name": ["Vellore Layout 1", "வேலூர் மனைப்பிரிவு 1"], "district": 0, size: 1200, setting: "city", "photos": ["/media/vellore-layout-1.webp"], "details": [],
  description: [
   "At 1,200 sq ft, this is the smaller of the two Vellore city plots in the preview. Both use the same city rate per square foot.",
   "வேலூர் நகர்ப்புற மாதிரி மனைகள் இரண்டில், 1,200 சதுர அடி கொண்ட இந்த மனையே சிறியது. இரண்டுக்கும் ஒரு சதுர அடிக்கான விலை ஒன்றுதான்."
  ]
 },
 {"slug": "vellore-layout-2", "type": "plot", "name": ["Vellore Layout 2", "வேலூர் மனைப்பிரிவு 2"], "district": 0, size: 1600, setting: "rural", "photos": ["/media/vellore-layout-2.webp"], "details": [],
  description: [
   "This 1,600 sq ft rural plot offers more land than Vellore Layout 1 at a lower total price because the rural rate applies.",
   "வேலூர் மனைப்பிரிவு 1 உடன் ஒப்பிடும்போது இந்த 1,600 சதுர அடி கிராமப்புற மனையின் பரப்பளவு அதிகம். கிராமப்புற விலை பொருந்துவதால் மொத்த விலை குறைவாக உள்ளது."
  ]
 },
 {"slug": "vellore-layout-3", "type": "plot", "name": ["Vellore Layout 3", "வேலூர் மனைப்பிரிவு 3"], "district": 0, size: 1800, setting: "city", "photos": ["/media/vellore-layout-3.webp"], "details": [],
  description: [
   "For buyers looking for a larger city plot in Vellore, this site has 600 sq ft more land than Vellore Layout 1.",
   "வேலூரில் பெரிய நகர்ப்புற மனையைத் தேடுபவர்களுக்கு, இந்த மனையின் பரப்பளவு வேலூர் மனைப்பிரிவு 1 ஐ விட 600 சதுர அடி அதிகம்."
  ]
 },
 {"slug": "ranipet-layout-2", "type": "plot", "name": ["Ranipet Layout 2", "இராணிப்பேட்டை மனைப்பிரிவு 2"], "district": 1, size: 1600, setting: "city", "photos": ["/media/ranipet-layout-2.webp"], "details": [],
  description: [
   "This 1,600 sq ft site is the city option in the Ranipet listings. Compare it with the smaller rural plot at Grove Layout in Walajapet.",
   "இராணிப்பேட்டை மாவட்டத்தில் நகர்ப்புற மனையை விரும்புவோருக்கு 1,600 சதுர அடி கொண்ட மனை இது. வாலாஜாபேட்டை சோலை மனைப்பிரிவில் உள்ள சிறிய கிராமப்புற மனையுடன் இதை ஒப்பிடலாம்."
  ]
 },
 {"slug": "tirupathur-layout-1", "type": "plot", "name": ["Tirupathur Layout 1", "திருப்பத்தூர் மனைப்பிரிவு 1"], "district": 2, size: 1800, setting: "rural", "photos": ["/media/tirupathur-layout-1.webp"], "details": [],
  description: [
   "This Tirupathur plot has the same 1,800 sq ft area as Vellore Layout 3, with the lower rural rate applying to the full site.",
   "வேலூர் மனைப்பிரிவு 3 போலவே இந்தத் திருப்பத்தூர் மனையும் 1,800 சதுர அடி கொண்டது. இங்கு மனை முழுவதற்கும் குறைந்த கிராமப்புற விலை பொருந்தும்."
  ]
 },
 {"slug": "tiruvannamalai-layout-1", "type": "plot", "name": ["Tiruvannamalai Layout 1", "திருவண்ணாமலை மனைப்பிரிவு 1"], "district": 3, size: 2400, setting: "rural", "photos": ["/media/tiruvannamalai-layout-1.webp"], "details": [],
  description: [
   "At 2,400 sq ft, this rural Tiruvannamalai plot is twice the size of Grove Layout’s sample plot in Walajapet.",
   "திருவண்ணாமலையில் உள்ள இந்தக் கிராமப்புற மனை 2,400 சதுர அடி கொண்டது. இது வாலாஜாபேட்டை சோலை மனைப்பிரிவின் மாதிரி மனையை விட இருமடங்கு பெரியது."
  ]
 }
];

// Store the calculated total on the listing so every price consumer uses the same amount.
for (const listing of listings) {
 if (listing.type === 'plot') listing.price = listing.size * plotRates[listing.setting];
}
