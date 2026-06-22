        /* ===== MOBILE NAV ===== */
        function toggleMobileNav() {
            const nav = document.getElementById('mobileNav');
            const btn = document.getElementById('hamburger');
            nav.classList.toggle('open');
            btn.classList.toggle('open');
        }
        function closeMobileNav() {
            document.getElementById('mobileNav').classList.remove('open');
            document.getElementById('hamburger').classList.remove('open');
        }

        /* ===== MODAL HELPERS ===== */
        function _openModal(id) {
            document.getElementById(id).classList.add('show');
            document.body.style.overflow = 'hidden';
        }
        function _closeModal(id) {
            document.getElementById(id).classList.remove('show');
            document.body.style.overflow = 'auto';
        }

        /* ===== LOGIN ===== */
        function openLoginModal()  { _openModal('loginModal'); }
        function closeLoginModal() { _closeModal('loginModal'); }

        function handleLogin(e) {
            e.preventDefault();
            alert('✅ Login Successful!\nRedirecting to dashboard...');
            closeLoginModal();
            document.getElementById('loginForm').reset();
        }

        /* ===== FORGOT PASSWORD ===== */
        function openForgotPasswordModal() {
            _closeModal('loginModal');
            _openModal('forgotPasswordModal');
        }
        function closeForgotPasswordModal() { _closeModal('forgotPasswordModal'); }
        function backToLogin() {
            _closeModal('forgotPasswordModal');
            _openModal('loginModal');
        }
        function handleForgotPassword(e) {
            e.preventDefault();
            alert('📧 Recovery email sent! Check your inbox.');
            closeForgotPasswordModal();
            document.getElementById('forgotPasswordForm').reset();
        }

        /* ===== SIGNUP ===== */
        function openSignupModal() {
            _closeModal('loginModal');
            _openModal('signupModal');
        }
        function closeSignupModal() {
            _closeModal('signupModal');
            document.getElementById('signupForm').reset();
            document.getElementById('signupForm').style.display = 'block';
            document.getElementById('signup-success').style.display = 'none';
        }
        function switchToLogin() {
            _closeModal('signupModal');
            document.getElementById('signupForm').reset();
            document.getElementById('signupForm').style.display = 'block';
            document.getElementById('signup-success').style.display = 'none';
            _openModal('loginModal');
        }
        function handleSignup(e) {
            e.preventDefault();
            const pwd = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-confirm').value;
            if (pwd !== confirm) { alert('❌ Passwords do not match. Please try again.'); return; }
            document.getElementById('signupForm').style.display = 'none';
            document.getElementById('signup-success').style.display = 'block';
            setTimeout(() => { closeSignupModal(); openLoginModal(); }, 2500);
        }

        /* ===== CONTACT ===== */
        function openContactModal()  { _openModal('contactModal'); }
        function closeContactModal() { _closeModal('contactModal'); }
        function handleContact(e) {
            e.preventDefault();
            const name = document.getElementById('contact-name').value;
            alert(`✅ Thank you ${name}!\nYour message has been sent. We'll get back to you shortly.`);
            closeContactModal();
            document.getElementById('contactForm').reset();
        }

        /* ===== CLOSE MODAL ON OUTSIDE CLICK ===== */
        window.addEventListener('click', function(e) {
            const modals = ['loginModal','forgotPasswordModal','signupModal','contactModal','superAdminModal','adminModal','moderatorModal','userLoginModal'];
            modals.forEach(id => {
                const modal = document.getElementById(id);
                if (e.target === modal) {
                    modal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }
            });
        });

        /* ===== ADMIN PANELS ===== */
        function showAdminPanel(type) {
            const map = { superAdmin:'superAdminPanelContainer', admin:'adminPanelContainer', moderator:'moderatorPanelContainer', user:'userPanelContainer' };
            document.getElementById(map[type]).classList.add('show');
            document.body.style.overflow = 'hidden';
            window.scrollTo(0, 0);
        }
        function hideAdminPanel() {
            ['superAdminPanelContainer','adminPanelContainer','moderatorPanelContainer','userPanelContainer'].forEach(id => {
                document.getElementById(id).classList.remove('show');
            });
            document.body.style.overflow = 'auto';
        }
        function handleSuperAdminLogin(e) { e.preventDefault(); alert('🔐 Super Admin Access Granted!\nWelcome to the System Dashboard.'); hideAdminPanel(); }
        function handleAdminLogin(e)      { e.preventDefault(); alert('✅ Admin Access Granted!\nWelcome to the Admin Dashboard.'); hideAdminPanel(); }
        function handleModeratorLogin(e)  { e.preventDefault(); alert('📋 Moderator Access Granted!\nWelcome to the Moderation Board.'); hideAdminPanel(); }
        function handleUserLogin(e)       { e.preventDefault(); alert('👤 Login Successful!\nWelcome to your Workspace.'); hideAdminPanel(); }

        /* ===== NEWSLETTER ===== */
        function handleNewsletter() {
            const input = document.getElementById('newsletterEmail');
            if (input.value && input.value.includes('@')) {
                alert('✅ Subscribed! Thank you for joining Vision Cloud Newsletter.');
                input.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        }

        /* ===== SCROLL REVEAL ===== */
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) { entry.target.classList.add('active'); observer.unobserve(entry.target); }
            });
        }, { threshold:0.1, rootMargin:'0px 0px -60px 0px' });
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

        /* ===== HEADER SCROLL ===== */
        window.addEventListener('scroll', () => {
            document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);
        });

        /* ===== ACTIVE NAV HIGHLIGHT ===== */
        window.addEventListener('scroll', () => {
            const pos = window.scrollY + 120;
            document.querySelectorAll('nav a[href^="#"]').forEach(link => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const active = pos >= target.offsetTop && pos < target.offsetTop + target.offsetHeight;
                    link.style.color = active ? 'var(--accent-terracotta)' : '';
                }
            });
        });
