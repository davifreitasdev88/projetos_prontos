function getChartTypes(){
    const uppercase = document.querySelector('#include_uppercase').checked;
    const lowercase = document.querySelector('#include_lowercase').checked;
    const number = document.querySelector('#include_number').checked;
    const caracteres = document.querySelector('#include_caracter').checked;

    const charTypes = [];
    
    if(uppercase) {
        charTypes.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    }

    if(lowercase) {
        charTypes.push('abcdefghijklmnopqrstuvwxyz');
    }

    if(number) {
        charTypes.push('0123456789');
    }

    if(caracteres) {
        charTypes.push('@#$%¨&*()!');
    }

    return charTypes;
}

function randomCharType(charTypes){
    const randomIndex = charTypes = length;

}


document.querySelector('#generate').addEventListener('click', function(){
    console.log(randomCharType(getChartTypes()));

});
