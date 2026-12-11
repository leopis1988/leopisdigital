/* ====== EDIT THESE ====== */
const EXCLUDED_PRODUCT_IDS = new Set(["45-LACE-COTTON-SAREES", "45-DTF-BEADED-SAREES", "45-SUPER-VOILE-SAREE", "45-DTF-SAREES", "45-RENDA-SAREE"]);
const CONFIG = {
  whatsapp: "94783366466",   // WhatsApp எண்: நாட்டுக்குறியீடு + எண், + அல்லது இடைவெளி இல்லாமல்
  currency: "Rs.",
  perPage: 24,
  realPhotos: true           // true = p.image (URL அல்லது local path); false = எப்போதும் SVG placeholder
};
/* ======================== */

const T = {
  en: {hero:"Everything for your home, family and fitness", sub:"Home appliances, kitchen, baby, headphones, fashion and fitness. Confirm product and delivery details on WhatsApp.",
    search:"Search name, product code, or category…", searchAction:"Search", all:"All categories", cart:"Cart", add:"Add to cart", total:"Total", name:"Your name", phone:"Phone number",
    address:"Delivery address", cod:"Cash on delivery", order:"Order via WhatsApp", empty:"Your cart is empty", none:"No products found", viewCart:"View cart", checkout:"Checkout",
    remove:"Remove", prev:"Prev", next:"Next", items:"products", s0:"Recommended", s1:"Price: low to high", s2:"Price: high to low", s3:"Newest first", fill:"Please enter your name, mobile number and delivery address.",
    allSubcategories:"All subcategories", allStores:"All shops", store:"Shop", anyWarranty:"Any warranty status", withWarranty:"Warranty / return listed", noWarranty:"No warranty stated", noWarrantyInfo:"Warranty not listed", payment:"Payment method", codOption:"Cash on delivery", bankOption:"Bank transfer", bankNote:"Choose bank transfer to request payment instructions in WhatsApp. No payment is made on this site.", categoryLabel:"Category", subcategoryLabel:"Subcategory", storeLabel:"Shop", warrantyLabel:"Warranty", sortLabel:"Sort",
    shopnow:"Shop now", allp:"All products", f1:"Check address delivery on WhatsApp", f2:"Cash on delivery for serviceable addresses", f3:"Order on WhatsApp", f4:"Quality products",
    wa:"Confirm photo & details on WhatsApp", share:"Share product", copied:"Product link copied", merchant:"Shop", code:"Code", gl:"See photos on Google", sample:"Product images may be supplier samples and may differ in colour or model. Confirm the exact item, specifications and availability on WhatsApp before ordering.", sub:"Items", deliv:"Delivery", ddisc:"Delivery discount"},
  si: {hero:"ඔබේ නිවසට, පවුලට සහ ශරීර යෝග්‍යතාවයට අවශ්‍ය සියල්ල", sub:"ගෘහ උපකරණ, මුළුතැන්ගෙය, ළමා අවශ්‍යතා, හෙඩ්ෆෝන්, ඇඳුම් සහ ෆිට්නස්. බෙදාහැරීමේ විස්තර WhatsApp හරහා තහවුරු කරන්න.",
    search:"නම, නිෂ්පාදන කේතය හෝ ප්‍රවර්ගය අනුව සොයන්න…", searchAction:"සොයන්න", all:"සියලුම ප්‍රවර්ග", cart:"කරත්තය", add:"කරත්තයට එක් කරන්න", total:"මුළු මුදල", name:"ඔබේ නම", phone:"දුරකථන අංකය",
    address:"බෙදාහැරීමේ ලිපිනය", cod:"බඩු ලැබුණු පසු මුදල් ගෙවීම", order:"WhatsApp හරහා ඇණවුම් කරන්න", empty:"කරත්තය හිස්ය", none:"නිෂ්පාදන හමු නොවීය", viewCart:"කරත්තය බලන්න", checkout:"ගෙවීමට යන්න",
    remove:"ඉවත් කරන්න", prev:"පෙර", next:"ඊළඟ", items:"නිෂ්පාදන", s0:"නිර්දේශිත", s1:"මිල: අඩු සිට වැඩි", s2:"මිල: වැඩි සිට අඩු", s3:"අලුත්ම පළමුව", fill:"කරුණාකර නම, ජංගම දුරකථන අංකය සහ ලිපිනය ඇතුළත් කරන්න.",
    allSubcategories:"සියලු උපප්‍රවර්ග", allStores:"සියලු වෙළඳසැල්", store:"වෙළඳසැල", anyWarranty:"ඕනෑම වගකීම් තත්ත්වයක්", withWarranty:"වගකීම් / ආපසු භාරගැනීම සඳහන්", noWarranty:"වගකීමක් නොමැති බව සඳහන්", noWarrantyInfo:"වගකීම් තොරතුරු සඳහන් නැත", payment:"ගෙවීමේ ක්‍රමය", codOption:"භාණ්ඩ ලැබුණු පසු මුදල් ගෙවීම", bankOption:"බැංකු මාරු කිරීම", bankNote:"බැංකු මාරු කිරීම තෝරන්න; ගෙවීම් උපදෙස් WhatsApp හරහා ඉල්ලන්න. මෙම වෙබ් අඩවියේ ගෙවීමක් සිදු නොවේ.", categoryLabel:"ප්‍රවර්ගය", subcategoryLabel:"උපප්‍රවර්ගம்", storeLabel:"වෙළඳසැල", warrantyLabel:"වගකීම", sortLabel:"පිළිවෙළ",
    shopnow:"දැන්ම මිලදී ගන්න", allp:"සියලුම නිෂ්පාදන", f1:"ලිපිනයට බෙදාහැරීම WhatsApp මගින් තහවුරු කරන්න", f2:"සේවා කළ හැකි ලිපින සඳහා භාණ්ඩ ලැබුණු පසු මුදල් ගෙවීම", f3:"WhatsApp හරහා ඇණවුම්", f4:"ගුණාත්මක නිෂ්පාදන",
    wa:"WhatsApp හරහා සැබෑ ඡායාරූප සහ විස්තර", share:"නිෂ්පාදනය බෙදාගන්න", copied:"නිෂ්පාදන සබැඳිය පිටපත් කළා", merchant:"වෙළඳසැල", code:"කේතය", gl:"Google හි ඡායාරූප බලන්න", sample:"පෙන්වන රූපය නිදර්ශනයකි. සැබෑ ඡායාරූප සහ වැඩි විස්තර සඳහා WhatsApp හරහා අපෙන් අසන්න.", sub:"භාණ්ඩ", deliv:"බෙදාහැරීම", ddisc:"බෙදාහැරීමේ වට්ටම"},
  ta: {hero:"உங்கள் வீடு, குடும்பம் மற்றும் உடற்பயிற்சிக்கு தேவையான அனைத்தும்", sub:"வீட்டு உபகரணங்கள், சமையலறை, குழந்தைப் பொருட்கள், ஹெட்போன்கள், ஆடைகள் மற்றும் உடற்பயிற்சி. விநியோக விவரங்களை WhatsApp இல் உறுதிப்படுத்தவும்.",
    search:"பெயர், தயாரிப்பு குறியீடு அல்லது வகை மூலம் தேடுங்கள்…", searchAction:"தேடுங்கள்", all:"அனைத்து வகைகள்", cart:"வண்டி", add:"வண்டியில் சேர்", total:"மொத்தம்", name:"உங்கள் பெயர்", phone:"தொலைபேசி எண்",
    address:"விநியோக முகவரி", cod:"பொருள் கிடைத்ததும் பணம் செலுத்துதல்", order:"WhatsApp மூலம் ஆர்டர் செய்யுங்கள்", empty:"வண்டி காலியாக உள்ளது", none:"பொருட்கள் எதுவும் இல்லை", viewCart:"வண்டியைப் பார்க்க", checkout:"செலுத்தி முடிக்க",
    remove:"நீக்கு", prev:"முந்தையது", next:"அடுத்தது", items:"பொருட்கள்", s0:"பரிந்துரைக்கப்பட்டவை", s1:"விலை: குறைவு முதல் அதிகம்", s2:"விலை: அதிகம் முதல் குறைவு", s3:"புதியவை முதலில்", fill:"பெயர், கைபேசி எண் மற்றும் விநியோக முகவரியை உள்ளிடவும்.",
    allSubcategories:"அனைத்து துணை வகைகள்", allStores:"அனைத்து கடைகள்", store:"கடை", anyWarranty:"எந்த உத்தரவாத நிலையும்", withWarranty:"உத்தரவாதம் / திருப்பி அளித்தல் குறிப்பிடப்பட்டுள்ளது", noWarranty:"உத்தரவாதம் இல்லை என்று குறிப்பிடப்பட்டுள்ளது", noWarrantyInfo:"உத்தரவாத விவரம் இல்லை", payment:"கட்டண முறை", codOption:"பொருள் கிடைத்ததும் பணம்", bankOption:"வங்கி பரிமாற்றம்", bankNote:"வங்கி பரிமாற்றத்தைத் தேர்ந்தெடுத்து WhatsApp இல் கட்டண விவரங்களைக் கோருங்கள். இந்த தளத்தில் பணம் செலுத்தப்படாது.", categoryLabel:"வகை", subcategoryLabel:"துணை வகை", storeLabel:"கடை", warrantyLabel:"உத்தரவாதம்", sortLabel:"வரிசை",
    shopnow:"இப்போதே வாங்குங்கள்", allp:"அனைத்து பொருட்கள்", f1:"முகவரிக்கான விநியோகத்தை WhatsApp இல் உறுதிப்படுத்தவும்", f2:"சேவை செய்யக்கூடிய முகவரிகளுக்கு பொருள் கிடைத்ததும் பணம் செலுத்துதல்", f3:"WhatsApp மூலம் ஆர்டர்", f4:"தரமான பொருட்கள்",
    wa:"WhatsApp மூலம் உண்மையான படங்கள் மற்றும் விவரங்கள்", share:"பொருளைப் பகிரவும்", copied:"பொருள் இணைப்பு நகலெடுக்கப்பட்டது", merchant:"கடை", code:"குறியீடு", gl:"Google இல் படங்களைப் பார்க்க", sample:"காட்டப்படும் படம் மாதிரி மட்டுமே. உண்மையான படங்கள் மற்றும் மேலும் விவரங்களுக்கு WhatsApp இல் கேளுங்கள்.", sub:"பொருட்கள்", deliv:"டெலிவரி", ddisc:"டெலிவரி தள்ளுபடி"}
};

