/* =========================================================
   COLIVE PLATFORM - UNIFIED DATA LAYER & AUTH SYSTEM
   Provides shared state, mock data seeding, and auth utilities
========================================================= */

(function () {
    "use strict";

    // Storage Keys
    const USERS_KEY = "colive_users";
    const CURRENT_USER_KEY = "colive_current_user";
    const PROPERTIES_KEY = "colive_properties";
    const BOOKINGS_KEY = "colive_bookings";
    const COMPLAINTS_KEY = "colive_complaints";
    const ROOMMATES_KEY = "colive_roommates";
    const CONNECTIONS_KEY = "colive_connections";
    const FAVORITES_KEY = "colive_favorites";

    // 1. Initial Mock Users
    const initialUsers = [
        {
            id: "USR-001",
            name: "Rahul Verma",
            email: "user@colive.com",
            phone: "9876543210",
            gender: "Male",
            role: "tenant",
            status: "active",
            joinDate: "10 Jan 2026",
            password: "password123",
            city: "Hyderabad",
            bio: "Software engineer looking for peaceful co-living spaces."
        },
        {
            id: "USR-002",
            name: "Priya Sharma",
            email: "priya@colive.com",
            phone: "9876543211",
            gender: "Female",
            role: "tenant",
            status: "active",
            joinDate: "15 Jan 2026",
            password: "password123",
            city: "Bengaluru",
            bio: "UX Designer passionate about travel and shared living."
        },
        {
            id: "USR-003",
            name: "Vikram Malhotra",
            email: "owner@colive.com",
            phone: "9876543220",
            gender: "Male",
            role: "owner",
            status: "active",
            joinDate: "05 Jan 2026",
            password: "password123",
            city: "Hyderabad",
            bio: "Property manager managing 8 premium co-living spaces."
        },
        {
            id: "USR-004",
            name: "Suresh Reddy",
            email: "suresh@colive.com",
            phone: "9876543221",
            gender: "Male",
            role: "owner",
            status: "active",
            joinDate: "12 Jan 2026",
            password: "password123",
            city: "Bengaluru",
            bio: "Commercial residential space operator."
        },
        {
            id: "USR-005",
            name: "Admin Officer",
            email: "admin@colive.com",
            phone: "9998887776",
            gender: "Male",
            role: "admin",
            status: "active",
            joinDate: "01 Jan 2026",
            password: "password123",
            city: "National HQ",
            bio: "System administrator for CoLive Platform."
        }
    ];

    // 2. Initial Mock Properties
    const initialProperties = [
        {
            id: 1,
            title: "Sunrise Co-Living",
            owner: "Vikram Malhotra",
            ownerPhone: "+91 98765 43220",
            city: "Hyderabad",
            location: "Gachibowli, Hyderabad",
            type: "Shared Room",
            roomType: "Shared Room",
            price: 7500,
            priceFormatted: "₹7,500 / Month",
            rating: 4.8,
            reviewsCount: 38,
            status: "Approved",
            image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
            gallery: [
                "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
                "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
                "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=800"
            ],
            availableRooms: 2,
            availableDate: "15 August 2026",
            amenities: ["High-speed WiFi", "Air Conditioning", "Daily Housekeeping", "RO Drinking Water", "Washing Machine", "Power Backup", "24/7 Security & CCTV", "Gym Access"],
            description: "Sunrise Co-Living is a modern, fully-furnished shared accommodation located in the heart of Gachibowli's IT corridor. Designed specifically for working professionals and students seeking a comfortable and vibrant community.",
            rules: ["Maintain cleanliness in shared areas", "Respect quiet hours after 10:30 PM", "Guests allowed until 8 PM", "No smoking inside the premises"]
        },
        {
            id: 2,
            title: "Green Nest Living",
            owner: "Suresh Reddy",
            ownerPhone: "+91 98765 43221",
            city: "Bengaluru",
            location: "Koramangala, Bengaluru",
            type: "Private Room",
            roomType: "Private Room",
            price: 10500,
            priceFormatted: "₹10,500 / Month",
            rating: 4.9,
            reviewsCount: 52,
            status: "Approved",
            image: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800",
            gallery: [
                "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
                "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
                "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"
            ],
            availableRooms: 1,
            availableDate: "01 September 2026",
            amenities: ["High-speed WiFi", "Private Washroom", "Balcony View", "Gym Access", "Laundry Service", "Cafeteria Meals", "24/7 Biometric Security"],
            description: "Green Nest Living provides premium private studio rooms in vibrant Koramangala with lush surroundings, rooftop co-working spaces, and top-tier community amenities.",
            rules: ["Eco-friendly practices encouraged", "Quiet hours after 11:00 PM", "No loud music without headphones", "Proper waste segregation mandatory"]
        },
        {
            id: 3,
            title: "Urban Stay House",
            owner: "Vikram Malhotra",
            ownerPhone: "+91 98765 43220",
            city: "Chennai",
            location: "OMR, Chennai",
            type: "Shared Room",
            roomType: "Shared Room",
            price: 8500,
            priceFormatted: "₹8,500 / Month",
            rating: 4.7,
            reviewsCount: 29,
            status: "Approved",
            image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800",
            gallery: [
                "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200",
                "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
                "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800"
            ],
            availableRooms: 3,
            availableDate: "Immediate",
            amenities: ["High-speed WiFi", "AC Rooms", "Refrigerator", "Microwave", "Covered Bike Parking", "24/7 Security CCTV"],
            description: "Urban Stay House is close to major tech parks on Old Mahabalipuram Road (OMR), offering quick transit, spacious shared rooms, and a welcoming co-living culture.",
            rules: ["Maintain hygiene in shared kitchen", "No shoes inside rooms", "Smoking strictly prohibited", "Visitors must register at entrance"]
        },
        {
            id: 4,
            title: "Zenith Studio Living",
            owner: "Vikram Malhotra",
            ownerPhone: "+91 98765 43220",
            city: "Pune",
            location: "Hinjewadi, Pune",
            type: "Private Room",
            roomType: "Private Room",
            price: 13000,
            priceFormatted: "₹13,000 / Month",
            rating: 4.9,
            reviewsCount: 44,
            status: "Approved",
            image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            gallery: [
                "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
                "https://images.unsplash.com/photo-1502005229762-ee152d82996d?w=800"
            ],
            availableRooms: 2,
            availableDate: "Immediate",
            amenities: ["Gigabit Fiber WiFi", "Attached Bathroom", "Dedicated Work Desk", "AC", "Swimming Pool Access", "Gaming Lounge"],
            description: "Zenith Studio Living in Hinjewadi Phase 1 offers executive luxury living for tech professionals with high-speed workstations and premium recreational amenities.",
            rules: ["Quiet work hours respected", "No unauthorized overnight guests", "Zero smoking policy"]
        }
    ];

    // 3. Initial Mock Bookings
    const initialBookings = [
        {
            id: "BK-1001",
            propertyId: 1,
            propertyName: "Sunrise Co-Living",
            roomType: "Shared Room",
            rent: "₹7,500 / Month",
            deposit: "₹15,000",
            moveInDate: "15 August 2026",
            status: "pending",
            tenantName: "Rahul Verma",
            tenantEmail: "user@colive.com",
            tenantPhone: "+91 98765 43210",
            ownerName: "Vikram Malhotra",
            createdAt: "2026-08-01"
        },
        {
            id: "BK-1002",
            propertyId: 2,
            propertyName: "Green Nest Living",
            roomType: "Private Room",
            rent: "₹10,500 / Month",
            deposit: "₹21,000",
            moveInDate: "01 September 2026",
            status: "confirmed",
            tenantName: "Priya Sharma",
            tenantEmail: "priya@colive.com",
            tenantPhone: "+91 98765 43211",
            ownerName: "Suresh Reddy",
            createdAt: "2026-08-05"
        }
    ];

    // 4. Initial Mock Roommates
    const initialRoommates = [
        {
            id: 1,
            name: "Ananya Sharma",
            age: 23,
            gender: "Female",
            occupation: "UI/UX Designer at TechCorp",
            location: "hyderabad",
            locationDisplay: "Hitec City, Hyderabad",
            budget: 7500,
            budgetDisplay: "₹7,500",
            lifestyle: "quiet",
            lifestyleDisplay: "Quiet & Organized",
            room: "shared",
            roomDisplay: "Shared Room",
            match: 94,
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
            bio: "Hey there! I am a 23-year-old UX designer who loves quiet evenings, reading non-fiction, and keeping living spaces clean and peaceful. I value open communication and respect personal boundaries.",
            habits: {
                sleep: "Early Bird (10 PM - 6 AM)",
                cleanliness: "Very Neat & Organized",
                diet: "Vegetarian",
                smoking: "Non-Smoker",
                drinking: "Occasional / Social",
                pets: "Loves pets, but don't own any"
            },
            interests: ["Reading", "UI Design", "Yoga", "Coffee Brewing", "Photography"],
            lookingFor: "Looking for a clean, respectful female flatmate who values hygiene and enjoys occasional weekend coffee chats."
        },
        {
            id: 2,
            name: "Rohan Patel",
            age: 25,
            gender: "Male",
            occupation: "Backend Developer at FinTech Inc.",
            location: "bengaluru",
            locationDisplay: "Koramangala, Bengaluru",
            budget: 11000,
            budgetDisplay: "₹11,000",
            lifestyle: "night-owl",
            lifestyleDisplay: "Night Owl / Tech Geek",
            room: "private",
            roomDisplay: "Private Room",
            match: 91,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
            bio: "Software developer working on scalable backend systems. Night owl who codes late, plays guitar with headphones, and loves weekend board game nights.",
            habits: {
                sleep: "Night Owl (1 AM - 8:30 AM)",
                cleanliness: "Moderately Clean",
                diet: "Non-Vegetarian",
                smoking: "Non-Smoker",
                drinking: "Social Drinker",
                pets: "Pet-friendly"
            },
            interests: ["Coding", "Gaming", "Acoustic Guitar", "Sci-Fi Movies", "Gym"],
            lookingFor: "Looking for a friendly tech professional or student who is easygoing and reliable with bill sharing."
        },
        {
            id: 3,
            name: "Meera Nair",
            age: 24,
            gender: "Female",
            occupation: "Marketing Strategist",
            location: "chennai",
            locationDisplay: "OMR, Chennai",
            budget: 8500,
            budgetDisplay: "₹8,500",
            lifestyle: "social",
            lifestyleDisplay: "Social & Outgoing",
            room: "shared",
            roomDisplay: "Shared Room",
            match: 88,
            image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
            bio: "Creative marketer who loves exploring cafes, attending music gigs, and cooking healthy meals. Warm, outgoing, and communicative.",
            habits: {
                sleep: "Flexible (11 PM - 7 AM)",
                cleanliness: "Clean & Tidy",
                diet: "Flexible / Eggetarian",
                smoking: "Non-Smoker",
                drinking: "Non-Drinker",
                pets: "No pets"
            },
            interests: ["Travel", "Cooking", "Live Music", "Fitness", "Podcasts"],
            lookingFor: "Seeking a positive, friendly roommate who enjoys good conversations and maintains a peaceful home vibe."
        },
        {
            id: 4,
            name: "Karan Mehta",
            age: 26,
            gender: "Male",
            occupation: "Product Manager",
            location: "pune",
            locationDisplay: "Kalyani Nagar, Pune",
            budget: 13000,
            budgetDisplay: "₹13,000",
            lifestyle: "quiet",
            lifestyleDisplay: "Fitness & Wellness",
            room: "private",
            roomDisplay: "Private Room",
            match: 86,
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
            bio: "Fitness enthusiast and product manager. I wake up early for runs, enjoy quiet evenings reading, and maintain a clutter-free space.",
            habits: {
                sleep: "Early Bird (5:30 AM - 10 PM)",
                cleanliness: "Extremely Clean",
                diet: "High-protein / Meal Prep",
                smoking: "Non-Smoker",
                drinking: "Non-Drinker",
                pets: "No pets"
            },
            interests: ["Marathon Running", "Strength Training", "Product Strategy", "Audiobooks"],
            lookingFor: "Looking for an organized roommate who values fitness, cleanliness, and mutual respect."
        }
    ];

    // 5. Initial Mock Complaints / Inquiries
    const initialComplaints = [
        {
            id: "CMP-301",
            name: "Rahul Verma",
            email: "user@colive.com",
            phone: "+91 98765 43210",
            category: "Maintenance",
            property: "Sunrise Co-Living",
            subject: "WiFi router frequent disconnections",
            message: "The 3rd floor router loses connectivity in late evenings during peak work hours.",
            status: "In Progress",
            date: "2026-08-10"
        },
        {
            id: "CMP-302",
            name: "Priya Sharma",
            email: "priya@colive.com",
            phone: "+91 98765 43211",
            category: "Billing",
            property: "Green Nest Living",
            subject: "Security deposit receipt inquiry",
            message: "Need official tax-deductible receipt for security deposit paid on August 5th.",
            status: "Pending",
            date: "2026-08-12"
        },
        {
            id: "CMP-303",
            name: "Amit Joshi",
            email: "amit.j@gmail.com",
            phone: "+91 98765 43215",
            category: "General Inquiry",
            property: "Urban Stay House",
            subject: "Parking slot availability for 4-wheeler",
            message: "Checking if covered four-wheeler parking is available starting next month.",
            status: "Resolved",
            date: "2026-08-01"
        }
    ];

    // Initialize LocalStorage Data if not present
    function seedStorage() {
        if (!localStorage.getItem(USERS_KEY)) {
            localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
        }
        if (!localStorage.getItem(PROPERTIES_KEY)) {
            localStorage.setItem(PROPERTIES_KEY, JSON.stringify(initialProperties));
        }
        if (!localStorage.getItem(BOOKINGS_KEY)) {
            localStorage.setItem(BOOKINGS_KEY, JSON.stringify(initialBookings));
        }
        if (!localStorage.getItem(ROOMMATES_KEY)) {
            localStorage.setItem(ROOMMATES_KEY, JSON.stringify(initialRoommates));
        }
        if (!localStorage.getItem(COMPLAINTS_KEY)) {
            localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(initialComplaints));
        }
        if (!localStorage.getItem(CONNECTIONS_KEY)) {
            localStorage.setItem(CONNECTIONS_KEY, JSON.stringify([]));
        }
        if (!localStorage.getItem(FAVORITES_KEY)) {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify([]));
        }
    }

    seedStorage();

    // Data Access Layer
    window.CoLiveDB = {
        // Users & Auth
        getUsers: function () {
            try { return JSON.parse(localStorage.getItem(USERS_KEY)) || initialUsers; }
            catch (e) { return initialUsers; }
        },
        saveUser: function (user) {
            const users = this.getUsers();
            const existingIdx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
            if (existingIdx >= 0) {
                users[existingIdx] = Object.assign({}, users[existingIdx], user);
            } else {
                users.push(user);
            }
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
            return user;
        },
        deleteUser: function (idOrEmail) {
            let users = this.getUsers();
            users = users.filter(u => u.id !== idOrEmail && u.email !== idOrEmail);
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        },
        getCurrentUser: function () {
            try { return JSON.parse(localStorage.getItem(CURRENT_USER_KEY)); }
            catch (e) { return null; }
        },
        setCurrentUser: function (user) {
            if (!user) {
                localStorage.removeItem(CURRENT_USER_KEY);
            } else {
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
            }
            this.updateNavbarAuth();
        },
        logout: function () {
            localStorage.removeItem(CURRENT_USER_KEY);
            window.location.href = "login.html";
        },

        // Properties
        getProperties: function () {
            try { return JSON.parse(localStorage.getItem(PROPERTIES_KEY)) || initialProperties; }
            catch (e) { return initialProperties; }
        },
        getPropertyById: function (id) {
            const props = this.getProperties();
            return props.find(p => String(p.id) === String(id));
        },
        getPropertyByName: function (name) {
            const props = this.getProperties();
            return props.find(p => p.title.toLowerCase().trim() === name.toLowerCase().trim());
        },
        saveProperty: function (prop) {
            const props = this.getProperties();
            if (!prop.id) {
                prop.id = Date.now();
            }
            const idx = props.findIndex(p => String(p.id) === String(prop.id));
            if (idx >= 0) {
                props[idx] = Object.assign({}, props[idx], prop);
            } else {
                props.unshift(prop);
            }
            localStorage.setItem(PROPERTIES_KEY, JSON.stringify(props));
            return prop;
        },
        deleteProperty: function (id) {
            let props = this.getProperties();
            props = props.filter(p => String(p.id) !== String(id));
            localStorage.setItem(PROPERTIES_KEY, JSON.stringify(props));
        },

        // Bookings
        getBookings: function () {
            try { return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || initialBookings; }
            catch (e) { return initialBookings; }
        },
        addBooking: function (booking) {
            const bookings = this.getBookings();
            if (!booking.id) {
                booking.id = "BK-" + Math.floor(1000 + Math.random() * 9000);
            }
            if (!booking.createdAt) {
                booking.createdAt = new Date().toISOString().split("T")[0];
            }
            if (!booking.status) {
                booking.status = "pending";
            }
            bookings.unshift(booking);
            localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
            return booking;
        },
        updateBookingStatus: function (id, status) {
            const bookings = this.getBookings();
            const b = bookings.find(item => item.id === id);
            if (b) {
                b.status = status;
                localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
            }
            return b;
        },

        // Roommates
        getRoommates: function () {
            try { return JSON.parse(localStorage.getItem(ROOMMATES_KEY)) || initialRoommates; }
            catch (e) { return initialRoommates; }
        },
        getRoommateByName: function (name) {
            const roommates = this.getRoommates();
            return roommates.find(r => r.name.toLowerCase().trim() === name.toLowerCase().trim());
        },
        getConnections: function () {
            try { return JSON.parse(localStorage.getItem(CONNECTIONS_KEY)) || []; }
            catch (e) { return []; }
        },
        addConnection: function (conn) {
            const list = this.getConnections();
            conn.id = "CONN-" + Date.now();
            conn.date = new Date().toLocaleDateString();
            list.unshift(conn);
            localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(list));
            return conn;
        },

        // Complaints & Inquiries
        getComplaints: function () {
            try { return JSON.parse(localStorage.getItem(COMPLAINTS_KEY)) || initialComplaints; }
            catch (e) { return initialComplaints; }
        },
        addComplaint: function (comp) {
            const complaints = this.getComplaints();
            if (!comp.id) {
                comp.id = "CMP-" + Math.floor(300 + Math.random() * 700);
            }
            if (!comp.date) {
                comp.date = new Date().toISOString().split("T")[0];
            }
            if (!comp.status) {
                comp.status = "Pending";
            }
            complaints.unshift(comp);
            localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
            return comp;
        },
        updateComplaintStatus: function (id, status) {
            const complaints = this.getComplaints();
            const c = complaints.find(item => item.id === id);
            if (c) {
                c.status = status;
                localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
            }
            return c;
        },
        deleteComplaint: function (id) {
            let list = this.getComplaints();
            list = list.filter(c => c.id !== id);
            localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(list));
        },

        // Favorites
        getFavorites: function () {
            try { return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || []; }
            catch (e) { return []; }
        },
        toggleFavorite: function (item) {
            let favs = this.getFavorites();
            const idx = favs.findIndex(f => f.id === item.id && f.type === item.type);
            if (idx >= 0) {
                favs.splice(idx, 1);
                localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
                return false; // removed
            } else {
                favs.push(item);
                localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
                return true; // added
            }
        },
        isFavorite: function (id, type) {
            const favs = this.getFavorites();
            return favs.some(f => f.id === id && f.type === type);
        },

        // Update an existing user record (by id) and refresh currentUser if it's the same person
        updateUser: function (updatedUser) {
            const users = this.getUsers();
            const idx = users.findIndex(function (u) { return u.id === updatedUser.id; });
            if (idx >= 0) {
                users[idx] = Object.assign({}, users[idx], updatedUser);
                localStorage.setItem(USERS_KEY, JSON.stringify(users));
            }
            // Also refresh the current-user session so the navbar shows new name
            const current = this.getCurrentUser();
            if (current && current.id === updatedUser.id) {
                const merged = Object.assign({}, current, updatedUser);
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(merged));
            }
            return updatedUser;
        },

        // Update Navbar dynamically across all public pages
        updateNavbarAuth: function () {
            const user = this.getCurrentUser();
            const navButtons = document.querySelector(".nav-buttons");
            if (!navButtons) return;

            if (user) {
                let dashboardLink = "profile.html";
                let dashboardLabel = "My Profile";
                if (user.role === "admin") {
                    dashboardLink = "admin-dashboard.html";
                    dashboardLabel = "Admin Panel";
                } else if (user.role === "owner") {
                    dashboardLink = "owner-dashboard.html";
                    dashboardLabel = "Owner Panel";
                }

                navButtons.innerHTML = `
                    <div style="display:flex; align-items:center; gap:12px;">
                        <a href="${dashboardLink}" class="user-greeting-btn" style="display:inline-flex; align-items:center; gap:8px; background:#EFF6FF; color:#2563EB; padding:8px 14px; border-radius:8px; font-weight:600; font-size:14px; border:1px solid #BFDBFE;">
                            <i class="fa-solid fa-user-circle"></i>
                            <span>${user.name.split(" ")[0]} (${dashboardLabel})</span>
                        </a>
                        <button type="button" id="globalLogoutBtn" style="background:#EF4444; color:#fff; padding:8px 14px; border-radius:8px; font-weight:600; font-size:14px; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
                            <i class="fa-solid fa-right-from-bracket"></i>
                            <span>Logout</span>
                        </button>
                    </div>
                `;
                const logoutBtn = document.getElementById("globalLogoutBtn");
                if (logoutBtn) {
                    logoutBtn.addEventListener("click", () => {
                        this.logout();
                    });
                }
            } else {
                navButtons.innerHTML = `
                    <a href="login.html" class="login-btn">Login</a>
                    <a href="register.html" class="register-btn">Register</a>
                `;
            }
        }
    };

    // Auto update navbar on page ready
    document.addEventListener("DOMContentLoaded", function () {
        window.CoLiveDB.updateNavbarAuth();
    });

})();
