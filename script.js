document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const teamSizeSelect = document.getElementById('teamSize');
    const memberNamesGroup = document.getElementById('memberNamesGroup');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.querySelector('.submit-btn');

    // Show/hide member names field based on team size
    teamSizeSelect.addEventListener('change', function() {
        const teamSize = parseInt(this.value);
        if (teamSize > 1) {
            memberNamesGroup.style.display = 'block';
            memberNamesGroup.querySelector('label').innerHTML = 
                `Other Team Members (${teamSize - 1} members - comma separated) *`;
            memberNamesGroup.querySelector('textarea').required = true;
        } else {
            memberNamesGroup.style.display = 'none';
            memberNamesGroup.querySelector('textarea').required = false;
        }
        clearError('teamSize');
    });

    // Form validation functions
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validatePhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    function validateTeamName(name) {
        return name.length >= 3 && name.length <= 30;
    }

    function validateMemberNames(names, expectedCount) {
        if (!names.trim()) return false;
        const nameList = names.split(',').map(name => name.trim()).filter(name => name);
        return nameList.length === expectedCount;
    }

    function showError(fieldId, message) {
        const errorElement = document.getElementById(fieldId + 'Error');
        const field = document.getElementById(fieldId);
        
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
        
        if (field) {
            field.style.borderColor = '#e74c3c';
        }
    }

    function clearError(fieldId) {
        const errorElement = document.getElementById(fieldId + 'Error');
        const field = document.getElementById(fieldId);
        
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
        
        if (field) {
            field.style.borderColor = '#e1e8ed';
        }
    }

    function clearAllErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        const inputElements = document.querySelectorAll('input, select, textarea');
        
        errorElements.forEach(error => {
            error.textContent = '';
            error.style.display = 'none';
        });
        
        inputElements.forEach(input => {
            input.style.borderColor = '#e1e8ed';
        });
    }

    function validateForm() {
        clearAllErrors();
        let isValid = true;

        // Validate team name
        const teamName = document.getElementById('teamName').value.trim();
        if (!teamName) {
            showError('teamName', 'Team name is required');
            isValid = false;
        } else if (!validateTeamName(teamName)) {
            showError('teamName', 'Team name must be between 3-30 characters');
            isValid = false;
        }

        // Validate captain name
        const captainName = document.getElementById('captainName').value.trim();
        if (!captainName) {
            showError('captainName', 'Captain name is required');
            isValid = false;
        } else if (captainName.length < 2) {
            showError('captainName', 'Please enter a valid name');
            isValid = false;
        }

        // Validate email
        const email = document.getElementById('captainEmail').value.trim();
        if (!email) {
            showError('captainEmail', 'Email is required');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError('captainEmail', 'Please enter a valid email address');
            isValid = false;
        }

        // Validate phone
        const phone = document.getElementById('captainPhone').value.trim();
        if (!phone) {
            showError('captainPhone', 'Phone number is required');
            isValid = false;
        } else if (!validatePhone(phone)) {
            showError('captainPhone', 'Please enter a valid phone number');
            isValid = false;
        }

        // Validate institution
        const institution = document.getElementById('institution').value.trim();
        if (!institution) {
            showError('institution', 'Institution name is required');
            isValid = false;
        }

        // Validate team size
        const teamSize = document.getElementById('teamSize').value;
        if (!teamSize) {
            showError('teamSize', 'Please select team size');
            isValid = false;
        }

        // Validate member names if team size > 1
        if (teamSize > 1) {
            const memberNames = document.getElementById('memberNames').value.trim();
            const expectedMembers = parseInt(teamSize) - 1;
            
            if (!validateMemberNames(memberNames, expectedMembers)) {
                showError('memberNames', `Please enter exactly ${expectedMembers} member name(s), separated by commas`);
                isValid = false;
            }
        }

        // Validate experience
        const experience = document.getElementById('experience').value;
        if (!experience) {
            showError('experience', 'Please select your experience level');
            isValid = false;
        }

        // Validate terms agreement
        const terms = document.getElementById('terms').checked;
        if (!terms) {
            showError('terms', 'You must agree to the terms and conditions');
            isValid = false;
        }

        return isValid;
    }

    // Add real-time validation
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                clearError(this.id);
            }
        });

        input.addEventListener('input', function() {
            if (this.value.trim()) {
                clearError(this.id);
            }
        });
    });

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            // Scroll to first error
            const firstError = document.querySelector('.error-message[style*="block"]');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Registering...';

        // Collect form data
        const formData = new FormData(form);
        const registrationData = {};
        
        // Get regular form fields
        for (let [key, value] of formData.entries()) {
            if (key !== 'specialties') {
                registrationData[key] = value;
            }
        }

        // Get selected specialties
        const specialties = [];
        const specialtyCheckboxes = document.querySelectorAll('input[name="specialties"]:checked');
        specialtyCheckboxes.forEach(checkbox => {
            specialties.push(checkbox.value);
        });
        registrationData.specialties = specialties;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            console.log('Registration Data:', registrationData);
            
            // Hide form and show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Reset form (in case user wants to register another team)
            form.reset();
            memberNamesGroup.style.display = 'none';
            
            // Reset button
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Register Team';
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth' });
            
        }, 2000);
    });

    // Add smooth scrolling for form elements
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.animationDelay = `${index * 0.1}s`;
    });
});

// Additional utility functions
function formatPhoneNumber(phoneNumberString) {
    const cleaned = ('' + phoneNumberString).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return null;
}

// Auto-format phone number as user types
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('captainPhone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            const formatted = formatPhoneNumber(e.target.value);
            if (formatted) {
                e.target.value = formatted;
            }
        });
    }
});