const CHECKOUT_UI = {
  en: {buyNow:"Buy now", district:"District", selectDistrict:"Select your district", notes:"Order notes (optional)", phone:"Mobile number", phoneHint:"Use 07XXXXXXXX or +947XXXXXXXX.", altPhone:"Alternate mobile (optional)", house:"House / building number (optional)", street:"Street / address", city:"City / town", province:"Province (from district)", provincePlaceholder:"Choose a district first", instructions:"Delivery instructions (optional)", customerStep:"Customer", deliveryStep:"Delivery", reviewStep:"Review", customerDetails:"Customer details", deliveryDetails:"Delivery details", reviewTitle:"Review your order request", continue:"Continue", back:"Back", whatsappRequest:"Open WhatsApp request", finalTotal:"Final total", itemsSubtotal:"Items subtotal", codOption:"Cash on delivery (if serviceable)", cod:"COD may be available only for serviceable addresses. Leopis will confirm before accepting your request.", reviewOrder:"Review the details in WhatsApp and tap Send. This is an order request; it is not confirmed until Leopis replies.", requiredError:"Please complete this required field.", phoneError:"Enter a Sri Lankan mobile number, such as 0771234567 or +94771234567.", altPhoneError:"Enter a valid Sri Lankan mobile number, or leave this optional field blank.", whatsappOpened:"WhatsApp opened. Review the request and tap Send; the order is not confirmed until Leopis replies.", popupBlocked:"WhatsApp could not be opened. Allow pop-ups and try again. Your details are still on this form.", openingWhatsApp:"Opening WhatsApp…", deliveryFee:"Delivery fee", emptyOrder:"Your cart is empty.", descriptionPending:"Detailed product specifications are not available in this listing. Please confirm the exact item and availability on WhatsApp."},
  si: {buyNow:"දැන්ම මිලදී ගන්න", district:"දිස්ත්‍රික්කය", selectDistrict:"ඔබේ දිස්ත්‍රික්කය තෝරන්න", notes:"ඇණවුම් සටහන් (විකල්ප)", phone:"ජංගම දුරකථන අංකය", phoneHint:"ශ්‍රී ලංකා ජංගම: 07XXXXXXXX හෝ +947XXXXXXXX.", altPhone:"විකල්ප ජංගම අංකය (විකල්ප)", house:"නිවස / ගොඩනැගිලි අංකය (විකල්ප)", street:"වීදිය / ලිපිනය", city:"නගරය / ප්‍රදේශය", province:"පළාත (දිස්ත්‍රික්කයෙන්)", provincePlaceholder:"පළමුව දිස්ත්‍රික්කය තෝරන්න", instructions:"බෙදාහැරීමේ උපදෙස් (විකල්ප)", customerStep:"පාරිභෝගිකයා", deliveryStep:"බෙදාහැරීම", reviewStep:"පරීක්ෂා කරන්න", customerDetails:"පාරිභෝගික විස්තර", deliveryDetails:"බෙදාහැරීමේ විස්තර", reviewTitle:"ඔබගේ ඇණවුම් ඉල්ලීම පරීක්ෂා කරන්න", continue:"ඉදිරියට", back:"ආපසු", whatsappRequest:"WhatsApp ඉල්ලීම විවෘත කරන්න", finalTotal:"අවසන් මුළු එකතුව", itemsSubtotal:"භාණ්ඩ එකතුව", codOption:"සේවා කළ හැකි නම් භාණ්ඩ ලැබුණු පසු ගෙවීම", cod:"COD ලබාගත හැක්කේ සේවා කළ හැකි ලිපින සඳහා පමණි. ඔබගේ ඉල්ලීම භාර ගැනීමට පෙර Leopis WhatsApp මගින් තහවුරු කරනු ඇත.", reviewOrder:"WhatsApp හි විස්තර පරීක්ෂා කර Send ඔබන්න. Leopis පිළිතුරු දී තහවුරු කරන තෙක් මෙය ඇණවුම් ඉල්ලීමක් පමණි.", requiredError:"කරුණාකර මෙම අනිවාර්ය තොරතුර පුරවන්න.", phoneError:"0771234567 හෝ +94771234567 වැනි ශ්‍රී ලංකා ජංගම අංකයක් ඇතුළත් කරන්න.", altPhoneError:"වලංගු ශ්‍රී ලංකා ජංගම අංකයක් ඇතුළත් කරන්න, නැතිනම් මෙම විකල්ප කොටුව හිස්ව තබන්න.", whatsappOpened:"WhatsApp විවෘත විය. ඉල්ලීම පරීක්ෂා කර Send ඔබන්න; Leopis පිළිතුරු දී තහවුරු කරන තෙක් ඇණවුම තහවුරු නොවේ.", popupBlocked:"WhatsApp විවෘත කළ නොහැක. Pop-up අවසර දී නැවත උත්සාහ කරන්න. ඔබගේ විස්තර මෙම පෝරමයේ ඇත.", openingWhatsApp:"WhatsApp විවෘතமாகிறது…", deliveryFee:"බෙදාහැරීමේ ගාස්තුව", emptyOrder:"ඔබේ කරත්තය හිස්ය.", descriptionPending:"මෙම ලැයිස්තුවේ සවිස්තර නිෂ්පාදන තොරතුරු නොමැත. භාණ්ඩය සහ ලබාගත හැකි බව WhatsApp හරහා තහවුරු කරන්න."},
  ta: {buyNow:"இப்போதே வாங்குங்கள்", district:"மாவட்டம்", selectDistrict:"உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்", notes:"ஆர்டர் குறிப்புகள் (விருப்பம்)", phone:"கைபேசி எண்", phoneHint:"இலங்கை கைபேசி: 07XXXXXXXX அல்லது +947XXXXXXXX.", altPhone:"மாற்று கைபேசி எண் (விருப்பம்)", house:"வீடு / கட்டிட எண் (விருப்பம்)", street:"தெரு / முகவரி", city:"நகரம் / ஊர்", province:"மாகாணம் (மாவட்டத்திலிருந்து)", provincePlaceholder:"முதலில் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்", instructions:"விநியோகக் குறிப்புகள் (விருப்பம்)", customerStep:"வாடிக்கையாளர்", deliveryStep:"விநியோகம்", reviewStep:"சரிபார்ப்பு", customerDetails:"வாடிக்கையாளர் விவரங்கள்", deliveryDetails:"விநியோக விவரங்கள்", reviewTitle:"உங்கள் ஆர்டர் கோரிக்கையைச் சரிபார்க்கவும்", continue:"தொடரவும்", back:"பின்செல்", whatsappRequest:"WhatsApp கோரிக்கையைத் திறக்கவும்", finalTotal:"இறுதி மொத்தம்", itemsSubtotal:"பொருட்களின் மொத்தம்", codOption:"சேவை கிடைத்தால் பொருள் கிடைக்கும்போது பணம்", cod:"சேவை செய்யக்கூடிய முகவரிகளுக்கு மட்டுமே COD கிடைக்கலாம். உங்கள் கோரிக்கையை ஏற்கும் முன் Leopis WhatsApp இல் உறுதிப்படுத்தும்.", reviewOrder:"WhatsApp இல் விவரங்களைச் சரிபார்த்து Send அழுத்துங்கள். Leopis பதிலளித்து உறுதிப்படுத்தும் வரை இது ஆர்டர் கோரிக்கை மட்டுமே.", requiredError:"இந்த கட்டாயப் புலத்தை நிரப்பவும்.", phoneError:"0771234567 அல்லது +94771234567 போன்ற இலங்கை கைபேசி எண்ணை உள்ளிடுங்கள்.", altPhoneError:"சரியான இலங்கை கைபேசி எண்ணை உள்ளிடுங்கள் அல்லது இந்த விருப்பப் புலத்தை காலியாக விடுங்கள்.", whatsappOpened:"WhatsApp திறக்கப்பட்டது. கோரிக்கையைச் சரிபார்த்து Send அழுத்துங்கள்; Leopis பதிலளிக்கும் வரை ஆர்டர் உறுதி செய்யப்படாது.", popupBlocked:"WhatsApp திறக்க முடியவில்லை. Pop-up அனுமதித்து மீண்டும் முயற்சிக்கவும். விவரங்கள் இந்தப் படிவத்தில் உள்ளன.", openingWhatsApp:"WhatsApp திறக்கப்படுகிறது…", deliveryFee:"விநியோகக் கட்டணம்", emptyOrder:"உங்கள் வண்டி காலியாக உள்ளது.", descriptionPending:"இந்தப் பட்டியலில் விரிவான தயாரிப்பு விவரங்கள் இல்லை. பொருள் மற்றும் கிடைப்பை WhatsApp இல் உறுதிப்படுத்துங்கள்."}
};
Object.keys(CHECKOUT_UI).forEach(code => Object.assign(T[code], CHECKOUT_UI[code]));
T.en.name = "Full name";
T.si.name = "සම්පූර්ණ නම";
T.ta.name = "முழுப் பெயர்";
const ORDER_COPY = {
  en: {head:"Order request — Leopis Digital", status:"This is a request only. The order is not confirmed until Leopis replies on WhatsApp.", name:"Name", phone:"Contact number", alternate:"Alternate contact", address:"Delivery address", district:"District", province:"Province", payment:"Payment method", notes:"Delivery instructions", details:"Order details", qty:"Quantity", unit:"Unit price", lineTotal:"Line total", subtotal:"Items subtotal", delivery:"Delivery fee", discount:"Delivery discount", total:"Grand total", bank:"Bank transfer — please send payment instructions"},
  si: {head:"ඇණවුම් ඉල්ලීම — Leopis Digital", status:"මෙය ඉල්ලීමක් පමණි. Leopis WhatsApp හරහා පිළිතුරු දී තහවුරු කරන තෙක් ඇණවුම තහවුරු නොවේ.", name:"නම", phone:"දුරකථන අංකය", alternate:"විකල්ප සම්බන්ධතා අංකය", address:"බෙදාහැරීමේ ලිපිනය", district:"දිස්ත්‍රික්කය", province:"පළාත", payment:"ගෙවීමේ ක්‍රමය", notes:"බෙදාහැරීමේ උපදෙස්", details:"ඇණවුම් විස්තර", qty:"ප්‍රමාණය", unit:"ඒකක මිල", lineTotal:"පේළි එකතුව", subtotal:"භාණ්ඩ එකතුව", delivery:"බෙදාහැරීමේ ගාස්තුව", discount:"බෙදාහැරීමේ වට්ටම", total:"මුළු එකතුව", bank:"බැංකු මාරු කිරීම — ගෙවීම් උපදෙස් එවන්න"},
  ta: {head:"ஆர்டர் கோரிக்கை — Leopis Digital", status:"இது ஒரு கோரிக்கை மட்டுமே. Leopis WhatsApp இல் பதிலளித்து உறுதிப்படுத்தும் வரை ஆர்டர் உறுதி செய்யப்படாது.", name:"பெயர்", phone:"தொலைபேசி எண்", alternate:"மாற்று தொடர்பு எண்", address:"விநியோக முகவரி", district:"மாவட்டம்", province:"மாகாணம்", payment:"கட்டண முறை", notes:"விநியோகக் குறிப்புகள்", details:"ஆர்டர் விவரங்கள்", qty:"அளவு", unit:"அலகு விலை", lineTotal:"வரி மொத்தம்", subtotal:"பொருட்களின் மொத்தம்", delivery:"விநியோகக் கட்டணம்", discount:"விநியோகத் தள்ளுபடி", total:"மொத்தத் தொகை", bank:"வங்கி பரிமாற்றம் — கட்டண வழிமுறைகளை அனுப்பவும்"}
};
const DISTRICTS = ["Ampara","Anuradhapura","Badulla","Batticaloa","Colombo","Galle","Gampaha","Hambantota","Jaffna","Kalutara","Kandy","Kegalle","Kilinochchi","Kurunegala","Mannar","Matale","Matara","Moneragala","Mullaitivu","Nuwara Eliya","Polonnaruwa","Puttalam","Ratnapura","Trincomalee","Vavuniya"];
const DISTRICT_PROVINCES = {
  Ampara: "Eastern Province", Batticaloa: "Eastern Province", Trincomalee: "Eastern Province",
  Anuradhapura: "North Central Province", Polonnaruwa: "North Central Province",
  Badulla: "Uva Province", Moneragala: "Uva Province",
  Colombo: "Western Province", Gampaha: "Western Province", Kalutara: "Western Province",
  Galle: "Southern Province", Hambantota: "Southern Province", Matara: "Southern Province",
  Jaffna: "Northern Province", Kilinochchi: "Northern Province", Mannar: "Northern Province", Mullaitivu: "Northern Province", Vavuniya: "Northern Province",
  Kandy: "Central Province", Matale: "Central Province", "Nuwara Eliya": "Central Province",
  Kegalle: "Sabaragamuwa Province", Ratnapura: "Sabaragamuwa Province",
  Kurunegala: "North Western Province", Puttalam: "North Western Province"
};


