document.addEventListener("DOMContentLoaded", () => {
    const idForm = document.getElementById("identity-form");

    if (idForm) {
        idForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // استخدام sessionStorage لمسح البيانات فور إغلاق علامة التبويب
            sessionStorage.setItem("astro_name", document.getElementById("user-name").value);
            sessionStorage.setItem("astro_wristband", document.getElementById("user-wristband").value);
            sessionStorage.setItem("astro_destination", document.getElementById("user-destination").value);
            sessionStorage.setItem("astro_registered", "true");
            
            alert("🎉 تم ربط بصمتك وتنشيط السوار وتحديد الوجهة بنجاح! البوابة جاهزة الآن.");
            window.location.href = "index.html"; 
        });
    }
});