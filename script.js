// script.js

// 1. Lấy các phần tử cần thao tác trong HTML
const catImg = document.querySelector('.cat-img');
const titleText = document.querySelector('.title');
const btnYes = document.querySelector('.btn--yes');
const btnNo = document.querySelector('.btn--no');
const buttonsDiv = document.querySelector('.buttons');
const backgroundMusic = document.getElementById('background-music'); // LẤY PHẦN TỬ AUDIO

// --- 2. DỮ LIỆU CÁC TRẠNG THÁI (SLIDES 1 -> 6) ---
const slidesData = [
    { 
        imgSrc: "https://media.giphy.com/media/SVkhYVCi8fKPKvypi6/giphy.gif",
        noText: "Hong=) Biến",
        yesFontSize: "16px" 
    },
    { 
        imgSrc: "img/cat-1.jpg", 
        noText: "An bít lỗi rồi mà😭😭", 
        yesFontSize: "25.6px" 
    },
    { 
        imgSrc: "img/cat-2.jpg", 
        noText: "Bảo Trân tha lõi đuyy nhee🥹", 
        yesFontSize: "40.96px" 
    },
    { 
        imgSrc: "img/cat-3.jpg", 
        noText: "Đừng bơ nữa mờ🥹An xin lõii", 
        yesFontSize: "65.536px" 
    },
    { 
        imgSrc: "img/cat-4.jpg", 
        noText: "Cười lên rùi tha lõi cho An dới🥰", 
        yesFontSize: "104.858px" 
    },
    { 
        imgSrc: "img/cat-5.jpg", 
        noText: "hoiii mòoo 😭 khóc lụt nhà lun áaa", 
        yesFontSize: "167.773px" 
    }
];

// Trạng thái cuối cùng (Slide 7: Được chấp nhận)
const finalState = {
    imgSrc: "img/cat-yes.jpg",
    title: "Aaaaa=>> tuỵt dờii hí hí=))) :33"
};


let currentSlideIndex = 0; 
const totalSlides = slidesData.length; 

// HÀM PHÁT NHẠC (Sẽ chạy khi người dùng nhấn nút lần đầu tiên)
function playMusic() {
    if (backgroundMusic) {
        backgroundMusic.play().catch(error => {
            console.log("Không thể tự động phát nhạc:", error); 
        });
    }
}


// --- 3. HÀM CẬP NHẬT GIAO DIỆN ---
function updateSlide() {
    if (currentSlideIndex < totalSlides) {
        const data = slidesData[currentSlideIndex];
        
        catImg.src = data.imgSrc;
        btnNo.textContent = data.noText;
        btnYes.style.fontSize = data.yesFontSize; 
        
        buttonsDiv.classList.remove('hidden'); 
        titleText.innerHTML = 'An xin lõi maaa tha lỗi cho An nhee😭<br><span>BTran hong chọn hoặc thoát là tha lỗi cho An ròi nhee😭</span>';
        
    } else {
        // Chuyển sang Slide 7
        catImg.src = finalState.imgSrc;
        titleText.innerHTML = finalState.title;
        buttonsDiv.classList.add('hidden'); 
    }
}


// --- 4. GÁN SỰ KIỆN NÚT BẤM ---

// Sự kiện khi nhấn nút "Không bao giờ" (nút đỏ)
btnNo.addEventListener('click', function() {
    playMusic(); // KÍCH HOẠT NHẠC
    if (currentSlideIndex < totalSlides) {
        currentSlideIndex++; 
        updateSlide();
    }
});


// Sự kiện khi nhấn nút "Em chấp nhận" (nút xanh)
btnYes.addEventListener('click', function() {
    playMusic(); // KÍCH HOẠT NHẠC
    currentSlideIndex = totalSlides; 
    updateSlide();
});

// Khởi tạo trạng thái ban đầu
updateSlide();