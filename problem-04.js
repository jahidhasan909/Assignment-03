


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
