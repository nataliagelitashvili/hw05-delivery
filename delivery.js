// delivery.js - მიტანის საფასურის გამოთვლა
// წესები:
// წევრებისთვის ან 50 ლარისა და მეტი ღირებულების შეკვეთისთვის მიტანა უფასოა.
// სხვა შემთხვევაში მიტანის საფასურია 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data

const orderTotal = 20;
const distanceKm = 10;
const isMember = false;

const baseFee = 3;
const pricePerKm = 0.5;
const freeDeliveryMin = 50;

// calculation

const standardFee = baseFee + distanceKm * pricePerKm;

// decision

let deliveryFee;
let deliveryStatus;

if (isMember || orderTotal >= freeDeliveryMin) {
    deliveryFee = 0;
    deliveryStatus = "უფასოა";
} else {
    deliveryFee = standardFee;
    deliveryStatus = "ფასიანია";
}

// result

const total = orderTotal + deliveryFee;

console.log(`შეკვეთა: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, მიტანა ${deliveryStatus}, მიტანის საფასური: ${deliveryFee}, ლარი, ჯამი: ${total} ლარი.`);