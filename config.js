// Đường dẫn tính từ noel.html. Dùng images: [] để thiệp chạy không có ảnh.
window.NOEL_CONFIG = {
    images: [],
    messages: [
        "Merry Christmas",
        "Giáng sinh an lành",
        "Giáng sinh vui vẻ",
        "Mong bạn luôn hạnh phúc",
        "Yêu thương mùa Giáng sinh",
    ],
    letter: `Giáng sinh này, mong bạn luôn ấm áp, bình an và hạnh phúc.

Cảm ơn bạn đã đến và làm những ngày bình thường trở nên thật đặc biệt.

Merry Christmas!`,

    music: "./assets/music/music.mp3",
    palette: "xanhbac",
    textFallSpeed: 1,
};

const cardSettings = {"messages":["Merry Christmas","TEAM BAY","Mint☘️38","Phong","KiênGióTai","HuLa","VieVie","Phước Phở","HuyHoàng","Em Hùng","Hắc Long","Lão Tôn"," Nhung☘️Ngố","Amily","BlackCat","Black","Bon2025","KuĐạt","Huỳnh Thanh","Văn An","Tiến Dũng","Heo","Đức Phạm","NTPhong","Văn Toàn","ACE"],"textFallSpeed":1,"letter":"","images":["./assets/user_images_0.jpg","./assets/user_images_1.jpg","./assets/user_images_2.jpg"],"palette":"xanhbac","music":"./assets/user_music.mp3"};
window.NOEL_CONFIG = {
    ...window.NOEL_CONFIG,
    ...cardSettings,
    music: cardSettings.music || window.NOEL_CONFIG.music,
};
