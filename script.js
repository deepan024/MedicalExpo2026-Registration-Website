 
        (function() {
           
            const whatsappNumber = "919976920665"; 
            
            
            const successMsg = document.getElementById('successMessage');
            
            // Function to validate form
            function validateForm() {
                const name = document.getElementById('fullName').value.trim();
                const mobile = document.getElementById('mobileNumber').value.trim();
                const city = document.getElementById('city').value.trim();
                const neetStatus = document.getElementById('neetStatus').value;
                const preference = document.getElementById('collegePreference').value;
                
                if(!name) {
                    alert('Please enter your full name');
                    return false;
                }
                if(!mobile) {
                    alert('Please enter your mobile number');
                    return false;
                }
                if(mobile.length < 10) {
                    alert('Please enter a valid 10-digit mobile number');
                    return false;
                }
                if(!city) {
                    alert('Please enter your city');
                    return false;
                }
                if(!neetStatus) {
                    alert('Please select NEET status');
                    return false;
                }
                if(!preference) {
                    alert('Please select college preference');
                    return false;
                }
                return true;
            }
            
            // Function to send WhatsApp message
            function sendToWhatsApp() {
                
                const name = document.getElementById('fullName').value.trim();
                const mobile = document.getElementById('mobileNumber').value.trim();
                const city = document.getElementById('city').value.trim();
                const neetStatus = document.getElementById('neetStatus').value;
                const preference = document.getElementById('collegePreference').value;
                const loan = document.getElementById('loan').checked ? 'Yes' : 'No';
                
                
                let message = `*🔴 NEW REGISTRATION - MEDICO EXPO 2026*%0A%0A`;
                message += `👤 *Name:* ${name}%0A`;
                message += `📱 *Mobile:* ${mobile}%0A`;
                message += `🏙️ *City:* ${city}%0A`;
                message += `📝 *NEET Status:* ${neetStatus}%0A`;
                message += `🎯 *Preference:* ${preference}%0A`;
                message += `💰 *Education Loan:* ${loan}%0A%0A`;
                message += `⏰ *Time:* ${new Date().toLocaleString('en-IN')}%0A`;
                message += `🌐 *Source:* Medico Expo Website`;
                
               
                if(successMsg) {
                    successMsg.style.display = 'block';
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 5000);
                }
                
               
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
                window.open(whatsappUrl, '_blank');
                
               
                console.log('WhatsApp Message Sent:', {
                    name, mobile, city, neetStatus, preference, loan
                });
            }
            
            
            function clearForm() {
                document.getElementById('fullName').value = '';
                document.getElementById('mobileNumber').value = '';
                document.getElementById('city').value = '';
                document.getElementById('neetStatus').value = '';
                document.getElementById('collegePreference').value = '';
                document.getElementById('loan').checked = false;
            }
            
            // Main registration button click handler
            document.getElementById('submitRegistration').addEventListener('click', function(e) {
                e.preventDefault();
                
                if(validateForm()) {
                    sendToWhatsApp();
                   
                }
            });
            
        
            const ctaButtons = document.querySelectorAll('.header-cta, .hero-cta');
            ctaButtons.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    document.getElementById('register').scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                });
            });
            
           
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if(targetId === '#home') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                        const targetElement = document.querySelector(targetId);
                        if(targetElement) {
                            targetElement.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                });
            });
            
           
            const loanCheck = document.getElementById('loan');
            if(loanCheck) {
                loanCheck.addEventListener('change', function() {
                    console.log('Education loan selected:', this.checked ? 'Yes' : 'No');
                });
            }
            
            // Mobile number validation
            document.getElementById('mobileNumber').addEventListener('input', function(e) {
                this.value = this.value.replace(/[^0-9]/g, '');
            });
            
            console.log('✅ Medico Expo 2026 - WhatsApp Integration Ready!');
        })();
    