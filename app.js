// İmleç takip eden gölge efekti
const golge = document.querySelector('.imlec-golge');

if (golge) { // Sayfada .imlec-golge div'i varsa çalışması için güvenlik önlemi
    window.addEventListener('mousemove', (e) => {
        golge.style.left = e.pageX + 'px';
        golge.style.top = e.pageY + 'px';
    });
}




// Mobil Menü Açma / Kapatma Logosu ve Butonu
const menuToggle = document.querySelector('.menu-toggle');
const logoButton = document.querySelector('.logo');
const navLinks = document.querySelector('.nav-links');

// Ortak açma kapatma fonksiyonu
const menuyuAcKapat = (e) => {
    // Eğer logoya basıldıysa ve ekran PC boyutundaysa sayfa yenilensin (dropdown açılmasın)
    if (e.target.classList.contains('logo') && window.innerWidth > 768) {
        return; 
    }
    
    e.preventDefault(); // Sayfanın yukarı zıplamasını engeller
    navLinks.classList.toggle('aktif'); // 'aktif' sınıfını ekler/çıkarır
};

// Hem butona hem logoya tıklama olayı ekliyoruz
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', menuyuAcKapat);
}
if (logoButton && navLinks) {
    logoButton.addEventListener('click', menuyuAcKapat);
}