const $ = s => document.querySelector(s);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
function cleanCart(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const source = value.items && typeof value.items === "object" ? value.items : value;
  return Object.fromEntries(Object.entries(source).filter(([id, qty]) => /^\S+$/.test(String(id)) && Number.isFinite(Number(qty)) && Number(qty) > 0).map(([id, qty]) => [id, Math.floor(Number(qty))]));
}
function cartSnapshot(value, updatedAt) { return JSON.stringify({items: cleanCart(value), updatedAt: updatedAt || Date.now()}); }
function readCartSnapshot(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return {items: cleanCart(parsed), updatedAt: Number(parsed && parsed.updatedAt) || 0};
  } catch (e) { return {items: cleanCart(null), updatedAt: 0}; }
}
function loadCart() {
  const candidates = [];
  try { candidates.push(readCartSnapshot(localStorage.getItem("cart"))); } catch (e) {}
  try { candidates.push(readCartSnapshot(sessionStorage.getItem("leopis_cart"))); } catch (e) {}
  try { const match = document.cookie.match(/(?:^|; )leopis_cart=([^;]*)/); candidates.push(readCartSnapshot(match ? decodeURIComponent(match[1]) : "")); } catch (e) {}
  const valid = candidates.filter(Boolean);
  const nonEmpty = valid.filter(item => Object.keys(item.items).length > 0);
  if (nonEmpty.length) nonEmpty.sort((a, b) => b.updatedAt - a.updatedAt);
  else valid.sort((a, b) => b.updatedAt - a.updatedAt);
  return (nonEmpty.length ? nonEmpty : valid).length ? (nonEmpty.length ? nonEmpty : valid)[0].items : {};
}
let lang = store.get("lang", "en"), products = [], catalogOrder = [], catalogPosition = new Map(), newProductIds = new Set(), byId = {}, view = [], page = 1, cart = loadCart();
const t = k => T[lang][k];
const money = n => CONFIG.currency + " " + Number(n).toLocaleString("en-US");
const pname = p => p["name_" + lang] || p.name;
const searchIndex = new Map();
const SEARCH_SYNONYMS = {
  mobile: ["phone", "smartphone", "cellphone"], phone: ["mobile", "smartphone", "cellphone"], smartphone: ["phone", "mobile"],
  cellphone: ["phone", "mobile", "smartphone"],
  earbuds: ["earphones", "headphones"], earbud: ["earphone", "headphone"], earphones: ["earbuds", "headphones"],
  headphones: ["headset", "earphones"], headset: ["headphones", "earphones"],
  torch: ["flashlight"], flashlight: ["torch"], glasses: ["spectacles", "eyewear"], spectacles: ["glasses", "eyewear"],
  tv: ["television"], television: ["tv"], fridge: ["refrigerator"], refrigerator: ["fridge"],
  luggage: ["suitcase"], suitcase: ["luggage"], wireless: ["bluetooth"], bluetooth: ["wireless"],
  shaver: ["trimmer"], trimmer: ["shaver"], blender: ["mixer"], mixer: ["blender"],
  organizer: ["organiser"], organiser: ["organizer"], adapter: ["adaptor"], adaptor: ["adapter"],
  handbag: ["purse"], purse: ["handbag"], spectacles: ["eyeglasses"], eyeglasses: ["spectacles"]
};
Object.assign(SEARCH_SYNONYMS, {
  "கைபேசி": ["phone", "mobile", "smartphone"], "தொலைபேசி": ["phone", "mobile", "smartphone"], "மொபைல்": ["phone", "mobile"],
  "சமையலறை": ["kitchen", "cookware"], "சமையல்": ["kitchen", "cookware"],
  "மின்விசிறி": ["fan"], "விசிறி": ["fan"], "சார்ஜர்": ["charger"], "கேபிள்": ["cable"],
  "இயர்போன்": ["earphones", "earbuds", "headphones"], "ஹெட்போன்": ["headphones", "earphones"],
  "கடிகாரம்": ["watch", "clock"], "கைக்கடிகாரம்": ["watch"], "பொம்மை": ["toy", "toys", "kids"],
  "விளக்கு": ["lamp", "light"], "ஆடை": ["clothing", "clothes", "fashion"], "ஆடைகள்": ["clothing", "clothes", "fashion"],
  "காலணி": ["shoes", "footwear"], "காலணிகள்": ["shoes", "footwear"], "அழகு": ["beauty", "cosmetic"],
  "குளியலறை": ["bathroom"], "சுத்தம்": ["cleaning", "cleaner"], "பை": ["bag", "handbag"],
  "கார்": ["car", "automotive"], "விளையாட்டு": ["sports", "fitness"], "செல்லப்பிராணி": ["pet", "pets"], "ஆரோக்கியம்": ["health", "beauty"],
  "දුරකථනය": ["phone", "mobile", "smartphone"], "දුරකථන": ["phone", "mobile", "smartphone"], "ජංගම": ["phone", "mobile"],
  "මුළුතැන්ගෙය": ["kitchen", "cookware"], "මුළුතැන්ගෙයි": ["kitchen", "cookware"],
  "පංකාව": ["fan"], "විදුලිපංකාව": ["fan"], "චාජරය": ["charger"], "චාජර්": ["charger"], "කේබලය": ["cable"], "කේබල්": ["cable"],
  "ඉයර්ෆෝන්": ["earphones", "earbuds", "headphones"], "හෙඩ්ෆෝන්": ["headphones", "earphones"],
  "ඔරලෝසුව": ["watch", "clock"], "ඔරලෝසු": ["watch", "clock"], "සෙල්ලම්": ["toy", "toys", "kids"],
  "ලාම්පුව": ["lamp", "light"], "ආලෝකය": ["light", "lighting"], "ඇඳුම්": ["clothing", "clothes", "fashion"],
  "සපත්තු": ["shoes", "footwear"], "රූපලාවණ්‍ය": ["beauty", "cosmetic"], "නානකාමරය": ["bathroom"],
  "පිරිසිදු": ["cleaning", "cleaner"], "බෑගය": ["bag", "handbag"], "බෑග්": ["bag", "handbag"],
  "මෝටර්": ["motor", "car", "bike"], "රථය": ["car", "vehicle"], "ක්‍රීඩා": ["sports", "fitness"],
  "ව්‍යායාම": ["fitness", "exercise"], "සුරතල්": ["pet", "pets"], "සෞඛ්‍ය": ["health", "beauty"]
});
const SEARCH_STOP_WORDS = new Set(["a", "an", "and", "are", "best", "buy", "cheapest", "find", "for", "from", "in", "is", "lanka", "looking", "me", "my", "online", "of", "on", "or", "please", "price", "product", "products", "search", "shop", "show", "sri", "the", "to", "want", "with"]);
[
  "இலங்கை", "சிறந்த", "குறைந்த", "விலை", "பொருள்", "பொருட்கள்", "வாங்க", "வாங்கவும்", "ஆன்லைனில்", "எனக்கு", "தயவுசெய்து", "தேவை", "எங்கே", "கிடைக்கும்",
  "ශ්‍රී", "ලංකා", "භාණ්ඩ", "නිෂ්පාදන", "මිල", "මිලදී", "ගන්න", "අන්තර්ජාලයෙන්", "හොඳම", "අඩු", "මට", "කරුණාකර", "සොයන්න", "අවශ්‍ය", "සඳහා"
].forEach(word => SEARCH_STOP_WORDS.add(word));
function normalizeSearch(value) {
  return String(value || "").normalize("NFKD").toLowerCase()
    .replace(/[\u200c\u200d]/g, "").replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ").trim();
}
const SEARCH_SYNONYMS_NORMALIZED = new Map(
  Object.entries(SEARCH_SYNONYMS).map(([term, variants]) => [normalizeSearch(term), variants])
);
const SEARCH_STOP_WORDS_NORMALIZED = new Set([...SEARCH_STOP_WORDS].map(normalizeSearch));
function safeDescription(value) {
  return String(value || "").split(/<br\s*\/?\s*>|\n+|(?<=[.!?])\s+/i)
    .filter(part => !/\b(?:island[\s-]*wide|all\s+over\s+sri\s+lanka|across\s+sri\s+lanka)\b/i.test(part))
    .join(" ").replace(/\s{2,}/g, " ").trim();
}
function oneEditAway(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  return edits + ((i < a.length || j < b.length) ? 1 : 0) <= 1;
}
function tokenMatches(term, tokens, allowFuzzy = false) {
  const variants = [term, ...(SEARCH_SYNONYMS[term] || SEARCH_SYNONYMS_NORMALIZED.get(term) || [])];
  if (term.length > 4 && term.endsWith("s")) variants.push(term.slice(0, -1));
  for (const variant of variants) for (const token of tokens) {
    if (token === variant || (variant.length > 2 && token.startsWith(variant))) return true;
    if (allowFuzzy && variant.length >= 5 && token.length >= 5 && oneEditAway(variant, token)) return true;
  }
  return false;
}
function buildSearchIndex(items) {
  searchIndex.clear();
  items.forEach(p => {
    const name = normalizeSearch([p.name, p.name_si, p.name_ta].filter(Boolean).join(" "));
    const category = normalizeSearch(p.category);
    const subcategory = normalizeSearch(p.subcategory);
    const description = normalizeSearch([p.description, p.description_si, p.description_ta].map(safeDescription).filter(Boolean).join(" "));
    const rawId = normalizeSearch(p.id);
    const code = rawId.replace(/\s+/g, "");
    const all = [name, category, subcategory, description, rawId].filter(Boolean).join(" ");
    searchIndex.set(String(p.id), {
      name, category, subcategory, code, all,
      nameCompact: name.replace(/\s+/g, ""), categoryCompact: category.replace(/\s+/g, ""),
      nameTokens: new Set(name.split(" ").filter(Boolean)),
      categoryTokens: new Set(category.split(" ").filter(Boolean)),
      subcategoryTokens: new Set(subcategory.split(" ").filter(Boolean)),
      tokens: new Set(all.split(" ").filter(Boolean))
    });
  });
}
function scoreSearch(p, query, terms, allowFuzzy = false) {
  const index = searchIndex.get(String(p.id));
  if (!index || !query) return 0;
  const compact = query.replace(/\s+/g, "");
  if (index.code === compact) return 1400;
  // Every meaningful query term must match this product; partial multi-term results are excluded.
  if (!terms.length || !terms.every(term => tokenMatches(term, index.tokens, allowFuzzy))) return 0;
  let score = 0;
  if (compact.length >= 3 && index.code.includes(compact)) score += 1000;
  if (index.name === query) score += 1200;
  else if (index.name.startsWith(query)) score += 900;
  else if (index.name.includes(query)) score += 720;
  else if (compact.length >= 4 && index.nameCompact.includes(compact)) score += 600;
  if (index.category === query) score += 500;
  else if (index.category.includes(query)) score += 360;
  else if (index.subcategory.includes(query)) score += 420;
  const nameHits = terms.filter(term => tokenMatches(term, index.nameTokens, allowFuzzy)).length;
  const categoryHits = terms.filter(term => tokenMatches(term, index.categoryTokens, allowFuzzy)).length;
  const subcategoryHits = terms.filter(term => tokenMatches(term, index.subcategoryTokens, allowFuzzy)).length;
  const descriptionTokens = new Set(normalizeSearch([p.description, p.description_si, p.description_ta].map(safeDescription).filter(Boolean).join(" ")).split(" ").filter(Boolean));
  const descriptionHits = terms.filter(term => tokenMatches(term, descriptionTokens, allowFuzzy)).length;
  score += nameHits * 240 + subcategoryHits * 200 + categoryHits * 150 + descriptionHits * 30;
  score += 300;
  return score;
}
const waUrl = msg => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
const askMsg = p => "Hi Leopis, I would like real photos and more details for: " + p.name + " (Code " + p.id + "). Price: " + money(pr(p)) + (p.warranty ? " | " + p.warranty : "");
const productSlug = value => String(value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
const productUrl = p => new URL("/products/" + productSlug(p.name) + "--" + productSlug(p.id) + ".html", location.origin).href;
async function copyProductUrl(url) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(url);
  const ta = el("textarea", "", url); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.append(ta); ta.select();
  document.execCommand("copy"); ta.remove();
}
async function shareProduct(p) {
  const url = productUrl(p), data = {title: pname(p), text: pname(p) + " — " + money(pr(p)), url};
  try {
    if (navigator.share) await navigator.share(data);
    else { await copyProductUrl(url); alert(t("copied")); }
  } catch (e) {
    if (e && e.name !== "AbortError") {
      try { await copyProductUrl(url); alert(t("copied")); } catch (_) {}
    }
  }
}
function shareIconButton(label, onClick) {
  const button = el("button", "share-icon", "");
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.title = label;
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 16V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7h14v-7"/></svg>';
  button.onclick = onClick;
  return button;
}
function categoryPageUrl(category) {
  const link = [...document.querySelectorAll(".seo-category-links a")]
    .find(anchor => (anchor.childNodes[0]?.textContent || "").trim() === category);
  return new URL(link ? link.getAttribute("href") : "/categories/" + productSlug(category) + ".html", location.origin).href;
}
function updateCatalogShareButton() {
  const button = $("#shareCatalog"), label = $("#shareCatalogLabel");
  if (!button || !label) return;
  const category = $("#cat").value, selected = $("#subcat").value;
  button.disabled = !category;
  if (selected) {
    const subcategory = selected.split(" :: ")[1] || "";
    label.textContent = "Share subcategory";
    button.setAttribute("aria-label", "Share " + subcategory + " in " + category);
  } else {
    label.textContent = "Share category";
    button.setAttribute("aria-label", category ? "Share " + category + " catalogue" : "Choose a category to share its catalogue");
  }
  button.title = button.getAttribute("aria-label");
}
async function shareCatalog() {
  const category = $("#cat").value, selected = $("#subcat").value;
  if (!category) return;
  const subcategory = selected ? selected.split(" :: ")[1] : "";
  const url = categoryPageUrl(category) + (subcategory ? "#subcategory-" + productSlug(subcategory) : "");
  const title = subcategory ? subcategory + " — " + category : category + " in Sri Lanka";
  const text = "Browse " + (subcategory ? subcategory + " in " : "") + category + " products at Leopis Digital.";
  try {
    if (navigator.share) await navigator.share({title, text, url});
    else { await copyProductUrl(url); alert("Catalogue link copied"); }
  } catch (error) {
    if (error?.name !== "AbortError") {
      try { await copyProductUrl(url); alert("Catalogue link copied"); } catch (_) {}
    }
  }
}
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

