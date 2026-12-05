/**
 * =========================================================
 * WEDDING CONFIGURATION FILE
 * Chỉnh sửa toàn bộ thông tin cô dâu, chú rể, ngày cưới,
 * địa điểm, album ảnh và link Google Sheets tại đây.
 * =========================================================
 */
const WEDDING_CONFIG = {
  youtubeMusicUrl: "https://youtu.be/sBiSqt8k3U4?si=q-DrpJtqxesuZ0ti",
  musicVolume: 50 ,// Âm lượng từ 0 đến 100

  // 1. Thông tin Cô dâu & Chú rể
  monogram: "C & G",
  groomShortName: "Đinh Cường",
  brideShortName: "Hà Giang",
  groomFullName: "Đinh Văn Cường",
  brideFullName: "Nguyễn Hà Giang",

  // 2. Thời gian tổ chức (Định dạng ISO cho đồng hồ đếm ngược)
  weddingDateISO: "2026-12-27T17:00:00+07:00",
  displayDate: "27 . 12 . 2026",
  heroSubtitleDate: "SUNDAY, DECEMBER 27, 2026",
  heroLocation: "",
  lunarAndSolarDate: "Vào lúc 10:00 • Thứ Bảy, ngày 27 tháng 12 năm 2026",
  lunarDate: "(Tức ngày 19 tháng 11 năm Bính Ngọ)",
  rsvpDeadline: "Vui lòng xác nhận tham dự trước ngày 24.12.2026 để gia đình đón tiếp chu đáo nhất.",

  // 3. Thông tin Hai Gia Đình
  groomFather: "Ông Đinh Văn Thắng",
  groomMother: "Bà Trần Thị Mỵ",
  groomAddress: "Thôn Nam Tân - Xã Thanh Lâm - Tỉnh Ninh Bình",

  brideFather: "Ông Nguyễn Văn Hương",
  brideMother: "Bà Nguyễn Thị Thanh",
  brideAddress: "Tổ dân phố La Mát - Phường Châu Sơn - Tỉnh Ninh Bình",

  // 4. Địa điểm & Google Maps
  venueName: "Tư Gia Nhà Trai •",
  venueAddress: " Thôn Nam Tân - Xã Thanh Lâm - Tỉnh Ninh Bình",
  venueNote: "",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1578.3539610866574!2d105.90100826968258!3d20.448803255410997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDI2JzU1LjciTiAxMDXCsDU0JzA2LjAiRQ!5e1!3m2!1sen!2s!4v1796483774215!5m2!1sen!2s",
  googleMapsDirectionsUrl: "https://maps.app.goo.gl/C2ue8w6Pd7HFXiUh9",

  // 5. Hình ảnh chính (Khuyến nghị định dạng .webp)
  openingImage: "images/opening.webp",
  heroImage: "images/hero.webp",
  venueImage: "images/venue.webp",
  thankYouImage: "images/thankyou.webp",
  
  // 6. Câu chuyện tình yêu (Section 03)
  ourStory: [
    {
      milestone: "CHAPTER I • AUTUMN 2020",
      title: "First Meeting",
      description: "Tình yêu bắt đầu từ những điều bình dị nhất, giữa những năm tháng thanh xuân mà có lẽ sau này nhìn lại, chúng mình sẽ luôn mỉm cười khi nhớ về.",
      image: "images/story-1.webp"
    },
    {
      milestone: "CHAPTER II • WINTER 2023",
      title: "First Date",
      description: "Từ những ngày còn ngồi trên ghế nhà trường đến khi bắt đầu trưởng thành, chúng mình học cách thấu hiểu, sẻ chia, bao dung và cùng nhau bước tiếp.",
      image: "images/story-2.webp"
    },
    {
      milestone: "CHAPTER III • SUMMER 2025",
      title: "The Proposal",
      description: "Chúng mình nhận ra rằng tình yêu không chỉ là cảm xúc của những ngày đầu, mà còn là sự lựa chọn đồng hành qua năm tháng.",
      image: "images/story-3.webp"
    },
    {
      milestone: "CHAPTER IV • OCTOBER 2026",
      title: "Forever Begins",
      description: "Ngày hôm nay, không còn là những lời hẹn của tuổi học trò, mà là lời hẹn cùng nhau xây dựng một mái ấm, cùng sẻ chia những niềm vui, nỗi buồn và những chặng đường phía trước.",
      image: "images/story-4.webp"
    }
  ],

  // 7. Lịch trình lễ cưới (Section 06)
  events: [
    {
      icon: "rings",
      time: "08:30 AM • 27.12.2026",
      title: "Lễ Vu Quy",
      location: "Tư gia Nhà Gái • ",
      description: "Nghi thức gia tiên ấm cúng và lời chúc phúc từ hai bên gia đình."
    },
    {
      icon: "arch",
      time: "10:00 AM • 27.12.2026",
      title: "Đón Khách & Lễ Thành Hôn",
      location: "Tư Gia Nhà Trai •",
      description: "Buổi lễ trang trọng với sự chứng kiến của gia đình, bạn bè và những người thân yêu, nơi chúng tôi trao nhau lời thề trọn đời."
    },
    {
      icon: "toast",
      time: "18:30 PM • 26.12.2026",
      title: "Tiệc Tối Thân Mật",
      location: " Tại tư gia nhà trai & nhà gái • ",
      description: "Một buổi tối ấm cúng bên những người bạn và gia đình thân thiết, nơi chúng tôi cùng nhau nâng ly chúc mừng tình yêu và hạnh phúc mới."
    }
  ],

  // 8. Album ảnh Editorial Masonry (Section 08)
  gallery: [
    { src: "images/gallery-1.webp", caption: "Ánh nắng chiều qua mái vòm trắng Địa Trung Hải" },
    { src: "images/gallery-2.webp", caption: "Khoảnh khắc bình yên bên nhau" },
    { src: "images/gallery-3.webp", caption: "Váy lụa trắng sữa mềm mại trong gió biển" },
    { src: "images/gallery-4.webp", caption: "Bó hoa hồng trắng và cành olive thanh khiết" },
    { src: "images/gallery-5.webp", caption: "Bước đi cùng nhau trên bậc thang đá trắng" },
    { src: "images/gallery-6.webp", caption: "Hoàng hôn buông xuống trên vịnh biển" }
  ],

  // 9. URL Google Apps Script Web App (/exec) để lưu RSVP vào Google Sheets.
  // Deploy mã trong google-apps-script.gs, sau đó dán URL Web App vào đây.
  rsvpGoogleSheetsUrl: "https://script.google.com/macros/s/AKfycbxRMmty21l_CnPSr1oeIfo7SRHWTeQjxWQDsQK_yScRJI9_EBiocYJu8JT5UrrmFi8i_g/exec"
  
  
};