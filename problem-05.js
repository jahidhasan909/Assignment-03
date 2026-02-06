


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



