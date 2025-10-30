// تحديث حاسبة التمويل مع البنوك ونسب الفائدة
const banks = [
    { name: "بنك مسقط", minRate: 3.0, maxRate: 8.5 },
    { name: "البنك الوطني العماني", minRate: 3.2, maxRate: 9.0 },
    { name: "بنك صحار", minRate: 3.5, maxRate: 8.8 },
    { name: "بنك عمان العربي", minRate: 3.8, maxRate: 9.2 },
    { name: "بنك NBO", minRate: 3.1, maxRate: 8.7 },
    { name: "بنك HSBC", minRate: 4.0, maxRate: 10.0 },
    { name: "تمويل شخصي", minRate: 5.0, maxRate: 20.0 }
];

function initFinancingCalculator() {
    const carPriceInput = document.getElementById('carPrice');
    const downPaymentSlider = document.getElementById('downPayment');
    const loanTermSlider = document.getElementById('loanTerm');
    const interestRateSlider = document.getElementById('interestRate');
    const bankSelect = document.getElementById('bankSelect');
    
    const downPaymentValue = document.getElementById('downPaymentValue');
    const loanTermValue = document.getElementById('loanTermValue');
    const interestRateValue = document.getElementById('interestRateValue');
    
    const monthlyPaymentElement = document.getElementById('monthlyPayment');
    const totalLoanElement = document.getElementById('totalLoan');
    const totalInterestElement = document.getElementById('totalInterest');
    const totalPaymentElement = document.getElementById('totalPayment');
    const selectedBankElement = document.getElementById('selectedBank');

    // إنشاء قائمة البنوك
    if (bankSelect) {
        banks.forEach((bank, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${bank.name} (${bank.minRate}% - ${bank.maxRate}%)`;
            bankSelect.appendChild(option);
        });
        
        // تحديث نسبة الفائدة عند تغيير البنك
        bankSelect.addEventListener('change', function() {
            const selectedBank = banks[this.value];
            interestRateSlider.min = selectedBank.minRate;
            interestRateSlider.max = selectedBank.maxRate;
            interestRateSlider.value = selectedBank.minRate;
            updateSliderValues();
            updateBankInfo();
        });
    }

    function updateSliderValues() {
        downPaymentValue.textContent = downPaymentSlider.value;
        loanTermValue.textContent = loanTermSlider.value;
        interestRateValue.textContent = interestRateSlider.value;
        calculatePayment();
        updateBankInfo();
    }

    function updateBankInfo() {
        if (selectedBankElement && bankSelect) {
            const selectedBank = banks[bankSelect.value];
            selectedBankElement.textContent = selectedBank.name;
        }
    }

    function calculatePayment() {
        const carPrice = parseFloat(carPriceInput.value) || 0;
        const downPaymentPercent = parseFloat(downPaymentSlider.value);
        const loanTermYears = parseFloat(loanTermSlider.value);
        const interestRate = parseFloat(interestRateSlider.value);
        
        const downPaymentAmount = carPrice * (downPaymentPercent / 100);
        const loanAmount = carPrice - downPaymentAmount;
        const monthlyInterestRate = (interestRate / 100) / 12;
        const numberOfPayments = loanTermYears * 12;
        
        let monthlyPayment = 0;
        let totalInterest = 0;
        let totalPayment = 0;

        if (loanAmount > 0 && monthlyInterestRate > 0) {
            monthlyPayment = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / 
                           (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
            totalPayment = monthlyPayment * numberOfPayments;
            totalInterest = totalPayment - loanAmount;
        } else if (loanAmount > 0) {
            monthlyPayment = loanAmount / numberOfPayments;
            totalPayment = loanAmount;
            totalInterest = 0;
        }

        monthlyPaymentElement.textContent = monthlyPayment.toFixed(2) + ' ر.ع';
        totalLoanElement.textContent = loanAmount.toFixed(2) + ' ر.ع';
        totalInterestElement.textContent = totalInterest.toFixed(2) + ' ر.ع';
        totalPaymentElement.textContent = totalPayment.toFixed(2) + ' ر.ع';
    }

    if (carPriceInput && downPaymentSlider && loanTermSlider && interestRateSlider) {
        carPriceInput.addEventListener('input', calculatePayment);
        downPaymentSlider.addEventListener('input', updateSliderValues);
        loanTermSlider.addEventListener('input', updateSliderValues);
        interestRateSlider.addEventListener('input', updateSliderValues);
        
        // التهيئة الأولية
        if (bankSelect) {
            bankSelect.value = 0;
            const selectedBank = banks[0];
            interestRateSlider.min = selectedBank.minRate;
            interestRateSlider.max = selectedBank.maxRate;
            interestRateSlider.value = selectedBank.minRate;
        }
        
        updateSliderValues();
    }
}
