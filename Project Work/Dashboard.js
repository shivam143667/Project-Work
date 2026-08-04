document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. SELECT DOM ELEMENTS
    // ==========================================
    const navItems = document.querySelectorAll('.nav-item[data-target]');
    const pageSections = document.querySelectorAll('.page-section');
    const actionCards = document.querySelectorAll('.action-card[data-target]');
    const signoutBtn = document.getElementById('btn-signout');
    const forms = document.querySelectorAll('form');

    // ==========================================
    // 2. ROUTING FUNCTION
    // ==========================================
    const navigateTo = (targetId) => {
        // Step A: Hide all sections by adding the 'hidden' class
        pageSections.forEach(section => {
            section.classList.add('hidden');
            section.classList.remove('active-section');
        });

        // Step B: Remove the 'active' highlight from all sidebar items
        navItems.forEach(item => {
            item.classList.remove('active');
        });

        // Step C: Show the specific target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.remove('hidden');
            targetSection.classList.add('active-section');
        }

        // Step D: Add the 'active' highlight to the matching sidebar item
        const activeNavItem = document.querySelector(`.nav-item[data-target="${targetId}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
    };

    // 3. EVENT LISTENERS: SIDEBAR NAVIGATION

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const targetId = item.getAttribute('data-target');
            navigateTo(targetId);
        });
    });

    //
    // 4. EVENT LISTENERS: QUICK ACTION CARDS
    // This allows the cards on the "Overview" page to act like navigation links
    actionCards.forEach(card => {
        card.addEventListener('click', () => {
            const targetId = card.getAttribute('data-target');
            navigateTo(targetId);
        });
    });

    // 
    // 5. EVENT LISTENERS: FORMS
    // 
    // Prevents the page from refreshing when you click "Save changes" or "Update"
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // You can replace this with actual localStorage saving logic later
            alert('Form submitted successfully! (This is a demo)');
        });
    });

    // 
    // 6. EVENT LISTENER: SIGN OUT
    // 


    // Saara code...

    if (signoutBtn) {
        signoutBtn.addEventListener("click", () => {

            const userChoice = confirm("Are you sure you want to sign out?");

            if (userChoice) {
                localStorage.clear();

                setTimeout(() => {
                    window.location.href = "Login.html";
                }, 500);
            }

        });
    }

});


