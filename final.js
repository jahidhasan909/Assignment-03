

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






function validOtp(otp) {
    let otpValidation = false;

    if (typeof otp !== 'string') {
        otpValidation = 'Invalid'
    }
    if (String(otp).startsWith('ph-') && otp.length >= 8) {
        otpValidation = true;
    }else if (!String(otp).startsWith('ph-') && otp.length <= 8) {
        otpValidation = false;
    }
    return otpValidation;

}







function finalScore(omr) {
    let rightAns = omr.right * 1;
    let wrongAns = rightAns - (omr.wrong * 0.5);
    let omrS;

    if (omr.right + omr.wrong + omr.skip <= 100) {
        omrS = Math.round(wrongAns);
    } else {
        omrS = "Invalid"
    }
    return omrS;
}







function gonoVote(array) {
    let countHa = 0
    let countNa = 0
    let vote;
    if (!Array.isArray(array)) {
        vote = 'Invalid'
    } else {
        for (let arr of array) {
            if (arr.includes('ha')) {
                countHa++;
            } else if (arr.includes('na')) {
                countNa++;
            }
        }
        if (countHa > countNa) {
            vote = true;
        } else if (countHa < countNa) {
            vote = false;
        } else if (countHa == countNa) {
            vote = "equal";
        }
    }
    return vote;
}





function analyzeText(str) {

    let analyze;
    if (typeof str !== 'string' || str == '') {
        analyze = "Invalid";
    } else {

        let word = str.split(' ');
        let wordS = word.sort((a, b) => b.length - a.length);
        let token = str.replaceAll(' ', '').length;
        analyze = {
            longwords: wordS[0],
            token: token
        };
    }
    return analyze;
}
