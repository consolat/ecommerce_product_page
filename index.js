document.addEventListener("DOMContentLoaded", function () {

    // Mobile Menu Toggle 
    const hamburgerBtn = document.querySelector(".hamburger_btn");
    /*Icons*/
    const closeIcon = document.querySelector(".close_icon");
    const hamburgerIcon = document.querySelector(".hamburger_icon");
    const cartIcon = document.querySelector(".cart");
    const avatarIcon = document.querySelector(".avatar");

    /*Nav links*/
    const navLinks = document.querySelector(".nav_links");
    const body = document.body;
    const navItems = document.querySelectorAll('.nav_item');
    const logo = document.querySelector(".logo");
    const navOverlay = document.querySelector(".nav_overlay");

    function openMenu() {
        navLinks.classList.add("active");
        navOverlay.classList.add("active");

        hamburgerIcon.style.display = "none";
        cartIcon.style.display = "none";
        avatarIcon.style.display = "none";
        closeIcon.style.display = "block";
        logo.style.display = "none";
        body.style.overflow = "hidden";
    }

    function closeMenu() {
        navLinks.classList.remove("active");
        navOverlay.classList.remove("active");

        hamburgerIcon.style.display = "block";
        cartIcon.style.display = "block";
        avatarIcon.style.display = "block";
        closeIcon.style.display = "none";
        logo.style.display = "block";
        body.style.overflow = "auto";
    }

    if (hamburgerBtn) {
        // Hamburger button click
        hamburgerBtn.addEventListener("click", function () {
            if (navLinks.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        //Close when user click on overlay
        navOverlay.addEventListener('click', closeMenu);

        // Close when clicking nav items
        navItems.forEach(item => {
            item.addEventListener('click', closeMenu);
        });

        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains("active")) {
                closeMenu();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
            hamburgerIcon.style.display = "block";
            cartIcon.style.display = "block";
            avatarIcon.style.display = "block";
            closeIcon.style.display = "none";
            body.style.overflow = "auto";
        }
    });

    // CAROUSEL
    let currentSlide = 0;
    /*let carouselSlides = [];*/
    let activeCarousel = null;
    const carouselSlides = document.querySelectorAll('.slide');
    // Get all controllers (now there are multiple)
    const prevBtns = document.querySelectorAll('.left-btn');
    const nextBtns = document.querySelectorAll('.right-btn');
    /*const mobileCarousel = document.querySelector('.carousel');*/

    // Show specific slide
    function showSlide(n) {
        const totalSlides = carouselSlides.length;
        // Wrap around if at ends
        if (n >= totalSlides) {
            currentSlide = 0;
        } else if (n < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = n;
        }
        // Update slides
        carouselSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        carouselSlides[currentSlide].classList.add('active');
    }

    // Navigation functions
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Initialize the slider
    function initSlider() {
        /*setActiveCarousel();*/
        showSlide(0);
        // Add event listeners to all buttons
        prevBtns.forEach(btn => {
            btn.addEventListener('click', prevSlide);
        });

        nextBtns.forEach(btn => {
            btn.addEventListener('click', nextSlide);
        });
    }

    // Handle window resize
    window.addEventListener('resize', function () {
        const previousSlide = currentSlide;
        /*setActiveCarousel();*/
        showSlide(previousSlide);
    });

    // Initialize the slider
    initSlider();

    //COUNTER 
    const minusBtn = document.querySelector(".minusBtn");
    const plusBtn = document.querySelector(".plusBtn");
    const counter = document.getElementById("counter");
    const id_cart = document.getElementById("id_cart");

    minusBtn.addEventListener('click', remove);
    plusBtn.addEventListener('click', add);

    const getNumber = document.getElementById("getNumber");

    function add() {
        let currentNumber = parseInt(counter.textContent);
        let current_id = parseInt(id_cart.textContent);
        /*let nb = parseInt(getNumber.textContent);*/

        currentNumber++;
        current_id++;

        counter.textContent = currentNumber;
        id_cart.textContent = current_id;
        //Set the value of the bumber of items
        getNumber.innerHTML = current_id;

    }

    function remove() {
        let currentNumber = parseInt(counter.textContent);
        let current_id = parseInt(id_cart.textContent);

        if (currentNumber > 0) {
            currentNumber--;
            current_id--;
        } else {
            currentNumber = 0
            current_id = 0;

        }
        counter.textContent = currentNumber;
        id_cart.textContent = current_id;
        //Set the value of the bumber of items
        getNumber.innerHTML = current_id;

    }

    //Show Notification 
    function showNotification() {
        const note = document.querySelector(".notification");
        note.style.display = "block";

        // Hide after 3 seconds
        setTimeout(() => {
            note.style.display = "none";
        }, 3000);
    }

    //Show EmptyCart Notification
    function showEmptyCart() {
        const note = document.querySelector(".empty_cart ");
        note.style.display = "block";

        // Hide after 3 seconds
        setTimeout(() => {
            note.style.display = "none";
        }, 3000);

    }

    function addToCart() {
        const item_price = document.getElementById("item_price");
        const result = document.getElementById("result");
        const getNumber = document.getElementById("getNumber"); // Fixed selector

        // Parse the price and quantity
        const price = parseInt(item_price.textContent.replace('$', '')) || 0; // Remove $ sign if present
        const nbItems = parseInt(getNumber.textContent) || 0;

        if (nbItems > 0) {
            const getResult = price * nbItems;
            result.textContent = "$" + getResult; // Add currency symbol
            showNotification();
        } else {
            showEmptyCart();
        }
    }

    // Fix the event listener - use different variable names
    const addCartBtn = document.querySelector(".addBtn"); // Renamed variable
    addCartBtn.addEventListener('click', addToCart); // Fixed function reference


    const mainImage = document.getElementById("main_image");
    const img_item = document.querySelectorAll(".img_item");

    img_item.forEach(item => {

        item.addEventListener("click", function () {
            mainImage.src = this.src;

            // Update active image
            img_item.forEach(t => t.classList.remove("active"));
            this.classList.add("active");
        });
    });





});