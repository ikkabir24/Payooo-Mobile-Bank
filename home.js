// universal script

    // valid pin

        const validPin = 1234;

    // transaction data

        const transactionData = []


    // input value in number

        function getInputValueNumber(id){
            return parseInt(document.getElementById(id).value);
        }

    // input value in string

        function getInputValue(id){
            return document.getElementById(id).value;
        }

    // inner text acces

        function getInnerText(id){
            return parseInt(document.getElementById(id).innerText);
        }

    // set inner text

        function setInnerText(value){
            return document.getElementById('available-balance').innerText = value;
        }


// toggling set up

        // function for toggling

        function handleToggle(id){

            const forms = document.getElementsByClassName('form')
        
            for(const form of forms){
                form.style.display = 'none';

            }
            
            document.getElementById(id).style.display = 'block';
        }

        // function for button switching

        function btnSwapStyle (id){
            const formBtns = document.getElementsByClassName('btn-switch');

        for(const btn of formBtns){
            btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]')
            btn.classList.add('border-[#0808081a]')
        }

        document.getElementById(id).classList.remove('border-[#0808081a]')
        document.getElementById(id).classList.add('border-[#0874f2]', 'bg-[#0874f20d]')
        }

    document.getElementById('add-money-button')
    .addEventListener('click', function(e){

        handleToggle('add-money-form')
        btnSwapStyle('add-money-button')

    })

    document.getElementById('cash-out-button')
    .addEventListener('click', function(e){

        handleToggle('cash-out-form')
        btnSwapStyle('cash-out-button')

    })

    document.getElementById('transfer-money-button')
    .addEventListener('click', function(e){

        handleToggle('transfer-money-form')
        btnSwapStyle('transfer-money-button')

    })

    document.getElementById('get-bonus-button')
    .addEventListener('click', function(e){

        handleToggle('get-bonus-form')
        btnSwapStyle('get-bonus-button')
    })

    document.getElementById('pay-bill-button')
    .addEventListener('click', function(e){

        handleToggle('pay-bill-form')
        btnSwapStyle('pay-bill-button')

    })

    document.getElementById('transaction-button')
    .addEventListener('click', function(e){

        handleToggle('transaction-parent')
        btnSwapStyle('transaction-button')

    })




//Add Money form

document.getElementById('add-money-btn')
.addEventListener('click', function(e){

    e.preventDefault()

    const bank = document.getElementById('bank').value;

    const accountNumber = document.getElementById('account-number').value;

    const amount = parseInt(document.getElementById('add-amount').value);

    const pin = parseInt(document.getElementById('add-pin').value);

    if(pin !== validPin){
        alert('Your PIN was Incorrect. Please Enter the valid PIN.');
        return;
    }

    const availableBalance = getInnerText('available-balance')

    if (accountNumber.length!=11){
        alert('Please enter a valid Account Number');
        return;
    }
    

    const newBalance = amount + availableBalance;

    document.getElementById('available-balance').innerText = newBalance

    const data = {
        name: 'Add Money',
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data);

})

// cash out form

document.getElementById('withdraw-button')
.addEventListener('click', function(e){

    e.preventDefault()

    const agentNumber = getInputValue('agent-number');
    if(agentNumber.length != 11){
        alert('Incorrect Agent Number.');
        return;
    }

    const cashOutAmount = getInputValueNumber('cash-out-amount');

    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if(cashOutAmount <= 0 || cashOutAmount > availableBalance){
        alert('Invalid Amount');
        return;
    }

    const pinNumber = parseInt(document.getElementById('cash-out-pin').value);
    if(pinNumber !== validPin){
        alert('Invalid PIN. Please Enter the valid PIN.')
    }

    const newBalance = availableBalance - cashOutAmount;
    setInnerText(newBalance);

    const data = {
        name: 'Cash Out',
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data);
})

// transactions section

document.getElementById('transaction-button')
.addEventListener('click', function(){
    const transactionContainer = document.getElementById('transaction-container')

    transactionContainer.innerText = ''

    for(const data of transactionData){
        const div = document.createElement('div')

        div.innerHTML =`
        <div class="bg-white rounded-xl p-3 flex justify-between items-center mb-3">

                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-[#f4f5f7]">
                            <img src="./assets/wallet1.png" class="mx-auto" alt="" />
                        </div>
                        <div class="ml-3">
                            <h1>${data.name}</h1>
                            <p>${data.date}</p>
                        </div>
                    </div>
                    <i class="fa-solid fa-ellipsis-vertical"></i>
                </div>
        `
        transactionContainer.appendChild(div)
    }
})

// log out button
document.getElementById('logOut')
.addEventListener('click', function(){
    window.location.href = './index.html'
})