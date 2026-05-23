/* ==========================================================================
   SENOID REVERSE 12 - Premium Interactive Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Initialize Before & After Slider
    initBeforeAfterSlider();

    // 3. Initialize Scroll Animations (Fade-in on scroll)
    initScrollAnimations();
});

// ==========================================================================
// BEFORE & AFTER SLIDER LOGIC
// ==========================================================================
function initBeforeAfterSlider() {
    const container = document.querySelector('.comparison-slider-container');
    if (!container) return;

    const afterImage = container.querySelector('.slider-image-after');
    const handle = container.querySelector('.slider-handle');
    let isDragging = false;

    // Helper function to update slider positions
    function updateSlider(clientX) {
        const rect = container.getBoundingClientRect();
        const offsetX = clientX - rect.left;
        let percentage = (offsetX / rect.width) * 100;

        // Apply boundary constraints (0% to 100%)
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;

        // Apply visual updates
        afterImage.style.width = `${percentage}%`;
        handle.style.left = `${percentage}%`;
    }

    // Mouse Events
    handle.addEventListener('mousedown', (e) => {
        isDragging = true;
        e.preventDefault();
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSlider(e.clientX);
    });

    // Touch Events (Mobile support)
    handle.addEventListener('touchstart', (e) => {
        isDragging = true;
    }, { passive: true });

    window.addEventListener('touchend', () => {
        isDragging = false;
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        if (e.touches.length > 0) {
            updateSlider(e.touches[0].clientX);
        }
    }, { passive: true });

    // Optional: Allow clicking anywhere on the slider container to snap
    container.addEventListener('click', (e) => {
        // Prevent trigger if clicking directly on handle button
        if (e.target.closest('.slider-handle')) return;
        updateSlider(e.clientX);
    });
}

// ==========================================================================
// SCROLL REVEAL ANIMATIONS (IntersectionObserver)
// ==========================================================================
function initScrollAnimations() {
    const animElements = document.querySelectorAll(
        '.quick-link-card, .comparison-slider-container, .product-card, .tab-panel-inner, .review-card'
    );

    // Apply initial state class via JS so page loads clean without JS issues
    animElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                observer.unobserve(el); // Animate only once
            }
        });
    }, observerOptions);

    animElements.forEach(el => observer.observe(el));
}

// ==========================================================================
// INGREDIENTS TAB SWITCH SYSTEM
// ==========================================================================
window.switchTab = function(event, tabId) {
    const tabsContainer = event.target.closest('.ingredients-section');
    if (!tabsContainer) return;

    // Toggle active classes on tab buttons
    const buttons = tabsContainer.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Toggle active classes on panels
    const panels = tabsContainer.querySelectorAll('.tab-panel');
    panels.forEach(panel => panel.classList.remove('active'));

    const activePanel = document.getElementById(tabId);
    if (activePanel) {
        activePanel.classList.add('active');
        // Re-trigger micro animations if needed
    }
};

// ==========================================================================
// PRODUCT MODAL DETAILS SYSTEM
// ==========================================================================
const productDatabase = {
    mist: {
        title: "세노이드 루미너스 샤인 미스트",
        vol: "100ml / 3.38 fl. oz.",
        price: "38,000원",
        bgClass: "left-bottle",
        tagline: "미스트처럼 가볍게 분사되고 세럼처럼 팽팽하고 묵직하게 스며드는 하이브리드 세럼.",
        description: "영양 가득 핑크빛 오일층과 수분 진정 세럼층이 황금 비율로 결합된 2층상 하이브리드 미스트입니다. 흔들어 뿌리는 순간 미세하게 안개 분사되어 즉각적인 피부 속건조 해결은 물론 끈적임 없는 물광 광채막을 씌워줍니다.",
        ingredients: ["6종 히알루론산", "PDRN", "저분자 콜라겐", "병풀추출물", "알란토인", "식물성 스쿠알란"],
        routine: [
            "피부가 건조함을 느낄 때 혹은 세안 직후 가볍게 흔들어 오일층과 세럼층을 고르게 섞어줍니다.",
            "얼굴에서 20cm 정도 거리를 두고 눈을 감은 상태로 3~4회 골고루 분사합니다.",
            "뿌린 후 가볍게 톡톡 두드려 흡수시키거나 자연 건조하여 윤기 보호막을 생성합니다."
        ]
    },
    cream: {
        title: "세노이드 네오 다이아 크림 200만 샷",
        vol: "50ml / 1.69 fl. oz.",
        price: "79,000원",
        bgClass: "middle-bottle",
        tagline: "200,0000 샷의 네오 스피큘이 피부 속 세포 자생 주기를 혁신적으로 깨우는 하이-클리니컬 크림.",
        description: "피부과 미세침 탄력 시술 원리를 담았습니다. 특허받은 고순도 네오 스피큘(Neo-Spicule)이 무너진 피부 장벽을 직접 뚫어 연어 PDRN과 초저분자 콜라겐을 깊숙한 진피층까지 다이렉트로 침투시킵니다. 주름 개선 및 늘어난 탄력 리프팅에 극대화된 임상 결과를 보장합니다.",
        ingredients: ["네오 스피큘(200만 샷)", "연어 PDRN", "저분자 콜라겐", "BSASM 복합체", "세라마이드NP", "아데노신"],
        routine: [
            "저녁 기초 스킨케어 마지막 단계에서 적당량을 덜어 이마, 양 볼, 턱에 골고루 도포합니다.",
            "피부결을 따라 손바닥이나 손가락 끝으로 미세침 성분이 잘 스며들도록 지그시 꾹꾹 누르며 마사지합니다.",
            "바르는 순간 미세하게 따끔거리는 자극은 유효 성분이 진피 속으로 안착하는 지극히 건강한 신호입니다."
        ]
    },
    essence: {
        title: "세노이드 디아 퍼밍 에센스",
        vol: "50ml / 1.69 fl. oz.",
        price: "62,000원",
        bgClass: "right-bottle",
        tagline: "미세 디아 스피큘과 핑크빛 콜라겐 캡슐이 팽팽하게 무너진 얼굴 각도와 밀도를 잡아주는 볼륨 에센스.",
        description: "투명하고 쫀쫀한 포뮬러 속 핑크 캡슐에 PDRN과 저분자 콜라겐을 가득 담았습니다. 롤링 시 캡슐이 활성 상태로 톡톡 터지며 미세 디아 스피큘(Dia-Spicule) 통로를 타고 틈새 없이 밀착 흡수되어 꺼진 부위(눈가, 볼, 팔자)에 강력한 볼륨감을 선사합니다.",
        ingredients: ["디아 스피큘", "PDRN 활성 캡슐", "초저분자 콜라겐", "6종 히알루론산", "비타민 C", "알란토인"],
        routine: [
            "미스트 세럼 사용 후, 크림 전 단계에서 펌핑하여 얼굴 전체에 골고루 발라줍니다.",
            "핑크 캡슐이 완전히 터져 스며들 때까지 손끝으로 부드럽게 롤링하며 흡수시켜 줍니다.",
            "목 주름 부위도 아래에서 위쪽 방향으로 가볍게 쓸어 올리듯 발라주면 더욱 효과적입니다."
        ]
    }
};

window.openProductModal = function(productId) {
    const modal = document.getElementById('product-modal');
    if (!modal) return;

    const data = productDatabase[productId];
    if (!data) return;

    // Generate Modal Body Content
    const bodyContent = `
        <div class="modal-product-header">
            <div class="modal-img-placeholder" style="background-image: url('assets/products.jpg'); background-size: 260%; ${
                productId === 'mist' ? 'background-position: 8% 50%;' :
                productId === 'cream' ? 'background-position: 50% 50%;' :
                'background-position: 92% 50%;'
            }"></div>
            <div class="modal-product-title">
                <h2>${data.title}</h2>
                <span class="p-vol">${data.vol}</span><br>
                <span class="modal-price-tag">${data.price}</span>
            </div>
        </div>

        <p class="modal-text" style="font-weight: 700; color: #fff; margin-bottom: 8px;">"${data.tagline}"</p>
        <p class="modal-text" style="margin-bottom: 16px;">${data.description}</p>

        <h4 class="modal-section-title">핵심 성분</h4>
        <div class="modal-ingredients-list">
            ${data.ingredients.map(ing => `<span class="modal-ing-tag">${ing}</span>`).join('')}
        </div>

        <h4 class="modal-section-title">올바른 사용 루틴</h4>
        <ul class="modal-routine-list">
            ${data.routine.map((step, idx) => `
                <li>
                    <i data-lucide="check-circle" style="width:16px; height:16px; margin-top:2px;"></i>
                    <span><strong>Step ${idx + 1}:</strong> ${step}</span>
                </li>
            `).join('')}
        </ul>

        <a href="https://smartstore.naver.com" target="_blank" class="btn-modal-buy">
            <i data-lucide="shopping-bag" style="width: 16px; height: 16px;"></i> 공식 스토어에서 혜택받고 구매하기
        </a>
    `;

    const modalBody = modal.querySelector('.modal-body');
    modalBody.innerHTML = bodyContent;

    // Re-initialize Lucide icons inside the modal
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Show Modal with Animation
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
};

window.closeProductModal = function() {
    const modal = document.getElementById('product-modal');
    if (!modal) return;

    modal.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable background scroll
};