/* ===== Leopis Special Promotions =====
   Offer products are the ones that carry oldPrice (market price) + discount in products_final.json.
   Prices come straight from the JSON: price = what the customer pays, oldPrice = crossed-out market price. */
const isFlash = p => p.oldPrice != null && p.oldPrice > p.price;
const pr = p => p.price;
let flashOnly = false, clearOnly = false, newOnly = false;
function priceEl(p, cls) {
  const d = el("div", cls, money(pr(p)));
  if (p.oldPrice) {
    d.append(" ", el("s", "was", money(p.oldPrice)), " ", el("span", "off", "🏷️ -" + (p.discount || Math.round((1 - p.price / p.oldPrice) * 100)) + "%"));
  }
  return d;
}

/* ===== Delivery fee: depends on how many DIFFERENT stores are in the cart =====
   1 store = 450 | 2 stores = 900 - 100 | 3 stores = 1350 - 300 | 4 stores = 1800 - 450 | 5 stores = 2250 - 800.
   Every product is assigned to Store 1–5; any missing or invalid value falls back to Store 5. */
const DELIVERY = { perMerchant: 450, discount: { 1: 0, 2: 100, 3: 300, 4: 450, 5: 800 }, otherIs: 5 };
const merchantNo = p => {
  const value = String(p.merchant || "").trim().toLowerCase();
  const match = /^(?:(?:merchant|store|shop)[\s:_-]*)?(\d+)$/.exec(value);
  const n = match ? Number(match[1]) : 0;
  return n >= 1 && n <= 5 ? n : DELIVERY.otherIs;
};
function deliveryFor(ids) {
  const set = new Set();
  ids.forEach(id => { const p = byId[id]; if (p) set.add(merchantNo(p)); });
  const n = set.size, fee = n * DELIVERY.perMerchant, off = DELIVERY.discount[n] || 0;
  return { merchants: [...set].sort(), n, fee, off, pay: fee - off };
}
const dcss = document.createElement("style");
dcss.textContent = ".dsum{border-top:1px dashed #c9cfdb;margin-top:.7rem;padding-top:.55rem;display:grid;gap:.3rem;font-size:.9rem}" +
  ".dsum .dl{display:flex;justify-content:space-between;gap:.6rem}.dsum .disc{color:#0b6b3a}.mtag{color:#666;font-size:.72rem;font-weight:600}";
document.head.append(dcss);

const CAT_STYLE = {
  "Pet Supplies": ["#F093FB", "#F5576C", "M4.5 9.5a2 2 0 100-4 2 2 0 000 4zm4-3a2 2 0 100-4 2 2 0 000 4zm7 0a2 2 0 100-4 2 2 0 000 4zm4 3a2 2 0 100-4 2 2 0 000 4zM12 10c-3 0-6 3.5-6 6 0 1.7 1.3 3 3 3 1.2 0 2-.5 3-.5s1.8.5 3 .5c1.7 0 3-1.3 3-3 0-2.5-3-6-6-6z"],
  "Jewellery": ["#FBD786", "#C6426E", "M12 2l3 5-3 15-3-15 3-5zM6 3l-4 5 10 14L6 3zm12 0l4 5-10 14L18 3z"],
  "Groceries & Herbal": ["#56AB2F", "#A8E063", "M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20c11 0 14-8 14-18-2.5 3-5.5 4-5 6z"],
  "Phone Accessories": ["#8E2DE2", "#4A00E0", "M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm-5 21a1 1 0 110-2 1 1 0 010 2zm5-4H7V4h10v14z"],
  "Clothing & Footwear": ["#EE9CA7", "#FFDDE1", "M16 4l-2 2h-4L8 4 2 7l2 4 2-1v10h12V10l2 1 2-4-6-3z"],
  "Health & Beauty": ["#FF9A9E", "#F6416C", "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"],
  "Home & Storage": ["#667EEA", "#4A3F9A", "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"],
  "Cleaning": ["#4FACFE", "#00C6FB", "M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v2h2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V9h2V7c0-1.1-.9-2-2-2zm-6 12c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"],
  "Electronics & Gadgets": ["#43E97B", "#38F9D7", "M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"],
  "Home Appliances": ["#FA709A", "#FEE140", "M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z"],
  "Kitchen & Dining": ["#F6D365", "#FDA085", "M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"],
  "Eyewear": ["#A18CD1", "#FBC2EB", "M3 14c0 2.21 1.79 4 4 4s4-1.79 4-4c0-1.13-.47-2.15-1.22-2.88L10.7 9h2.6l.92 2.12C13.47 11.85 13 12.87 13 14c0 2.21 1.79 4 4 4s4-1.79 4-4-1.79-4-4-4H8c-2.21 0-4 1.79-4 4zm4 0c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm10 0c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z"],
  "Kids & Toys": ["#FAD961", "#F76B1C", "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"],
  "Bags & Accessories": ["#30CFD0", "#330867", "M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2z"],
  "Audio & Smartwatches": ["#5B86E5", "#36D1DC", "M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z"],
  "Chargers & Cables": ["#F7971E", "#FFD200", "M16 9v4.66l-3.5 3.51V19h-1v-1.83L8 13.65V9h8m0-6h-1v4h-2V3h-2v4H9V3H8v4h-.01C6.9 6.99 6 7.89 6 8.98v5.52L9.5 18v3h5v-3l3.5-3.49V9c0-1.1-.9-2-2-2V3z"],
  "Lighting & Solar": ["#FDC830", "#F37335", "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"],
  "Tools & Hardware": ["#485563", "#29323C", "M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"],
  "Car & Bike": ["#CB356B", "#BD3F32", "M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"],
  "Party & Stationery": ["#FF758C", "#FF7EB3", "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"],
  "Fashion & Travel": ["#00B4DB", "#0083B0", "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"],
  "Fitness & Sports": ["#11998E", "#38EF7D", "M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"],
  "Bathroom & Laundry": ["#2193B0", "#6DD5ED", "M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"]
};

