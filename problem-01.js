

function newPrice(currentPrice, discount) {

    let discountOf = (currentPrice * discount) / 100;
    let discountPrice = null;
    let hasNumber = true;
    let limitNumber = true;
    if (typeof currentPrice !== 'number') {
        hasNumber = false;
    }
    if (typeof discount !== 'number') {
        hasNumber = false;
    }
    if (discount < 0 || discount > 100) {
        limitNumber = false;
    }
    if (hasNumber == false) {
        discountPrice = 'Invalid';
    }
    if (limitNumber == false) {
        discountPrice = 'Invalid';
    }
    if (discountPrice === null) {
        let discountD = currentPrice - discountOf;
        let finalPrice = discountD.toFixed(3);
        discountPrice = finalPrice;
    }
    return discountPrice;
}




