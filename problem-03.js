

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