function placeholder(p) {
  const [c1, c2, icon] = CAT_STYLE[p.category] || ["#6366F1", "#8B5CF6", "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"];
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const lines = [""];
  p.name.split(" ").forEach(w => {
    const cur = lines[lines.length - 1], next = (cur + " " + w).trim();
    if (next.length > 22 && lines.length < 2 && cur) lines.push(w); else lines[lines.length - 1] = next;
  });
  if (lines[lines.length - 1].length > 24) lines[lines.length - 1] = lines[lines.length - 1].slice(0, 23) + "…";
  const y0 = lines.length === 1 ? 508 : 490;
  const text = lines.map((l, i) => '<text x="300" y="' + (y0 + i * 36) + '" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="28" font-weight="700" fill="#fff" text-anchor="middle">' + esc(l) + "</text>").join("");
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>' +
    '<rect width="600" height="600" fill="url(#g)"/><circle cx="90" cy="90" r="170" fill="#fff" fill-opacity=".08"/><circle cx="540" cy="470" r="200" fill="#fff" fill-opacity=".06"/>' +
    '<g transform="translate(300 230)"><circle r="105" fill="#fff" fill-opacity=".18"/><circle r="105" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><g transform="translate(-54 -54) scale(4.5)"><path d="' + icon + '" fill="#fff" fill-opacity=".96"/></g></g>' +
    '<rect width="600" height="600" fill="url(#s)"/>' + text +
    '<text x="300" y="568" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="14" font-weight="700" fill="#fff" fill-opacity=".8" text-anchor="middle" letter-spacing="4">LEOPIS</text></svg>';
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const css = document.createElement("style");
css.textContent = ".card .img,.card h3{cursor:pointer}.card h3{min-height:2.7em}.card .add{width:100%}" +
  ".product-detail-link{color:inherit;text-decoration:none}.product-detail-link img{display:block;width:100%;height:100%;object-fit:cover}.card h3 .product-detail-link:hover{text-decoration:underline}" +
  ".wa-link{display:block;text-align:center;font-size:.76rem;font-weight:600;color:#128c4a;text-decoration:none;padding:.45rem 0 0;line-height:1.3}" +
  "#detailDlg .dhead h2{font-size:1.05rem}#detailDlg .pd{flex:1;overflow:auto;padding:0 1rem 1rem;display:grid;gap:.7rem;align-content:start}" +
  ".pd-img{aspect-ratio:1;border-radius:14px;overflow:hidden;background:#eef1f6}.pd-img img{width:100%;height:100%;object-fit:cover}" +
  ".card small.code{font-size:.7rem;word-break:break-all;color:#333;user-select:all}.was{color:#888;font-weight:500;font-size:.8em}.off{white-space:nowrap;display:inline-block;margin-top:.2rem;background:#b54708;color:#fff;border-radius:5px;padding:.05rem .35rem;font-size:.72rem;font-weight:800}" +
  "#flash{max-width:1320px;margin:.7rem auto .4rem;padding:.9rem clamp(1rem,4vw,4rem);border-radius:18px;color:var(--text);background:#fff;border:1px solid var(--line-soft);display:block}#flash h2{margin:0;font-size:1.3rem;color:var(--ink)}#flash p{margin:.2rem 0 0;font-size:.85rem;color:var(--muted)}" +
  "#flash button{min-height:44px;border:0;border-radius:12px;padding:.6rem 1rem;font-weight:800;cursor:pointer;background:var(--orange);color:#241306}" +
  ".wty{font-size:.78rem;font-weight:700;color:#0b6b3a;background:#e8f7ee;border-radius:6px;padding:.25rem .5rem;margin:.2rem 0;display:inline-block}.pd-desc{white-space:pre-line}" +
  ".pd-price{font-size:1.5rem;font-weight:800;color:var(--red)}.pd-desc{margin:0;line-height:1.6}" +
  ".wa-big{display:block;text-align:center;text-decoration:none;padding:.85rem;border-radius:10px;background:var(--wa);color:#06220f;font-weight:800}";
document.head.append(css);

/* ===== புதுப்பிக்கப்பட்டது: image element ===== */
const packs = {};
const loadPack = n => packs[n] || (packs[n] = fetch("imgpack_" + String(n).padStart(2, "0") + ".json").then(r => r.json()).catch(() => ({})));
function imgEl(p) {
  const i = new Image();
  i.loading = "lazy";
  i.alt = p.name;
  i.referrerPolicy = "no-referrer";           // hotlink protection-க்கு உதவும்
  i.onerror = () => { i.onerror = null; i.src = placeholder(p); };
  const src = (p.image || "").trim();
  if (p.pack) {
    i.src = placeholder(p);                   // pack load ஆகும் வரை placeholder
    loadPack(p.pack).then(m => { if (m[p.id]) { i.onerror = () => { i.onerror = null; i.src = placeholder(p); }; i.src = m[p.id]; } });
  } else if (src.startsWith("http")) {
    i.src = src;                              // fetch_images.py-யிலிருந்து web URL
  } else if (CONFIG.realPhotos && src) {
    i.src = src;                              // local /images/CODE.jpg
  } else {
    i.src = placeholder(p);                   // SVG fallback
  }
  return i;
}

function openDetail(p) {
  let d = $("#detailDlg");
  if (!d) { d = document.createElement("dialog"); d.id = "detailDlg"; document.body.append(d); d.addEventListener("click", e => { if (e.target === d) d.close(); }); }
  d.replaceChildren();
  const head = el("div", "dhead"), close = el("button", "", "✕");
  close.setAttribute("aria-label", "Close"); close.onclick = () => d.close();
  head.append(el("h2", "", pname(p)), shareIconButton(t("share"), () => shareProduct(p)), close);
  const body = el("div", "pd"), im = el("div", "pd-img"), mainPhoto = imgEl(p); im.append(mainPhoto);
  const shots = el("div", "pd-shots"); shots.style.cssText = "display:flex;gap:8px;overflow:auto;margin:10px 0";
  [...new Set([p.image, ...(p.images || [])].filter(Boolean))].slice(1).forEach((src, i) => { const b = el("button", ""); b.type = "button"; b.setAttribute("aria-label", "Show product photo " + (i + 2)); b.style.cssText = "border:1px solid #ddd;border-radius:8px;padding:2px;background:white;flex:0 0 64px;height:64px"; const thumb = new Image(); thumb.src = src; thumb.alt = "Product photo " + (i + 2); thumb.style.cssText = "width:100%;height:100%;object-fit:contain"; thumb.onerror = () => b.remove(); b.append(thumb); b.onclick = () => { mainPhoto.src = src; }; shots.append(b); });
  const add = el("button", "add", t("add")); add.onclick = () => { addToCart(p.id); d.close(); };
  const buy = el("button", "buy-now", t("buyNow")); buy.onclick = () => buyNow(p.id);
  const share = shareIconButton(t("share"), () => shareProduct(p));
  const wa = el("a", "wa-big", "💬 " + t("wa")); wa.href = waUrl(askMsg(p)); wa.target = "_blank"; wa.rel = "noopener";
  const gl = el("a", "wa-link", "🔍 " + (lang === "ta" ? "Google படங்கள் (உறுதி செய்யப்படாதவை)" : lang === "si" ? "Google images (not verified)" : "Google Images (not verified)")); gl.href = "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(p.name); gl.target = "_blank"; gl.rel = "noopener";
  body.append(im, shots, el("small", "", t("code") + ": " + p.id + " · " + p.category), priceEl(p, "pd-price"),
    ...(p.warranty ? [el("div", "wty", "🛡️ " + p.warranty)] : []),
    el("p", "pd-desc", safeDescription(p.description) || t("descriptionPending")), add, buy, share, wa, gl, el("p", "note", t("sample")), el("p", "note", t("cod")));
  d.append(head, body); d.showModal();
}

function populateDistrictOptions() {
  const select = $("#cDistrict");
  if (!select) return;
  const previous = select.value;
  select.replaceChildren(new Option(t("selectDistrict"), ""));
  DISTRICTS.forEach(district => select.add(new Option(district, district)));
  select.value = DISTRICTS.includes(previous) ? previous : "";
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(n => n.textContent = t(n.dataset.t));
  document.querySelectorAll("[data-ph]").forEach(n => n.placeholder = t(n.dataset.ph));
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  const cat = $("#cat"), cur = cat.value;
  cat.replaceChildren(new Option(t("all"), ""));
  [...new Set(products.map(p => p.category))].sort().forEach(c => cat.add(new Option(c, c)));
  cat.value = cur;
  const sort = $("#sort"), sortValue = sort.value || "0";
  sort.replaceChildren(new Option(t("s0"), "0"), new Option(t("s1"), "1"), new Option(t("s2"), "2"), new Option(t("s3"), "3"));
  sort.value = sortValue;
  populateDistrictOptions();
  const storeFilter = $("#storeFilter"), storeValue = storeFilter.value;
  storeFilter.replaceChildren(new Option(t("allStores"), ""));
  [1, 2, 3, 4, 5].forEach(n => storeFilter.add(new Option(t("store") + " " + n, String(n))));
  storeFilter.value = storeValue;
  const warranty = $("#warrantyFilter"), warrantyValue = warranty.value;
  warranty.replaceChildren(new Option(t("anyWarranty"), ""), new Option(t("withWarranty"), "listed"), new Option(t("noWarranty"), "none"), new Option(t("noWarrantyInfo"), "missing"));
  warranty.value = warrantyValue;
  populateSubcategoryOptions();
  buildCatNav(); render(); renderCart(); buildRows(); updatePaymentNote(); updateProvinceField(); updateCheckoutStep(checkoutStep);
}

function subcategoryKey(product) { return product.category + " :: " + (product.subcategory || "Other"); }
function populateSubcategoryOptions() {
  const select = $("#subcat"); if (!select) return;
  const previous = select.value, category = $("#cat").value;
  select.replaceChildren(new Option(t("allSubcategories"), ""));
  const scoped = products.filter(p => !category || p.category === category);
  const keys = [...new Set(scoped.map(subcategoryKey))].sort((a, b) => a.localeCompare(b));
  keys.forEach(key => {
    const [cat, sub] = key.split(" :: ");
    select.add(new Option(category ? sub : cat + " · " + sub, key));
  });
  select.value = keys.includes(previous) ? previous : "";
  updateCatalogShareButton();
}

function buildCatNav() {
  const nav = $("#catNav"); if (!nav) return;
  nav.replaceChildren();
  const mk = (label, val) => { const b = el("button", $("#cat").value === val ? "on" : "", label); b.onclick = () => goCat(val); nav.append(b); };
  mk(t("all"), "");
  [...new Set(products.map(p => p.category))].sort().forEach(c => mk(c, c));
}
function goCat(val) {
  clearOnly = false; flashOnly = false; newOnly = false;
  if (val === "New Arrivals") { newOnly = true; $("#cat").value = ""; $("#q").value = ""; $("#sort").value = "3"; }
  else if (val === "Trending") { flashOnly = true; $("#cat").value = ""; $("#q").value = ""; }
  else { $("#cat").value = val; $("#q").value = ""; $("#sort").value = "0"; }
  $("#subcat").value = ""; $("#storeFilter").value = ""; $("#warrantyFilter").value = "";
  populateSubcategoryOptions(); filter(); buildCatNav(); $("#shop").scrollIntoView({behavior: "smooth"});
}

function warrantyStatus(product) {
  const value = String(product.warranty || "").trim();
  if (!value) return "missing";
  if (/^no\s+warranty$/i.test(value)) return "none";
  return "listed";
}
function createdTime(product) {
  const value = Date.parse(product.addedAt || product.createdAt || "");
  return Number.isFinite(value) ? value : 0;
}
function hashForDay(value, day) {
  let h = 2166136261;
  const text = day + "|" + String(value);
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function homeOrder(items) {
  const pinned = items.filter(p => p.pinned).sort((a, b) => (a.pinOrder || 0) - (b.pinOrder || 0));
  const pinIds = new Set(pinned.map(p => String(p.id)));
  items = items.filter(p => !pinIds.has(String(p.id)));
  const recent = items.filter(p => newProductIds.has(String(p.id)))
    .sort((a, b) => createdTime(b) - createdTime(a) || (catalogPosition.get(String(a.id)) ?? 0) - (catalogPosition.get(String(b.id)) ?? 0));
  const freshIds = new Set(recent.map(p => String(p.id)));
  const day = new Date().toISOString().slice(0, 10);
  const rest = items.filter(p => !freshIds.has(String(p.id))).sort((a, b) => hashForDay(a.id, day) - hashForDay(b.id, day));
  const hot = rest.filter(p => p.trending), cold = rest.filter(p => !p.trending);
  return [...pinned, ...recent, ...hot, ...cold];
}

function filter() {
  const rawTerms = normalizeSearch($("#q").value).split(" ").filter(Boolean);
  const terms = rawTerms.filter(term => !SEARCH_STOP_WORDS_NORMALIZED.has(term));
  const q = terms.join(" ");
  const c = $("#cat").value, sub = $("#subcat").value, merchant = $("#storeFilter").value, warranty = $("#warrantyFilter").value, s = $("#sort").value;
  const [subCategory, subName] = sub ? sub.split(" :: ") : ["", ""];
  const matches = products.filter(p => (!c || p.category === c) && (!sub || (p.category === subCategory && (p.subcategory || "Other") === subName)) && (!merchant || String(merchantNo(p)) === merchant) && (!warranty || warrantyStatus(p) === warranty) && (!flashOnly || isFlash(p)) && (!newOnly || newProductIds.has(String(p.id))) && (!clearOnly || p.oldPrice));
  if (q) {
    let ranked = matches.map(product => ({product, score: scoreSearch(product, q, terms)})).filter(x => x.score > 0);
    if (!ranked.length && terms.length === 1 && terms[0].length >= 5) ranked = matches.map(product => ({product, score: scoreSearch(product, q, terms, true)})).filter(x => x.score > 0);
    if (s === "1") ranked.sort((a, b) => pr(a.product) - pr(b.product) || b.score - a.score);
    else if (s === "2") ranked.sort((a, b) => pr(b.product) - pr(a.product) || b.score - a.score);
    else ranked.sort((a, b) => b.score - a.score || createdTime(b.product) - createdTime(a.product));
    view = ranked.map(x => x.product);
  } else {
    view = (s === "3" ? matches.slice().sort((a, b) => createdTime(b) - createdTime(a) || (catalogPosition.get(String(a.id)) ?? 0) - (catalogPosition.get(String(b.id)) ?? 0)) : homeOrder(matches));
    if (s === "1") view.sort((a, b) => pr(a) - pr(b));
    if (s === "2") view.sort((a, b) => pr(b) - pr(a));
  }
  page = 1; render();
}

function render() {
  const grid = $("#grid"), start = (page - 1) * CONFIG.perPage;
  grid.replaceChildren();
  $("#count").textContent = view.length.toLocaleString("en-US") + " " + t("items");
  if (!view.length) { grid.append(el("p", "empty", t("none"))); $("#pager").replaceChildren(); return; }
  view.slice(start, start + CONFIG.perPage).forEach(p => {
    const card = el("article", "card"), img = el("div", "img");
    const detailLink = el("a", "product-detail-link"), productHref = productUrl(p);
    detailLink.href = productHref;
    detailLink.setAttribute("aria-label", "View " + pname(p) + " details");
    detailLink.append(imgEl(p));
    img.append(detailLink);
    const info = el("div", "info"), title = el("h3", "");
    const titleLink = el("a", "product-detail-link", pname(p)); titleLink.href = productHref;
    title.append(titleLink);
    const add = el("button", "add", t("add")); add.onclick = () => addToCart(p.id);
    const buy = el("button", "buy-now", t("buyNow")); buy.onclick = () => buyNow(p.id);
    const wa = el("a", "wa-link", "💬 " + t("wa")); wa.href = waUrl(askMsg(p)); wa.target = "_blank"; wa.rel = "noopener";
    info.append(title, el("small", "code", t("code") + ": " + p.id), el("small", "product-taxonomy", p.category + " · " + (p.subcategory || "Other")), priceEl(p, "price"));
    if (p.warranty) info.append(el("div", "wty", "🛡️ " + p.warranty));
  info.append(add, buy, wa);
  img.append(shareIconButton(t("share"), () => shareProduct(p)));
  card.append(img, info); grid.append(card);
  });
  renderPager();
}

function renderPager() {
  const pages = Math.ceil(view.length / CONFIG.perPage), nav = $("#pager");
  nav.replaceChildren();
  if (pages < 2) return;
  const btn = (label, p, on, dis) => { const b = el("button", on ? "on" : "", label); b.disabled = !!dis; b.onclick = () => { page = p; render(); scrollTo({top: 0}); }; nav.append(b); };
  btn(t("prev"), page - 1, false, page === 1);
  const set = new Set([1, pages, page - 1, page, page + 1]);
  let last = 0;
  [...set].filter(n => n >= 1 && n <= pages).sort((a, b) => a - b).forEach(n => {
    if (n - last > 1) nav.append(el("span", "", "…"));
    btn(n, n, n === page); last = n;
  });
  btn(t("next"), page + 1, false, page === pages);
}

function saveCart() {
  const payload = cartSnapshot(cart);
  try { localStorage.setItem("cart", payload); } catch (e) {}
  try { sessionStorage.setItem("leopis_cart", payload); } catch (e) {}
  try { document.cookie = "leopis_cart=" + encodeURIComponent(payload) + "; Max-Age=2592000; Path=/; SameSite=Lax"; } catch (e) {}
}
saveCart();
window.addEventListener("pagehide", saveCart);
window.addEventListener("beforeunload", saveCart);
function showCartDialog(focusCheckout = false) {
  const dlg = $("#cartDlg");
  if (!dlg.open) dlg.showModal();
  if (focusCheckout) requestAnimationFrame(() => { $("#checkout").scrollIntoView({behavior:"smooth", block:"start"}); $("#cName").focus({preventScroll:true}); });
}
function addToCart(id) {
  if (!byId[id]) return;
  cart[id] = (cart[id] || 0) + 1;
  saveCart(); renderCart();
}
function buyNow(id) {
  addToCart(id);
  const detail = $("#detailDlg");
  if (detail && detail.open) detail.close();
  showCartDialog(true);
}
function renderCart() {
  const box = $("#cartItems"); box.replaceChildren();
  // applyLang() runs once before the asynchronous catalog request resolves.
  // Keep the persisted cart intact until product IDs can be checked against byId.
  if (!products.length && Object.keys(cart).length) {
    $("#cartCount").textContent = Object.values(cart).reduce((sum, qty) => sum + Number(qty || 0), 0);
    $("#checkout").hidden = true;
    document.querySelector("#cartDlg .total").hidden = true;
    $("#cartToast").hidden = true;
    return;
  }
  let sub = 0, count = 0, validIds = [];
  Object.keys(cart).forEach(id => { if (!byId[id]) delete cart[id]; });
  Object.entries(cart).forEach(([id, qty]) => {
    const p = byId[id]; if (!p) return;
    validIds.push(id);
    sub += pr(p) * qty; count += qty;
    const row = el("div", "row"), photo = imgEl(p), details = el("div", "cart-product"), controls = el("div", "cart-controls"), q = el("div", "qty");
    photo.className = "cart-thumb"; photo.alt = pname(p);
    details.append(el("strong", "", pname(p)), el("small", "cart-code", t("code") + ": " + p.id), el("b", "", money(pr(p) * qty)));
    const minus = el("button", "", "−"), plus = el("button", "", "+");
    minus.type = plus.type = "button";
    minus.setAttribute("aria-label", "Decrease quantity of " + pname(p));
    plus.setAttribute("aria-label", "Increase quantity of " + pname(p));
    minus.onclick = () => { cart[id]--; if (cart[id] < 1) delete cart[id]; saveCart(); renderCart(); };
    plus.onclick = () => addToCart(id);
    q.append(minus, el("span", "", qty), plus);
    const rm = el("button", "rm", t("remove")); rm.type = "button"; rm.onclick = () => { delete cart[id]; saveCart(); renderCart(); };
    controls.append(q, rm); row.append(photo, details, controls); box.append(row);
  });
  if (!count) box.append(el("p", "empty", t("empty")));
  const dl = deliveryFor(validIds);
  if (count) {
    const sum = el("div", "dsum");
    const line = (a, b, cls) => { const r = el("div", "dl" + (cls ? " " + cls : "")); r.append(el("span", "", a), el("b", "", b)); sum.append(r); };
    line(t("sub"), money(sub));
    line(t("deliveryFee"), money(dl.fee));
    if (dl.off) line(t("ddisc"), "− " + money(dl.off), "disc");
    box.append(sum);
  }
  renderReviewSummary(validIds, sub, dl);
  $("#checkout").hidden = !count;
  document.querySelector("#cartDlg .total").hidden = !count;
  $("#cartTotal").textContent = money(sub + dl.pay);
  $("#cartCount").textContent = count;
  $("#order").disabled = !count || orderOpening;
  const toast = $("#cartToast");
  if (toast) {
    toast.hidden = !count;
    $("#toastCount").textContent = count + " " + t("items");
    $("#toastTotal").textContent = money(sub + dl.pay);
  }
}

let checkoutStep = 0, orderOpening = false;
function setFieldError(id, message) {
  const field = $("#" + id), error = $("#" + id + "Error");
  if (error) error.textContent = message || "";
  if (field) { if (message) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid"); }
}
function clearCheckoutErrors() { ["cName","cPhone","cAltPhone","cAddr","cCity","cDistrict"].forEach(id => setFieldError(id, "")); }
function normalizeLKMobile(value) {
  const raw = String(value || "").trim();
  if (!raw || !/^[+\d\s().-]+$/.test(raw) || (raw.includes("+") && (!raw.startsWith("+") || raw.indexOf("+") !== raw.lastIndexOf("+")))) return "";
  const digits = raw.replace(/\D/g, "");
  if (/^07\d{8}$/.test(digits)) return "94" + digits.slice(1);
  if (/^7\d{8}$/.test(digits)) return "94" + digits;
  if (/^947\d{8}$/.test(digits)) return digits;
  if (/^00947\d{8}$/.test(digits)) return digits.slice(2);
  return "";
}
function updateProvinceField() {
  const field = $("#cProvince"), district = $("#cDistrict")?.value;
  if (!field) return;
  field.value = DISTRICT_PROVINCES[district] || "";
  field.placeholder = t("provincePlaceholder");
}
function updateCheckoutStep(index, moveFocus = false) {
  checkoutStep = Math.max(0, Math.min(2, index));
  document.querySelectorAll(".checkout-step").forEach((panel, i) => { panel.hidden = i !== checkoutStep; });
  document.querySelectorAll("#checkoutProgress li").forEach((item, i) => {
    if (i === checkoutStep) item.setAttribute("aria-current", "step"); else item.removeAttribute("aria-current");
    item.classList.toggle("is-complete", i < checkoutStep);
  });
  $("#checkoutBack").hidden = checkoutStep === 0;
  $("#checkoutNext").hidden = checkoutStep === 2;
  $("#order").hidden = checkoutStep !== 2;
  if (moveFocus) {
    $("#checkout").scrollTop = 0;
    const target = document.querySelector(`.checkout-step[data-checkout-step="${checkoutStep}"] input:not([readonly]), .checkout-step[data-checkout-step="${checkoutStep}"] textarea, .checkout-step[data-checkout-step="${checkoutStep}"] select`);
    (target || document.querySelector(`.checkout-step[data-checkout-step="${checkoutStep}"] h3`))?.focus();
  }
}
function validateCheckoutStep(step) {
  clearCheckoutErrors();
  const fail = (id, message) => { setFieldError(id, message); $("#" + id)?.focus(); return false; };
  if (step === 0) {
    if (!$("#cName").value.trim()) return fail("cName", t("requiredError"));
    if (!normalizeLKMobile($("#cPhone").value)) return fail("cPhone", t("phoneError"));
    const alt = $("#cAltPhone").value.trim();
    if (alt && !normalizeLKMobile(alt)) return fail("cAltPhone", t("altPhoneError"));
  }
  if (step === 1) {
    if (!$("#cAddr").value.trim()) return fail("cAddr", t("requiredError"));
    if (!$("#cCity").value.trim()) return fail("cCity", t("requiredError"));
    if (!$("#cDistrict").value) return fail("cDistrict", t("requiredError"));
  }
  return true;
}
function setCheckoutStatus(message, kind = "info") {
  const status = $("#checkoutStatus"); if (!status) return;
  status.hidden = !message; status.textContent = message || ""; status.className = "checkout-status " + kind;
}
function renderReviewSummary(ids, subtotal, delivery) {
  const box = $("#reviewSummary"), totals = $("#reviewTotals");
  if (!box || !totals) return;
  box.replaceChildren(); totals.replaceChildren();
  ids.forEach(id => {
    const p = byId[id], qty = Number(cart[id]); if (!p) return;
    const row = el("div", "review-line"), photo = imgEl(p), details = el("div", "review-product"), amounts = el("div", "review-amounts");
    photo.className = "review-thumb"; photo.alt = pname(p);
    details.append(el("strong", "", pname(p)), el("small", "", t("code") + ": " + p.id), el("small", "", t("qty") + ": " + qty + " · " + t("unit") + ": " + money(pr(p))));
    amounts.append(el("b", "", money(pr(p) * qty)));
    row.append(photo, details, amounts); box.append(row);
  });
  const line = (label, value, cls = "") => { const row = el("div", "review-total-line " + cls); row.append(el("span", "", label), el("b", "", value)); totals.append(row); };
  line(t("itemsSubtotal"), money(subtotal));
  line(t("deliveryFee"), money(delivery.fee));
  if (delivery.off) line(t("ddisc"), "− " + money(delivery.off), "is-discount");
  line(t("finalTotal"), money(subtotal + delivery.pay), "is-total");
}
function updatePaymentNote() {
  const note = $("#paymentNote"), method = $("#paymentMethod");
  if (note && method) note.textContent = method.value === "bank" ? t("bankNote") : t("cod");
}

function sendOrder() {
  if (orderOpening) return;
  for (const step of [0, 1]) if (!validateCheckoutStep(step)) { updateCheckoutStep(step, true); return; }
  const name = $("#cName").value.trim(), phone = "+" + normalizeLKMobile($("#cPhone").value);
  const altInput = $("#cAltPhone").value.trim(), alternate = altInput ? "+" + normalizeLKMobile(altInput) : "";
  const house = $("#cHouse").value.trim(), street = $("#cAddr").value.trim(), city = $("#cCity").value.trim();
  const addr = [house, street, city].filter(Boolean).join(", ");
  const district = $("#cDistrict").value, province = DISTRICT_PROVINCES[district] || "", notes = $("#cNotes").value.trim();
  const ids = Object.keys(cart).filter(id => byId[id] && Number(cart[id]) > 0);
  if (!ids.length) { alert(t("emptyOrder")); return; }
  const copy = ORDER_COPY[lang] || ORDER_COPY.en;
  let sub = 0;
  const lines = ids.map((id, i) => {
    const p = byId[id], qty = Number(cart[id]); sub += pr(p) * qty;
    return (i + 1) + ") " + p.name + " [" + p.id + "] — " + copy.qty + ": " + qty + " | " + copy.unit + ": " + money(pr(p)) + " | " + copy.lineTotal + ": " + money(pr(p) * qty);
  });
  const dl = deliveryFor(ids);
  if (dl.n < 1 || dl.n > 5) { alert("We could not calculate the delivery fee. Please contact Leopis on WhatsApp."); return; }
  const method = $("#paymentMethod").value;
  const paymentLine = method === "bank" ? copy.bank : t("codOption");
  const msg = [copy.head, copy.status, "", copy.name + ": " + name, copy.phone + ": " + phone, ...(alternate ? [copy.alternate + ": " + alternate] : []), copy.address + ": " + addr, copy.district + ": " + district, copy.province + ": " + province,
    copy.payment + ": " + paymentLine, ...(notes ? [copy.notes + ": " + notes] : []), "", copy.details + ":", ...lines, "",
    copy.subtotal + ": " + money(sub), copy.delivery + ": " + money(dl.fee), ...(dl.off ? [copy.discount + ": -" + money(dl.off)] : []), copy.total + ": " + money(sub + dl.pay)].join("\n");
  let opened = null;
  try { opened = window.open(waUrl(msg), "_blank"); } catch (e) {}
  if (!opened) { setCheckoutStatus(t("popupBlocked"), "is-error"); return; }
  try { opened.opener = null; } catch (e) {}
  orderOpening = true; $("#order").disabled = true; $("#order").setAttribute("aria-busy", "true");
  $("#order").textContent = t("openingWhatsApp"); setCheckoutStatus(t("whatsappOpened"), "is-success");
  setTimeout(() => { orderOpening = false; $("#order").disabled = !Object.keys(cart).length; $("#order").removeAttribute("aria-busy"); $("#order").textContent = t("whatsappRequest"); }, 2500);
}

const SUPABASE_URL = "https://efnpwdugjmjzqdkgdawa.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmbnB3ZHVnam1qenFka2dkYXdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1MDMzODQsImV4cCI6MjExMTA3OTM4NH0.5eA1PMXmaiFh5ZxfxAxI16bcPfn2-I1yaw5EUQyJjAI";
// Loads products from Supabase (what the admin panel edits). Falls back to products_final.json if Supabase is empty or unreachable.
const fixImg=u=>{u=(u||"").trim();const m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=|thumbnail\?(?:[^#]*&)?id=)([\w-]{20,})/);return m?"https://drive.google.com/thumbnail?id="+m[1]+"&sz=w1000":u};
const versionPhoto=(u,v)=>{if(!u||!v)return u;try{const x=new URL(u,location.href);x.searchParams.set("photo_v",String(Date.parse(v)||v));return x.href}catch{return u}};
const taxonomyMapPromise = fetch("product-taxonomy.json?v=20261206", {cache:"no-store"})
  .then(r => r.ok ? r.json() : {}).catch(() => ({}));
function resolveMerchant(value, product, fallback) {
  if (value != null && String(value).trim()) return String(value).trim();
  if (fallback != null && String(fallback).trim()) return String(fallback).trim();
  const code = String(product.code || product.id || "").trim().toUpperCase();
  if (code === "1630" || code === "1639") return "4";
  if (/^100\d{3,}$/.test(code)) return "1";
  if (code.startsWith("P0") || /^PO\d/.test(code)) return "2";
  const source = [product.image, ...(Array.isArray(product.images) ? product.images : [])].join(" ").toLowerCase();
  if (/fochant|forchant/.test(source) || /checking\s*warranty/i.test(String(product.warranty || ""))) return "3";
  return "5";
}
async function loadProducts() {
  try {
    const rows = [];
    for (let from = 0; from < 20000; from += 1000) {
      const r = await fetch(SUPABASE_URL + "/rest/v1/products?select=id,code,name,name_si,name_ta,description,description_si,description_ta,category,subcategory,merchant,price,market_price,discount_percent,warranty,image,images,featured,active,sort_order,created_at,updated_at,badge,added_at,pinned,pin_order,trending,new_arrival&active=eq.true&order=sort_order.asc,id.asc&limit=1000&offset=" + from, {
        headers: {apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY}, cache: "no-store"
      });
      if (!r.ok) throw new Error("Supabase " + r.status);
      const part = await r.json();
      rows.push(...part);
      if (part.length < 1000) break;
    }
    if (!rows.length) throw new Error("Supabase empty");
    window.__src = "Supabase OK - " + rows.length + " products";
    const taxonomyMap = await taxonomyMapPromise;
    const newestIds = new Set(rows.slice().sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 12).map(x => String(x.code || x.id)));
    return rows.map(x => {
      const taxonomy = taxonomyMap[String(x.code || x.id).trim().toUpperCase()] || {};
      const p = {id: x.code || String(x.id), dbId: Number(x.id) || 0, name: x.name, name_si: x.name_si, name_ta: x.name_ta, description_si: x.description_si, description_ta: x.description_ta, category: taxonomy.category || x.category, price: Number(x.price), image: versionPhoto(fixImg(x.image || (x.images && x.images[0]) || ""), x.updated_at || x.created_at), images: Array.isArray(x.images) ? [...new Set(x.images.map(u => versionPhoto(fixImg(u), x.updated_at || x.created_at)).filter(Boolean))] : [], updatedAt: x.updated_at || x.created_at, createdAt: x.created_at,
        description: x.description, subcategory: taxonomy.subcategory || x.subcategory, warranty: x.warranty, badge: x.badge,
        merchant: resolveMerchant(x.merchant, {code: x.code || x.id, name: x.name, warranty: x.warranty, image: x.image, images: x.images}, taxonomy.merchant), addedAt: x.added_at || x.updated_at || x.created_at,
        oldPrice: x.market_price == null ? null : Number(x.market_price), discount: x.market_price == null ? null : Number(x.discount_percent),
        base: x.cost == null ? null : Number(x.cost),
        pinned: x.pinned ? true : null, pinOrder: x.pin_order || 0, trending: x.trending ? true : null, newArrival: (x.new_arrival || newestIds.has(String(x.code || x.id))) ? true : null};
      Object.keys(p).forEach(k => (p[k] === null || p[k] === undefined) && delete p[k]);
      return p;
    }).filter(p => !EXCLUDED_PRODUCT_IDS.has(String(p.id).toUpperCase()));
  } catch (e) {
    console.warn("Using products_final.json:", e.message);
    window.__src = "OLD JSON (Supabase failed: " + e.message + ")";
    return Promise.all([
      fetch("products_final.json?v=" + Date.now(), {cache: "no-store"}).then(r => r.json()),
      taxonomyMapPromise
    ]).then(([rows, taxonomyMap]) => rows.filter(p => !EXCLUDED_PRODUCT_IDS.has(String(p.id).toUpperCase())).map(p => {
      const taxonomy = taxonomyMap[String(p.id).trim().toUpperCase()] || {};
      return {...p, merchant: resolveMerchant(p.merchant, p, taxonomy.merchant)};
    }));
  }
}

loadProducts().then(data => {
  catalogOrder = data.slice();
  catalogPosition = new Map(catalogOrder.map((p, i) => [String(p.id), i]));
  const recent = data.filter(p => createdTime(p) && Date.now() - createdTime(p) < 30 * 86400000).sort((a, b) => createdTime(b) - createdTime(a));
  const flagged = data.filter(p => p.newArrival);
  newProductIds = new Set((flagged.length ? flagged : recent.length ? recent : data.slice(0, 12)).map(p => String(p.id)));
  products = homeOrder(data.slice()); data.forEach(p => byId[p.id] = p);
  buildSearchIndex(data);
  view = products.slice();
  
applyLang(); buildFlash(true); buildExtras();

/* ===== Timed premium price-update announcement ===== */
(function initPremiumAnnouncement() {
  const banner = $("#leopis-announcement-banner");
  if (!banner) return;
  const close = banner.querySelector(".premium-announcement__close");
  let hideTimer;
  let cycleTimer;
  const hide = () => { banner.classList.remove("is-open"); banner.setAttribute("aria-hidden", "true"); };
  const show = () => {
    window.clearTimeout(hideTimer);
    banner.classList.add("is-open");
    banner.setAttribute("aria-hidden", "false");
    hideTimer = window.setTimeout(hide, 9500);
  };
  const schedule = () => {
    window.clearInterval(cycleTimer);
    cycleTimer = window.setInterval(show, 30000);
  };
  close?.addEventListener("click", () => { hide(); schedule(); });
  window.setTimeout(() => { show(); schedule(); }, 700);
})();
  const pid = new URLSearchParams(location.search).get("p"); if (pid && byId[pid]) openDetail(byId[pid]);
}).catch(() => { $("#grid").append(el("p", "empty", "Could not load products.json")); });

document.querySelectorAll(".langs button").forEach(b => b.onclick = () => { lang = b.dataset.lang; store.set("lang", lang); applyLang(); });
const searchInput = $("#q");
let timer;
function submitSearch() {
  clearTimeout(timer);
  filter();
  if (searchInput.value.trim()) {
    searchInput.blur();
    $("#shop").scrollIntoView({behavior: "smooth", block: "start"});
  }
}
searchInput.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(filter, 140); });
searchInput.addEventListener("keydown", event => {
  if (event.key !== "Enter" || !searchInput.value.trim()) return;
  event.preventDefault();
  submitSearch();
});
searchInput.addEventListener("search", submitSearch);
searchInput.addEventListener("change", submitSearch);
$("#searchBtn").onclick = submitSearch;
$("#cat").onchange = () => { clearOnly = false; populateSubcategoryOptions(); filter(); buildCatNav(); };
$("#subcat").onchange = () => { updateCatalogShareButton(); filter(); }; $("#storeFilter").onchange = filter; $("#warrantyFilter").onchange = filter; $("#sort").onchange = filter;
$("#shareCatalog").onclick = shareCatalog;
$("#cartBtn").onclick = () => showCartDialog();
$("#closeCart").onclick = () => $("#cartDlg").close();
$("#cartDlg").addEventListener("click", e => { if (e.target.id === "cartDlg") e.target.close(); });
$("#toastViewCart").onclick = () => showCartDialog();
$("#toastCheckout").onclick = () => showCartDialog(true);
$("#order").onclick = sendOrder;
$("#checkoutNext").onclick = () => { if (!validateCheckoutStep(checkoutStep)) return; setCheckoutStatus(""); updateCheckoutStep(checkoutStep + 1, true); };
$("#checkoutBack").onclick = () => { setCheckoutStatus(""); updateCheckoutStep(checkoutStep - 1, true); };
$("#paymentMethod").onchange = updatePaymentNote;
$("#cDistrict").addEventListener("change", updateProvinceField);
["cName","cPhone","cAltPhone","cAddr","cCity","cDistrict"].forEach(id => $("#" + id).addEventListener("input", () => setFieldError(id, "")));
["cDistrict"].forEach(id => $("#" + id).addEventListener("change", () => setFieldError(id, "")));
updateCheckoutStep(0);
document.addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) goCat(b.dataset.cat); const dl = e.target.closest("[data-deals]"); if (dl) { $("#cat").value = ""; clearOnly = true; filter(); buildCatNav(); $("#shop").scrollIntoView({behavior: "smooth"}); } });
$("#waLink").href = waUrl("Hi Leopis");


