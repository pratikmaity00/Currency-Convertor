const api = 'https://v6.exchangerate-api.com/v6/8d603cacc8e1aab380fee897/latest/USD';
const con1 = document.getElementById('country-one');
const c1val = document.getElementById('countryOne-value');
const con2 = document.getElementById('country-two');
const c2val = document.getElementById('countryTwo-value');
const updateDate = document.getElementById('update-date');
const c1Input = document.getElementById('country-one-data');
const c2Input = document.getElementById('country-two-data');
const c1Name = document.getElementById('country-one-name');
const c2Name = document.getElementById('country-two-name');

async function fetchApi() {
    try {
        const response = await fetch(api, {method: 'GET'});

        if(response.ok) {
            const data = await response.json();
            // console.log(data);
            
            updateDate.textContent = data.time_last_update_utc.split(" ").slice(0, 4).join(" ");
            let allCurrencies = data.conversion_rates;

            for(val in allCurrencies) {
                // console.log(val + " : " + allCurrencies[val]);
                let c1 = document.createElement('option');
                c1.textContent = val;
                c1.value = val;
                c1Name.appendChild(c1);

                let c2 = document.createElement('option');
                c2.textContent = val;
                c2.value = val;
                c2Name.appendChild(c2);
            }

            calculation(allCurrencies);
            
        }else {
            console.log('Error Ocuured : ' ,response.status);
        }
    }catch (err) {
        console.log('Exception Occured');
    }
}
fetchApi();

function calculation(currObj) {
    let fromRate = 1;
    let toRate = 1;
    let amount = 0;


    c1Name.addEventListener('change', () => {
        con1.textContent = c1Name.value;
        fromRate = Number(currObj[c1Name.value]);
        amount = Number(c1Input.value);
        conversion(fromRate, toRate, amount);
    });

   
    c2Name.addEventListener('change', () => {
        con2.textContent = c2Name.value;
        toRate = Number(currObj[c2Name.value]);
        amount = Number(c1Input.value);
        conversion(fromRate, toRate, amount);
    });

   
    c1Input.addEventListener('input', () => {
        c1val.textContent = c1Input.value;
        amount = Number(c1Input.value);
        conversion(fromRate, toRate, amount);
    });
}

function conversion(fromRate, toRate, amount) {
    if (!amount || amount <= 0) {
        c2val.textContent = "0";
        c2Input.value = "";
        return;
    }

    let convertedCurr = (amount / fromRate) * toRate;
    c2val.textContent = convertedCurr.toFixed(2);
    c2Input.value = convertedCurr.toFixed(2);
}
