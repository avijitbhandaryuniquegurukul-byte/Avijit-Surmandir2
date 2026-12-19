
AOS.init({
    once: true,
    duration: 750
});

const WHATSAPP_NUMBER = "919123616933"; 
const FACEBOOK_PAGE_URL = "https://facebook.com";
const INSTAGRAM_PAGE_URL = "https://instagram.com";

if(document.getElementById("fbLink")) document.getElementById("fbLink").href = FACEBOOK_PAGE_URL;
if(document.getElementById("igLink")) document.getElementById("igLink").href = INSTAGRAM_PAGE_URL;
if(document.getElementById("waDirectLink")) document.getElementById("waDirectLink").href = `https://whatsapp.com{WHATSAPP_NUMBER}`;

const products = [
    {
        id: 1,
        name: "হস্তনির্মিত সেতার (Sitar)",
        category: "sitar",
        categoryName: "সেতার",
        wood: "সিজন্ড তুন ও সেগুন কাঠ ও তুম্বা, সূক্ষ্ম কারুকাজযুক্ত",
        image: "https://wikimedia.org"
    },
    {
        id: 2,
        name: "ক্লাসিক্যাল তানপুরা (Tanpura)",
        category: "tanpura",
        categoryName: "তানপুরা",
        wood: "খাঁটি সিজন্ড তুন কাঠ, গভীর ও দীর্ঘস্থায়ী সুরের জন্য তৈরি",
        image: "https://wikimedia.org"
    },
    {
        id: 3,
        name: "প্রফেশনাল সরোদ (Sarod)",
        category: "sarod",
        categoryName: "সরোদ",
        wood: "এক খণ্ড তুন কাঠ, স্টিল প্লেট ও চামড়ার ছাউনি",
        image: "https://wikimedia.org"
    },
    {
        id: 4,
        name: "ঐতিহ্যবাহী এস্রাজ (Esraj)",
        category: "esraj",
        categoryName: "এস্রাজ",
        wood: "সিজন্ড তুন কাঠের নিখুঁত কাজ ও মধুর সুরযুক্ত প্রফেশনাল এস্রাজ",
        image: "https://wikimedia.org"
    },
    {
        id: 5,
        name: "ক্লাসিক্যাল সারেঙ্গী (Sarangi)",
        category: "sarangi",
        categoryName: "সারেঙ্গী",
        wood: "সিজন্ড তুন কাঠ ও তরফদার তারযুক্ত প্রফেশনাল মডেল",
        image: "https://wikimedia.org"
    },
    {
        id: 6,
        name: "হস্তনির্মিত দিলরুবা (Dilruba)",
        category: "dilruba",
        categoryName: "দিলরুবা",
        wood: "উন্নতমানের সেগুন ও তুন কাঠ এবং নিখুঁত ফ্রেট সেটিং",
        image: "https://wikimedia.org"
    },
    {
        id: 7,
        name: "ট্র্যাডিশনাল রাবাব (Rabab)",
        category: "rabab",
        categoryName: "রাবাব",
        wood: "খাঁটি তুন কাঠের খোদাই করা বডি ও গভীর সুর",
        image: "https://wikimedia.org"
    },
    {
        id: 8,
        name: "বাউল একতারা (Ektara)",
        category: "ektara",
        categoryName: "একতারা",
        wood: "লাউয়ের খোল, পাকা বাঁশ ও চামড়ার তৈরি ঐতিহ্যবাহী একতারা",
        image: "https://wikimedia.org"
    },
    {
        id: 9,
        name: "লোকসংগীতের দোতারা (Dotara)",
        category: "dotara",
        categoryName: "দোতারা",
        wood: "খাঁটি নিম ও তুন কাঠের তৈরি প্রফেশনাল দোতারা",
        image: "https://wikimedia.org"
    },
    {
        id: 10,
        name: "কনসার্ট সুরবাহার (Surbahar)",
        category: "surbahar",
        categoryName: "সুরবাহার",
        wood: "গভীর গমক ও মীড়ের জন্য বড় তুম্বা ও সেগুন কাঠের তৈরি",
        image: "https://wikimedia.org"
    }
];

const productGrid = document.getElementById("product-grid");

function displayProducts(items) {
    productGrid.innerHTML = "";
    items.forEach((item, index) => {
        const message = encodeURIComponent(`নমস্কার Avijit Surmandir! আমি "${item.name}" সম্পর্কে বিস্তারিত জানতে, দাম জিজ্ঞাসা করতে এবং সাউন্ড ভিডিও দেখতে চাই।`);
        const whatsappUrl = `https://whatsapp.com{WHATSAPP_NUMBER}&text=${message}`;

        const card = `
            <div class="product-card touch-anim" data-aos="fade-up" data-aos-delay="${index * 60}">
                <div class="img-wrapper">
                    <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='https://placehold.co{encodeURIComponent(item.categoryName)}';">
                </div>
                <div class="product-info">
                    <span class="category-tag">${item.categoryName}</span>
                    <h3>${item.name}</h3>
                    <p class="wood-spec">${item.wood}</p>
                    <a href="${whatsappUrl}" target="_blank" class="btn-whatsapp touch-anim">
                        <i class="fa-brands fa-whatsapp"></i> দাম জানতে ও সাউন্ড শুনতে WhatsApp করুন
                    </a>
                </div>
            </div>
        `;
        productGrid.innerHTML += card;
    });
}

function filterProducts(category, btnElement) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    btnElement.classList.add("active");

    if (category === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function sendCustomOrder(event) {
    event.preventDefault();
    const name = document.getElementById("custName").value;
    const phone = document.getElementById("custPhone").value;
    const city = document.getElementById("custCity").value;
    const instrument = document.getElementById("custInstrument").value;
    const details = document.getElementById("custDetails").value;

    const text = `নমস্কার Avijit Surmandir! আমি একটি কাস্টম বাদ্যযন্ত্র অর্ডার করতে চাই:\n\n• নাম: ${name}\n• ফোন: ${phone}\n• শহর/রাজ্য: ${city}\n• বাদ্যযন্ত্র: ${instrument}\n• বিবরণ: ${details}`;
    const url = `https://whatsapp.com{WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
    window.location.href = url;
}

const musicSymbols = ["♪", "♫", "♬", "♩", "𝄞"];
document.addEventListener("click", function (e) {
    const note = document.createElement("span");
    note.classList.add("touch-note-pop");
    note.innerText = musicSymbols[Math.floor(Math.random() * musicSymbols.length)];
    note.style.left = `${e.clientX}px`;
    note.style.top = `${e.clientY}px`;
    document.body.appendChild(note);
    setTimeout(() => note.remove(), 1100);

    const target = e.target.closest(".touch-anim");
    if (!target) return;

    const circle = document.createElement("span");
    const diameter = Math.max(target.clientWidth, target.clientHeight);
    const radius = diameter / 2;
    const rect = target.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add("ripple-wave");

    const oldRipple = target.querySelector(".ripple-wave");
    if (oldRipple) oldRipple.remove();

    target.appendChild(circle);
});

displayProducts(products);