/* ===== SETTINGS you can change ===== */
const SITE_RATING = null;  /* Hide the rating until it is backed by real customer feedback. */
const FAQ = {
  en: [
    ["How do I order?", "Add items to your cart, enter your name, phone number and address, then tap the order button. Your order opens in WhatsApp and we confirm it with you."],
    ["How do I pay?", "Choose cash on delivery, or request bank-transfer instructions in WhatsApp. Payment is not made on this website."],
    ["What are Leopis Special Promotions?", "Selected products are offered at special promotional prices, shown with the original price and the discount. Please confirm availability on WhatsApp before ordering."],
    ["What warranty do products have?", "Warranty or replacement coverage varies by product and is shown only where confirmed. Please message us on WhatsApp to confirm coverage before ordering."],
    ["Are the photos real?", "Some product images are supplier samples and may differ from the exact item. Confirm the photo, model, specifications and availability on WhatsApp before ordering."],
    ["How long does delivery take and what does it cost?", "We confirm delivery time and charges with you on WhatsApp when we confirm your order."],
    ["What if there is a problem with my order?", "Message us on WhatsApp with your order details and we will help you."]
  ],
  si: [
    ["ඇණවුම් කරන්නේ කෙසේද?", "භාණ්ඩ කරත්තයට එක් කර, ඔබේ නම, දුරකථන අංකය සහ ලිපිනය ඇතුළත් කර ඇණවුම් බොත්තම ඔබන්න. ඇණවුම WhatsApp හි විවෘත වන අතර අපි එය තහවුරු කරන්නෙමු."],
    ["ගෙවන්නේ කෙසේද?", "බඩු ලැබුණු විට මුදල් ගෙවිය හැකිය; බැංකු මාරු කිරීමේ උපදෙස් WhatsApp හරහා ඉල්ලා සිටිය හැක. මෙම වෙබ් අඩවියේ ගෙවීම් සිදු නොවේ."],
    ["Leopis විශේෂ දීමනා යනු කුමක්ද?", "තෝරාගත් භාණ්ඩ විශේෂ මිලකට පිරිනමන අතර මුල් මිල සහ වට්ටම පෙන්වනු ලැබේ. ඇණවුමට පෙර WhatsApp හරහා ලබාගත හැකි බව තහවුරු කරන්න."],
    ["භාණ්ඩවල වගකීම (warranty) කුමක්ද?", "වගකීම හෝ ප්‍රතිස්ථාපන ආවරණය භාණ්ඩය අනුව වෙනස් වන අතර තහවුරු කළ භාණ්ඩ සඳහා පමණක් පෙන්වනු ලැබේ. ඇණවුමට පෙර WhatsApp හරහා ආවරණය තහවුරු කරන්න."],
    ["පින්තූර සැබෑද?", "සමහර නිෂ්පාදන රූප සැපයුම්කරුගේ නිදර්ශන වන අතර නිවැරදි භාණ්ඩයෙන් වෙනස් විය හැක. ඇණවුමට පෙර WhatsApp හරහා රූපය, ආකෘතිය, විස්තර සහ ලබාගත හැකි බව තහවුරු කරන්න."],
    ["බෙදාහැරීමට කොපමණ කාලයක් ගතවේද, ගාස්තුව කීයද?", "ඔබේ ඇණවුම තහවුරු කරන විට බෙදාහැරීමේ කාලය සහ ගාස්තු WhatsApp හරහා දන්වන්නෙමු."],
    ["ඇණවුමේ ගැටලුවක් ඇත්නම්?", "ඇණවුම් විස්තර සමඟ WhatsApp හරහා අපට පණිවිඩයක් එවන්න, අපි උදව් කරන්නෙමු."]
  ],
  ta: [
    ["எப்படி ஆர்டர் செய்வது?", "பொருட்களை வண்டியில் சேர்த்து, உங்கள் பெயர், தொலைபேசி எண் மற்றும் முகவரியை உள்ளிட்டு ஆர்டர் பொத்தானை அழுத்துங்கள். ஆர்டர் WhatsApp இல் திறக்கும், நாங்கள் உறுதிப்படுத்துவோம்."],
    ["எப்படி பணம் செலுத்துவது?", "பொருள் கிடைக்கும்போது பணம் செலுத்தலாம்; வங்கி பரிமாற்ற வழிமுறைகளை WhatsApp மூலம் கேட்கலாம். இந்த இணையதளத்தில் பணம் செலுத்தப்படாது."],
    ["Leopis சிறப்பு சலுகைகள் என்றால் என்ன?", "தேர்ந்தெடுக்கப்பட்ட பொருட்கள் சிறப்பு விலையில் வழங்கப்படுகின்றன; அசல் விலையும் தள்ளுபடியும் காட்டப்படும். ஆர்டர் செய்வதற்கு முன் WhatsApp இல் இருப்பை உறுதிப்படுத்துங்கள்."],
    ["பொருட்களுக்கு என்ன warranty உள்ளது?", "உத்தரவாதம் அல்லது மாற்று பாதுகாப்பு பொருளுக்கு ஏற்ப மாறுபடும்; உறுதிப்படுத்தப்பட்ட பொருட்களுக்கு மட்டும் காட்டப்படும். ஆர்டர் செய்வதற்கு முன் WhatsApp இல் உறுதிப்படுத்துங்கள்."],
    ["படங்கள் உண்மையானவையா?", "சில தயாரிப்பு படங்கள் சப்ளையர் மாதிரிகளாக இருக்கலாம்; சரியான பொருளிலிருந்து மாறுபடலாம். ஆர்டர் செய்வதற்கு முன் WhatsApp இல் படம், மாடல், விவரங்கள் மற்றும் இருப்பை உறுதிப்படுத்துங்கள்."],
    ["டெலிவரிக்கு எவ்வளவு நேரம், கட்டணம் எவ்வளவு?", "உங்கள் ஆர்டரை உறுதிப்படுத்தும்போது டெலிவரி நேரம் மற்றும் கட்டணத்தை WhatsApp இல் தெரிவிப்போம்."],
    ["ஆர்டரில் பிரச்சினை இருந்தால்?", "ஆர்டர் விவரங்களுடன் WhatsApp இல் எங்களுக்கு செய்தி அனுப்புங்கள், நாங்கள் உதவுவோம்."]
  ]
};
const FL = {
  en: {t: "Fresh Deals", s: "Catalog items with a recorded markdown; current and previous prices shown.", e: "", b: "Shop Fresh Deals", a: "Show all products", r: "Customer rating", faq: "Frequently Asked Questions"},
  si: {t: "නව විශේෂ මිල ගණන්", s: "සටහන් කළ වට්ටමක් ඇති නිෂ්පාදන පමණි; වත්මන් සහ පෙර මිල පෙන්වයි.", e: "", b: "විශේෂ මිල බලන්න", a: "සියලුම නිෂ්පාදන", r: "පාරිභෝගික ශ්‍රේණිගත කිරීම", faq: "නිතර ඇසෙන ප්‍රශ්න"},
  ta: {t: "புதிய சிறப்பு விலைகள்", s: "பதிவுசெய்யப்பட்ட தள்ளுபடி உள்ள பொருட்கள் மட்டும்; தற்போதைய மற்றும் முந்தைய விலை காட்டப்படும்.", e: "", b: "சிறப்பு விலைகளைப் பார்க்க", a: "அனைத்து பொருட்கள்", r: "வாடிக்கையாளர் மதிப்பீடு", faq: "அடிக்கடி கேட்கப்படும் கேள்விகள்"}
};
const fcss = document.createElement("style");
  fcss.textContent = "#flash:not([hidden]){display:block}#flash[hidden]{display:none!important}" +
  ".fstrip{overflow-x:auto;margin-top:.7rem;overscroll-behavior-x:contain;scroll-snap-type:x mandatory}.ftrack{display:flex;gap:.65rem;width:max-content;animation:none}" +
  ".fm{width:168px;flex:none;background:#fff;color:#0d327f;border:1px solid #e1e7f0;border-radius:14px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;text-align:left;font:inherit}" +
  ".fmi{aspect-ratio:1;background:#f6f8fc}.fmi img{width:100%;height:100%;object-fit:contain;padding:.45rem;display:block}" +
  ".fmn{font-size:.78rem;font-weight:600;padding:.4rem .5rem 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em}" +
  ".fmp{font-size:.82rem;font-weight:800;color:#b54708;padding:.2rem .5rem .5rem}" +
  ".fm:focus-visible{outline:3px solid #f5a623;outline-offset:2px}" +
  "#rating{max-width:1200px;margin:.6rem auto;padding:0 1rem;font-weight:700;color:#0d327f}" +
  "#faq{max-width:900px;margin:2rem auto;padding:0 1rem}#faq h2{margin:0 0 .8rem}#faq details{background:#fff;border:1px solid #e3e7ef;border-radius:12px;padding:.8rem 1rem;margin-bottom:.6rem}" +
  "#faq summary{font-weight:700;cursor:pointer}#faq details p{margin:.6rem 0 0;line-height:1.6;color:#444}";
