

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


