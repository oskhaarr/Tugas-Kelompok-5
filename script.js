// PINDAH HALAMAN

function showPage(pageName) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    document.getElementById(pageName).classList.remove("hidden");

    let buttons = document.querySelectorAll("nav button");

    buttons.forEach(function(button) {
        button.classList.remove("active");
    });

    let activeButton = document.querySelector(
        `nav button[onclick="showPage('${pageName}')"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }
}


// LOGIN ADMIN

function openAdmin() {

    document.getElementById("website").classList.add("hidden");

    document.getElementById("admin").classList.remove("hidden");

}


// KEMBALI KE WEBSITE

function closeAdmin() {

    document.getElementById("admin").classList.add("hidden");

    document.getElementById("website").classList.remove("hidden");

    showPage("home");

}


// PENCARIAN BARANG

let search = document.getElementById("search");

search.addEventListener("input", function() {

    let keyword = search.value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        let name = product.querySelector("h4").innerText.toLowerCase();

        if (name.includes(keyword)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


// FILTER KATEGORI

document.getElementById("filter").addEventListener("change", function() {

    let category = this.value;

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        if (category === "all" || product.dataset.category === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


// DETAIL BARANG

function detail(name) {

    alert("Informasi Barang: " + name +
    "\nSilakan hubungi counter Lost and Found untuk informasi lebih lanjut.");

}


// FORM LAPOR BARANG

document.getElementById("reportForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Laporan berhasil dikirim! Terima kasih telah menggunakan FINDIT.");

    this.reset();

});


// SETUJUI CLAIM

function approve(button) {

    let confirmation = confirm("Apakah kamu yakin ingin menyetujui klaim ini?");

    if (confirmation) {

        let count = document.getElementById("returned");

        count.innerText = Number(count.innerText) + 1;

        button.parentElement.remove();

        alert("Klaim berhasil disetujui!");

    }

}


// TOLAK CLAIM

function reject(button) {

    let confirmation = confirm("Apakah kamu yakin ingin menolak klaim ini?");

    if (confirmation) {

        button.parentElement.remove();

        alert("Klaim telah ditolak.");

    }

}