fcss.textContent += "#newArrivals,#trending{display:flex;gap:.7rem;overflow-x:auto;padding:.2rem 1rem .8rem}";
document.head.append(fcss);
let flashPick = [], rowPick = null;
function buildRows() {
  if (!products.length) return;
  if (!rowPick) {
    const fresh = catalogOrder.filter(p => newProductIds.has(String(p.id))).sort((a, b) => createdTime(b) - createdTime(a) || b.dbId - a.dbId).slice(0, 12);
    rowPick = {n: fresh, t: homeOrder(products.filter(p => p.oldPrice && !fresh.includes(p))).slice(0, 12)};
  }
  const newSection = $("#new-section"); if (newSection) newSection.hidden = !rowPick.n.length;
  [["#newArrivals", rowPick.n], ["#trending", rowPick.t]].forEach(([sel, list]) => { const b = $(sel); if (b) { b.replaceChildren(); list.forEach(p => b.append(miniCard(p))); } });
}
function miniCard(p, eager = false) {
  const c = el("div", "fm"), im = el("div", "fmi");
  const image = imgEl(p); if (eager) image.loading = "eager";
  im.append(image); c.setAttribute("role", "button"); c.tabIndex = 0; c.setAttribute("aria-label", pname(p) + " — " + money(pr(p)));
  c.onclick = () => openDetail(p);
  c.onkeydown = event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openDetail(p); } };
  c.append(im, el("div", "fmn", pname(p)), priceEl(p, "fmp"));
  return c;
}
function buildFlash(full) {
  let box = $("#flash");
  const f = FL[lang] || FL.en;
  if (!box) { box = document.createElement("section"); box.id = "flash"; box.className = "fresh-deals"; $(".hero").after(box); full = true; }
  if (full) {
    flashPick = catalogOrder.filter(isFlash).slice(0, 12);
    if (!flashPick.length) { box.hidden = true; box.removeAttribute("aria-labelledby"); box.replaceChildren(); return; }
    box.hidden = false;
    const txt = el("div", "announcement-window"); txt.setAttribute("aria-hidden", "true");
    const track = el("div", "announcement-track");
    for (let i = 0; i < 5; i++) {
      const message = el("div", "announcement-segment");
      message.append(el("span", "announcement-title", "🔥 " + f.t), el("span", "announcement-separator", "•"), el("span", "announcement-copy", f.s));
      track.append(message);
    }
    txt.append(track);
    const sr = el("div", "flash-a11y"), heading = el("h2", "", f.t); heading.id = "freshDealsHeading";
    sr.append(heading, el("p", "", f.s));
    const btn = el("button", "", flashOnly ? f.a : f.b);
    btn.type = "button"; btn.className = "fresh-deals-cta";
    btn.onclick = () => { flashOnly = !flashOnly; filter(); buildFlash(true); const target = $("#shop"); if (target) window.scrollTo({top: target.getBoundingClientRect().top + window.scrollY, behavior: "smooth"}); };
    const head = el("div", "fhead"); head.append(sr, txt, btn);
    box.replaceChildren(head);
    if (flashPick.length) {
      const track = el("div", "ftrack"), strip = el("div", "fstrip");
      strip.setAttribute("aria-label", f.s); strip.tabIndex = 0;
      flashPick.forEach((p, index) => track.append(miniCard(p, index < 4)));
      strip.append(track); box.append(strip);
    }
  }
}
function buildExtras() {
  const f = FL[lang] || FL.en;
  if (SITE_RATING) {
    let r = $("#rating");
    if (!r) { r = el("div"); r.id = "rating"; $("#shop").before(r); }
    r.textContent = "⭐ " + SITE_RATING.toFixed(1) + "/5.0 · " + f.r;
  }
  let q = $("#faq");
  if (!q) { q = document.createElement("section"); q.id = "faq"; $("#pager").after(q); }
  q.replaceChildren(el("h2", "", f.faq));
  (FAQ[lang] || FAQ.en).forEach(([a, b]) => {
    const d = document.createElement("details"), s = document.createElement("summary");
    s.textContent = a; d.append(s, el("p", "", b)); q.append(d);
  });
}
document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => { buildFlash(true); buildExtras(); }));
applyLang(); buildFlash(true); buildExtras();

