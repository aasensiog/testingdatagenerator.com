
var vinDigitPositionMultiplier = [ 8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2 ],
    vinDigitValues = { 'A':1, 'B':2, 'C':3, 'D':4, 'E':5, 'F':6, 'G':7, 'H':8, 'J':1, 'K':2, 'L':3, 'M':4, 'N':5, 'P':7, 'R':9, 'S':2, 'T':3, 'U':4, 'V':5,'W':6, 'X':7, 'Y':8, 'Z':9, '1':1, '2':2, '3':3, '4':4, '5':5, '6':6, '7':7, '8':8, '9':9, '0':0};

function getCheckSum(vin) {
    var checkSumTotal = 0,
        remainder;

    if (vin.length < 17) {
        // throw new Error('Invalid VIN Length: ' + vin.length);
        return null;
    }
    
    $.each(vin.split(''), function (index, char) {
        if (vinDigitValues[char] !== undefined) {
            checkSumTotal += vinDigitValues[char] * vinDigitPositionMultiplier[index];
        } else {
            return null;
        }
    });

    remainder = checkSumTotal % 11;

    if (remainder === 10) {
        return 'X';
    }

    return remainder;
};

function generateVin() {
    var prefixKeys = Object.keys(vehicle_prefixes);
    var vinDigitValueKeys = Object.values(vinDigitValues);

    var prefix = random_value_from_array(prefixKeys);
    var code = vehicle_prefixes[prefix],
        char = random_value_from_array(vinDigitValueKeys),
        chars = [
            random_value_from_array(vinDigitValueKeys),
            random_value_from_array(vinDigitValueKeys),
            random_value_from_array(vinDigitValueKeys),
            random_value_from_array(vinDigitValueKeys),
            random_value_from_array(vinDigitValueKeys),
            random_value_from_array(vinDigitValueKeys),
            random_value_from_array(vinDigitValueKeys)
            ].join(''),
        vinPart = prefix + char + code + chars;
        var check = getCheckSum(vinPart);

    return vinPart.substring(0,8) + check + vinPart.substring(9,17);
};

// module.exports = {
//     generateVin: generateVin
// };
