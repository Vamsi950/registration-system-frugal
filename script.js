document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const inputs = form.querySelectorAll('input, select');
    const submitBtn = document.getElementById('submitBtn');
    const topErrorSummary = document.getElementById('topErrorSummary');

    // Country-State-City Data
    const locationData = {
        "USA": {
            "code": "+1",
            "states": {
                "California": ["Los Angeles", "San Francisco"],
                "New York": ["New York City", "Buffalo"]
            }
        },
        "India": {
            "code": "+91",
            "states": {
                "Maharashtra": ["Mumbai", "Pune"],
                "Karnataka": ["Bangalore", "Mysore"]
            }
        },
        "UK": {
            "code": "+44",
            "states": {
                "England": ["London", "Manchester"],
                "Scotland": ["Glasgow", "Edinburgh"]
            }
        }
    };

    // Populate Countries
    const countrySelect = document.getElementById('country');
    const stateSelect = document.getElementById('state');
    const citySelect = document.getElementById('city');

    Object.keys(locationData).forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        countrySelect.appendChild(option);
    });

    // Dependent Dropdowns Logic
    countrySelect.addEventListener('change', () => {
        stateSelect.innerHTML = '<option value="">Select State</option>';
        citySelect.innerHTML = '<option value="">Select City</option>';
        citySelect.disabled = true;

        if (countrySelect.value) {
            stateSelect.disabled = false;
            Object.keys(locationData[countrySelect.value].states).forEach(state => {
                const option = document.createElement('option');
                option.value = state;
                option.textContent = state;
                stateSelect.appendChild(option);
            });
        } else {
            stateSelect.disabled = true;
        }
        validateForm();
    });

    stateSelect.addEventListener('change', () => {
        citySelect.innerHTML = '<option value="">Select City</option>';

        if (stateSelect.value) {
            citySelect.disabled = false;
            locationData[countrySelect.value].states[stateSelect.value].forEach(city => {
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                citySelect.appendChild(option);
            });
        } else {
            citySelect.disabled = true;
        }
        validateForm();
    });

    // Validations
    const disposableDomains = ['tempmail.com', 'mailinator.com', 'guerrillamail.com'];

    const validators = {
        firstName: (val) => val.trim().length >= 2 ? "" : "First name is required",
        lastName: (val) => val.trim().length >= 2 ? "" : "Last name is required",
        email: (val) => {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "Valid email is required";
            const domain = val.split('@')[1];
            if (disposableDomains.includes(domain)) return "Disposable emails are not allowed";
            return "";
        },
        phone: (val) => {
            const country = countrySelect.value;
            if (country && locationData[country]) {
                const code = locationData[country].code;
                if (!val.startsWith(code)) return `Phone must start with ${code}`;
            }
            return /^\+?[\d\s-]{10,}$/.test(val) ? "" : "Invalid phone number";
        },
        gender: () => {
            const checked = form.querySelector('input[name="gender"]:checked');
            return checked ? "" : "Please select gender";
        },
        country: (val) => val ? "" : "Country is required",
        state: (val) => val ? "" : "State is required",
        city: (val) => val ? "" : "City is required",
        password: (val) => val.length >= 8 ? "" : "Min 8 characters required",
        confirmPassword: (val) => val === document.getElementById('password').value ? "" : "Passwords do not match",
        terms: () => document.getElementById('terms').checked ? "" : "You must agree to terms"
    };

    function validateField(input) {
        const name = input.name;
        const val = input.type === 'checkbox' ? input.checked :
            (input.type === 'radio' ? form.querySelector('input[name="gender"]:checked')?.value : input.value);

        const errorMsg = validators[name] ? validators[name](val) : "";
        const errorElement = document.getElementById(`${input.id || name}Error`);

        if (errorElement) errorElement.textContent = errorMsg;

        if (errorMsg) {
            input.classList.add('invalid');
            return false;
        } else {
            input.classList.remove('invalid');
            return true;
        }
    }

    // Password Strength Meter (3 Levels: Weak, Medium, Strong)
    const passwordInput = document.getElementById('password');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');

    passwordInput.addEventListener('input', () => {
        const val = passwordInput.value;
        let score = 0;
        if (val.length >= 8) score++;
        if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;

        let status = "Weak", color = "#ef4444", width = "33%";
        if (score === 2) { status = "Medium"; color = "#f59e0b"; width = "66%"; }
        else if (score === 3) { status = "Strong"; color = "#22c55e"; width = "100%"; }

        if (val === "") { width = "0%"; status = ""; }

        strengthBar.style.width = width;
        strengthBar.style.backgroundColor = color;
        strengthText.textContent = status;
        strengthText.style.color = color;

        validateField(passwordInput);
        const confirmInput = document.getElementById('confirmPassword');
        if (confirmInput.value) validateField(confirmInput);
        validateForm();
    });

    function validateForm() {
        let errors = [];
        let isValid = true;

        inputs.forEach(input => {
            const name = input.name;
            if (validators[name]) {
                const val = input.type === 'checkbox' ? input.checked :
                    (input.type === 'radio' ? form.querySelector('input[name="gender"]:checked')?.value : input.value);
                const msg = validators[name](val);
                if (msg) {
                    isValid = false;
                    if (!errors.includes(msg)) errors.push(msg);
                }
            }
        });

        if (!isValid && errors.length > 0) {
            topErrorSummary.style.display = 'block';
            topErrorSummary.innerHTML = `❌ Please fix the following errors:<br>${errors.join('<br>')}`;
        } else {
            topErrorSummary.style.display = 'none';
        }

        submitBtn.disabled = !isValid;
        return isValid;
    }

    inputs.forEach(input => {
        input.addEventListener('input', () => {
            validateField(input);
            validateForm();
        });
        input.addEventListener('change', () => {
            validateField(input);
            validateForm();
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateForm()) {
            alert('✅ Registration Successful!\nYour profile has been submitted successfully.');
            form.reset();
            strengthBar.style.width = "0%";
            strengthText.textContent = "";
            topErrorSummary.style.display = 'none';
            stateSelect.disabled = true;
            citySelect.disabled = true;
            submitBtn.disabled = true;
        }
    });
});