/* ===== Install-app banner (shows automatically on phones) ===== */
(function () {
  try {
    if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
    if (!/android|iphone|ipad|mobile/i.test(navigator.userAgent)) return;
    if (Date.now() < Number(localStorage.getItem("leopis_app_dismiss") || 0)) return;
    if (!document.querySelector('link[rel="manifest"]')) { const l = document.createElement("link"); l.rel = "manifest"; l.href = "manifest.webmanifest"; document.head.append(l); }
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
    let dp = null;
    const bar = document.createElement("div");
    bar.style.cssText = "position:fixed;left:10px;right:10px;bottom:10px;z-index:9999;background:#0b6b3a;color:#fff;border-radius:14px;padding:11px 12px;display:none;align-items:center;gap:10px;box-shadow:0 4px 18px #0004;font:14px system-ui,sans-serif";
    bar.innerHTML = '<span style="flex:1">📱 Get the Leopis app — faster shopping &amp; easy checkout</span><button id="lpGet" style="border:0;background:#fff;color:#0b6b3a;font-weight:700;border-radius:10px;padding:8px 14px">Install</button><button id="lpNo" aria-label="Close" style="border:0;background:none;color:#fff;font-size:22px">×</button>';
    document.body.append(bar);
    const show = () => { bar.style.display = "flex"; };
    addEventListener("beforeinstallprompt", e => { e.preventDefault(); dp = e; show(); });
    addEventListener("appinstalled", () => { bar.style.display = "none"; });
    if (/iphone|ipad/i.test(navigator.userAgent)) show();
    else setTimeout(show, 4000); // other browsers: fall back to opening the app page
    bar.querySelector("#lpGet").onclick = async () => {
      if (dp) { dp.prompt(); await dp.userChoice; dp = null; bar.style.display = "none"; }
      else if (/iphone|ipad/i.test(navigator.userAgent)) alert("iPhone: tap the Share button, then 'Add to Home Screen'.");
      else location.href = "mobile.html";
    };
    bar.querySelector("#lpNo").onclick = () => { bar.style.display = "none"; localStorage.setItem("leopis_app_dismiss", String(Date.now() + 7 * 864e5)); };
  } catch (e) {}
})();

/* Add ?debug to the site address to see where products are loading from */
if (/[?&]debug/.test(location.search)) setTimeout(() => {
  const d = document.createElement("div");
  d.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:99999;padding:8px;text-align:center;font:14px system-ui;color:#fff;background:" + (/OK/.test(window.__src || "") ? "#0b6b3a" : "#b3261e");
  d.textContent = "Data source: " + (window.__src || "unknown - old app.js still live?");
  document.body.append(d);
}, 2500);
