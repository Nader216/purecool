console.log("✅ PURE COOL Website Loaded Successfully");

// Snow Effect
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    
    // أنواع مختلفة من رموز الثلج
    const snowChars = ['❄', '❅', '❆', '✽', '❉', '❊'];
    snowflake.textContent = snowChars[Math.floor(Math.random() * snowChars.length)];
    
    // حجم عشوائي بين 12px و 26px
    const size = Math.random() * 14 + 12;
    snowflake.style.fontSize = `${size}px`;
    
    // موقع أفقي عشوائي
    snowflake.style.left = `${Math.random() * 100}vw`;
    
    // مدة سقوط عشوائية (7 إلى 15 ثانية)
    const duration = Math.random() * 8 + 7;
    snowflake.style.animationDuration = `${duration}s`;
    
    // شفافية عشوائية
    snowflake.style.opacity = Math.random() * 0.7 + 0.5;
    
    document.body.appendChild(snowflake);
    
    // حذف الثلجة بعد انتهاء الأنيميشن
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000 + 2000);
}

// تشغيل تأثير الثلج
setInterval(createSnowflake, 110);

// إنشاء ثلج فوري عند تحميل الصفحة
for (let i = 0; i < 30; i++) {
    setTimeout(createSnowflake, i * 70);
}
