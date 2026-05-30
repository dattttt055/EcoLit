/* ============================================================
   ECOLIT - FILE JAVASCRIPT CHÍNH
   Sinh viên: Trương Thanh Đạt | MSSV: DH52300436
   Lớp: D23_TH04 | Nhóm 9 Thứ 7 Ca 3

   Các chức năng chính:
   1. Giỏ hàng thực tế — lưu vào localStorage
   2. Hiển thị badge số lượng giỏ hàng trên header
   3. Load và render trang cart.html từ localStorage
   4. Tăng/giảm số lượng → tự cập nhật tổng tiền
   5. Xóa sản phẩm khỏi giỏ
   6. Xác thực form đăng nhập (email + mật khẩu)
   7. Xác thực form liên hệ
   8. Đăng ký bản tin
   ============================================================ */

/* ============================================================
   PHẦN 1 — CẤU HÌNH DỮ LIỆU SẢN PHẨM MẪU
   Dữ liệu giả lập để thêm vào giỏ từ shop/detail
   ============================================================ */

/* Danh sách sản phẩm mẫu (giả lập database) */
var danhSachSanPham = {
  'sp1': { id: 'sp1', ten: 'Hà Thanh Hải Yến', tacGia: 'Quất Tử Bất Toan', gia: 199000, giaCu: 299000 },
  'sp2': { id: 'sp2', ten: 'Đời Sống Bí Ẩn Của Cây',   tacGia: 'Peter Wohlleben', gia: 240000, giaCu: 320000 },
  'sp3': { id: 'sp3', ten: 'Hồ Điệp Và Kình Ngư',        tacGia: 'Tuế Kiến',    gia: 189000, giaCu: 250000 },
  'sp4': { id: 'sp4', ten: 'Không Gia Đình',  tacGia: 'Hector Malot',      gia: 299000, giaCu: 380000 },
  'sp5': { id: 'sp5', ten: 'Beartown - Thị Trấn Nhỏ, Giấc Mơ Lớn', tacGia: 'Fredrik Backman',       gia: 210000, giaCu: 280000 },
  
};

/* ============================================================
   PHẦN 2 — HÀM TIỆN ÍCH GIỎ HÀNG (localStorage)
   ============================================================ */

/*
  Hàm layGioHang:
  Đọc giỏ hàng từ localStorage, trả về mảng sản phẩm
  Nếu chưa có thì trả về mảng rỗng []
*/
function layGioHang() {
  var chuoi = localStorage.getItem('ecolit_gio_hang');
  if (chuoi) {
    return JSON.parse(chuoi);
  }
  return [];
}

/*
  Hàm luuGioHang:
  Lưu mảng giỏ hàng vào localStorage dưới dạng chuỗi JSON
  Tham số: mangGioHang — mảng [{id, ten, tacGia, gia, soLuong}]
*/
function luuGioHang(mangGioHang) {
  localStorage.setItem('ecolit_gio_hang', JSON.stringify(mangGioHang));
}

/*
  Hàm demTongSoLuong:
  Đếm tổng số lượng tất cả sản phẩm trong giỏ
  (Dùng để hiện lên badge trên nút giỏ hàng)
*/
function demTongSoLuong() {
  var gioHang = layGioHang();
  var tong = 0;
  for (var i = 0; i < gioHang.length; i++) {
    tong = tong + gioHang[i].soLuong;
  }
  return tong;
}

/*
  Hàm capNhatBadgeGioHang:
  Cập nhật số hiển thị trên vòng tròn đỏ badge giỏ hàng
  Gọi hàm này sau mỗi thay đổi giỏ hàng
*/
function capNhatBadgeGioHang() {
  var badge = document.getElementById('badge-gio-hang');
  if (badge) {
    var tong = demTongSoLuong();
    badge.textContent = tong;
    /* Ẩn badge nếu giỏ trống */
    if (tong === 0) {
      badge.style.display = 'none';
    } else {
      badge.style.display = 'flex';
    }
  }
}

/* ============================================================
   PHẦN 3 — THÊM SẢN PHẨM VÀO GIỎ HÀNG
   ============================================================ */

/*
  Hàm themVaoGio:
  - Lấy id sản phẩm
  - Kiểm tra nếu đã có trong giỏ thì tăng số lượng
  - Nếu chưa có thì thêm mới với soLuong = 1
  - Lưu lại vào localStorage
  - Cập nhật badge
  - Hiện thông báo cho người dùng

  Tham số: idSanPham — chuỗi id như 'sp1', 'sp2'...
*/
function themVaoGio(idSanPham) {
  /* Lấy thông tin sản phẩm từ danh sách mẫu */
  var sanPham = danhSachSanPham[idSanPham];
  if (!sanPham) {
    alert('⚠ Không tìm thấy sản phẩm!');
    return;
  }

  /* Lấy giỏ hàng hiện tại */
  var gioHang = layGioHang();

  /* Kiểm tra sản phẩm đã có trong giỏ chưa */
  var daCoTrongGio = false;
  for (var i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id === idSanPham) {
      /* Đã có → tăng số lượng lên 1 */
      gioHang[i].soLuong = gioHang[i].soLuong + 1;
      daCoTrongGio = true;
      break;
    }
  }

  /* Chưa có → thêm mới vào giỏ */
  if (!daCoTrongGio) {
    var spMoi = {
      id:       sanPham.id,
      ten:      sanPham.ten,
      tacGia:   sanPham.tacGia,
      gia:      sanPham.gia,
      giaCu:    sanPham.giaCu,
      soLuong:  1
    };
    gioHang.push(spMoi);
  }

  /* Lưu giỏ hàng đã cập nhật */
  luuGioHang(gioHang);

  /* Cập nhật badge số lượng trên header */
  capNhatBadgeGioHang();

  /* Thông báo thành công */
  alert('🛒 Đã thêm "' + sanPham.ten + '" vào giỏ hàng!');
}

/* ============================================================
   PHẦN 4 — RENDER TRANG GIỎ HÀNG (cart.html)
   ============================================================ */

/*
  Hàm dinhDangTien:
  Chuyển số nguyên thành chuỗi tiền tệ Việt Nam
  Ví dụ: 199000 → "199.000₫"
*/
function dinhDangTien(so) {
  return so.toLocaleString('vi-VN') + '₫';
}

/*
  Hàm tinhTongTien:
  Duyệt qua tất cả sản phẩm trong giỏ
  Nhân đơn giá × số lượng rồi cộng lại
*/
function tinhTongTien(gioHang) {
  var tong = 0;
  for (var i = 0; i < gioHang.length; i++) {
    tong = tong + (gioHang[i].gia * gioHang[i].soLuong);
  }
  return tong;
}

/*
  Hàm capNhatTongTien:
  Tính lại và cập nhật các ô hiển thị tổng tiền
  Gọi hàm này mỗi khi số lượng sản phẩm thay đổi
*/
function capNhatTongTien() {
  var gioHang = layGioHang();
  var tongTien = tinhTongTien(gioHang);

  /* Cập nhật ô tạm tính */
  var oTamTinh = document.getElementById('tam-tinh');
  if (oTamTinh) {
    oTamTinh.textContent = dinhDangTien(tongTien);
  }

  /* Cập nhật ô tổng cộng */
  var oTongCong = document.getElementById('tong-cong');
  if (oTongCong) {
    oTongCong.textContent = dinhDangTien(tongTien);
  }

  /* Cập nhật nút thanh toán (hiện số tiền) */
  var nutThanhToan = document.getElementById('nut-thanh-toan');
  if (nutThanhToan) {
    nutThanhToan.textContent = '✅ Đặt hàng ngay — ' + dinhDangTien(tongTien);
  }
}

/*
  Hàm tangSoLuong:
  Tăng số lượng sản phẩm có id = idSanPham lên 1
  Lưu lại → cập nhật hiển thị → cập nhật tổng tiền
*/
function tangSoLuong(idSanPham) {
  var gioHang = layGioHang();
  for (var i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id === idSanPham) {
      gioHang[i].soLuong = gioHang[i].soLuong + 1;
      break;
    }
  }
  luuGioHang(gioHang);
  capNhatBadgeGioHang();

  /* Cập nhật ô input số lượng trên giao diện */
  var oNhap = document.getElementById('sl-' + idSanPham);
  if (oNhap) {
    oNhap.value = parseInt(oNhap.value) + 1;
  }

  /* Cập nhật thành tiền dòng đó */
  capNhatThanhTienDong(idSanPham);

  /* Cập nhật tổng tiền ngay lập tức */
  capNhatTongTien();
}

/*
  Hàm giamSoLuong:
  Giảm số lượng xuống 1 (không được < 1)
  Nếu = 0 thì hỏi xóa luôn không
*/
function giamSoLuong(idSanPham) {
  var gioHang = layGioHang();
  for (var i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id === idSanPham) {
      if (gioHang[i].soLuong > 1) {
        gioHang[i].soLuong = gioHang[i].soLuong - 1;
      }
      /* Không giảm xuống dưới 1 */
      break;
    }
  }
  luuGioHang(gioHang);
  capNhatBadgeGioHang();

  /* Cập nhật ô input */
  var oNhap = document.getElementById('sl-' + idSanPham);
  if (oNhap) {
    var soHienTai = parseInt(oNhap.value);
    if (soHienTai > 1) {
      oNhap.value = soHienTai - 1;
    }
  }

  /* Cập nhật thành tiền và tổng tiền */
  capNhatThanhTienDong(idSanPham);
  capNhatTongTien();
}

/*
  Hàm capNhatThanhTienDong:
  Tính lại thành tiền (đơn giá × số lượng) cho một dòng sp
*/
function capNhatThanhTienDong(idSanPham) {
  var gioHang = layGioHang();
  for (var i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id === idSanPham) {
      var thanhTien = gioHang[i].gia * gioHang[i].soLuong;
      var oThanhTien = document.getElementById('tt-' + idSanPham);
      if (oThanhTien) {
        oThanhTien.textContent = dinhDangTien(thanhTien);
      }
      break;
    }
  }
}

/*
  Hàm xoaSanPham:
  Xóa sản phẩm có id = idSanPham khỏi giỏ hàng
  Sau đó render lại trang giỏ hàng
*/
function xoaSanPham(idSanPham) {
  var xacNhan = confirm('❓ Bạn muốn xóa sản phẩm này khỏi giỏ hàng?');
  if (!xacNhan) { return; }

  var gioHang = layGioHang();
  var gioHangMoi = [];

  /* Lọc bỏ sản phẩm cần xóa */
  for (var i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id !== idSanPham) {
      gioHangMoi.push(gioHang[i]);
    }
  }

  luuGioHang(gioHangMoi);
  capNhatBadgeGioHang();

  /* Render lại toàn bộ giỏ hàng */
  renderGioHang();
}

/*
  Hàm renderGioHang:
  Đọc localStorage và vẽ lại bảng sản phẩm trong giỏ
  Hiện "Giỏ hàng trống" nếu không có sản phẩm
*/
/*
  Hàm renderGioHang:
  Đọc localStorage và vẽ lại bảng sản phẩm trong giỏ
*/
function renderGioHang() {
  var khuVucGio = document.getElementById('khu-vuc-gio-hang');
  if (!khuVucGio) { return; } 

  var gioHang = layGioHang();

  /* 1. Xử lý khi giỏ trống */
  if (gioHang.length === 0) {
    khuVucGio.innerHTML = '<div class="gio-trong" style="text-align:center; padding:50px;">🛒 Giỏ hàng của bạn đang trống!</div>';
    var tomTat = document.getElementById('khoi-tom-tat');
    if (tomTat) { tomTat.style.display = 'none'; }
    return;
  }

  /* 2. Hiển thị lại khối tóm tắt nếu có hàng */
  var tomTat = document.getElementById('khoi-tom-tat');
  if (tomTat) { tomTat.style.display = 'block'; }

  /* 3. Tạo khung bảng */
  var htmlBang = `
    <div class="tieu-de-bang" style="display:grid; grid-template-columns: 100px 2fr 1fr 1fr 1fr 50px; align-items:center; padding:10px; border-bottom:2px solid #eee;">
      <span>Ảnh</span><span>Tên sản phẩm</span><span>Đơn giá</span><span>Số lượng</span><span>Thành tiền</span><span>Xóa</span>
    </div>`;

  /* 4. Vẽ từng dòng sản phẩm */
  /* Duyệt qua từng sản phẩm trong giỏ */
/* Duyệt qua từng sản phẩm trong giỏ */
for (var i = 0; i < gioHang.length; i++) {
  var sp = gioHang[i];
  var thanhTien = sp.gia * sp.soLuong;

  htmlBang +=
    '<div class="dong-san-pham">' +
      /* Cột ảnh */
      '<div class="anh-gia" style="width:80px;height:80px;">' +
        '<img src="images/hinh' + sp.id + '.jpg" alt="Ảnh SP" style="width:100%;height:100%;object-fit:cover;">' +
      '</div>' +

      /* Cột tên: Phải viết đúng cú pháp: '...HTML...' + biến + '...HTML...' */
      '<div>' +
        '<div class="ten-sp-gio">' + sp.ten + '</div>' +
        '<div class="tac-gia-gio">' + sp.tacGia + '</div>' +
      '</div>' +

      /* Cột đơn giá */
      '<div style="font-weight:700;color:#e53935;">' + dinhDangTien(sp.gia) + '</div>' +

      /* Cột số lượng */
      '<div class="hop-sl-gio">' +
        '<button class="btn-tang-giam" onclick="giamSoLuong(\'' + sp.id + '\')">−</button>' +
        '<input class="o-so-luong" id="sl-' + sp.id + '" type="number" value="' + sp.soLuong + '" min="1" readonly />' +
        '<button class="btn-tang-giam" onclick="tangSoLuong(\'' + sp.id + '\')">+</button>' +
      '</div>' +

      /* Cột thành tiền */
      '<div class="tong-tien-sp" id="tt-' + sp.id + '" style="font-weight:700;">' + dinhDangTien(thanhTien) + '</div>' +

      /* Cột nút xóa */
      '<button class="btn-xoa-sp" onclick="xoaSanPham(\'' + sp.id + '\')">✕</button>' +
    '</div>';
}

  khuVucGio.innerHTML = htmlBang;
  capNhatTongTien();
}

/* ============================================================
   PHẦN 5 — XÁC THỰC FORM ĐĂNG NHẬP
   ============================================================ */

/*
  Hàm kiemTraEmail:
  Kiểm tra chuỗi email có đúng định dạng không
  dùng regex đơn giản: phải có @ và .
*/
function kiemTraEmail(email) {
  /* Regex kiểm tra email cơ bản */
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/*
  Hàm hienLoi:
  Hiện thông báo lỗi dưới input
  Thêm class 'hien' và 'loi-vien' cho input
*/
function hienLoi(idLoi, idInput, noiDung) {
  var spanLoi = document.getElementById(idLoi);
  var oInput  = document.getElementById(idInput);
  if (spanLoi) {
    spanLoi.textContent = noiDung;
    spanLoi.classList.add('hien');
  }
  if (oInput) {
    oInput.classList.add('loi-vien');
  }
}

/*
  Hàm anLoi:
  Ẩn thông báo lỗi, xóa viền đỏ
*/
function anLoi(idLoi, idInput) {
  var spanLoi = document.getElementById(idLoi);
  var oInput  = document.getElementById(idInput);
  if (spanLoi) {
    spanLoi.classList.remove('hien');
  }
  if (oInput) {
    oInput.classList.remove('loi-vien');
  }
}

/*
  Hàm xacThucDangNhap:
  Kiểm tra email và mật khẩu khi submit form đăng nhập
  - Email trống → lỗi "Vui lòng nhập email!"
  - Email sai định dạng → lỗi "Vui lòng nhập đúng định dạng email!"
  - Mật khẩu trống → lỗi "Vui lòng nhập mật khẩu!"
  - Mật khẩu < 6 ký tự → lỗi "Mật khẩu phải có ít nhất 6 ký tự!"
*/
function xacThucDangNhap(suKien) {
  suKien.preventDefault();

  var email   = document.getElementById('email-dang-nhap').value.trim();
  var matKhau = document.getElementById('mat-khau-dang-nhap').value.trim();
  var hopLe   = true;

  /* --- Kiểm tra Email --- */
  if (email === '') {
    hienLoi('loi-email-dn', 'email-dang-nhap', '⚠ Vui lòng nhập địa chỉ email!');
    hopLe = false;
  } else if (!kiemTraEmail(email)) {
    hienLoi('loi-email-dn', 'email-dang-nhap', '⚠ Vui lòng nhập đúng định dạng email! (VD: ten@gmail.com)');
    hopLe = false;
  } else {
    anLoi('loi-email-dn', 'email-dang-nhap');
  }

  /* --- Kiểm tra Mật khẩu --- */
  if (matKhau === '') {
    hienLoi('loi-mat-khau-dn', 'mat-khau-dang-nhap', '⚠ Vui lòng nhập mật khẩu!');
    hopLe = false;
  } else if (matKhau.length < 6) {
    hienLoi('loi-mat-khau-dn', 'mat-khau-dang-nhap', '⚠ Mật khẩu phải có ít nhất 6 ký tự!');
    hopLe = false;
  } else {
    anLoi('loi-mat-khau-dn', 'mat-khau-dang-nhap');
  }

  /* --- Nếu hợp lệ → thông báo thành công --- */
  if (hopLe) {
    alert('✅ Đăng nhập thành công! Chào mừng bạn đến với EcoLit 🌿');
  }
}

/* ============================================================
   PHẦN 6 — XÁC THỰC FORM LIÊN HỆ
   ============================================================ */

/*
  Hàm xacThucLienHe:
  Kiểm tra 3 trường: Họ tên, Email, Lời nhắn
*/
function xacThucLienHe(suKien) {
  suKien.preventDefault();

  var hoTen   = document.getElementById('ho-ten-lh').value.trim();
  var email   = document.getElementById('email-lh').value.trim();
  var loiNhan = document.getElementById('loi-nhan-lh').value.trim();
  var hopLe   = true;

  /* Kiểm tra Họ tên */
  if (hoTen === '') {
    hienLoi('loi-ho-ten', 'ho-ten-lh', '⚠ Vui lòng nhập Họ và tên!');
    hopLe = false;
  } else {
    anLoi('loi-ho-ten', 'ho-ten-lh');
  }

  /* Kiểm tra Email */
  if (email === '') {
    hienLoi('loi-email-lh-span', 'email-lh', '⚠ Vui lòng nhập địa chỉ email!');
    hopLe = false;
  } else if (!kiemTraEmail(email)) {
    hienLoi('loi-email-lh-span', 'email-lh', '⚠ Vui lòng nhập đúng định dạng email!');
    hopLe = false;
  } else {
    anLoi('loi-email-lh-span', 'email-lh');
  }

  /* Kiểm tra Lời nhắn */
  if (loiNhan === '') {
    hienLoi('loi-loi-nhan', 'loi-nhan-lh', '⚠ Vui lòng nhập nội dung lời nhắn!');
    hopLe = false;
  } else {
    anLoi('loi-loi-nhan', 'loi-nhan-lh');
  }

  /* Thành công */
  if (hopLe) {
    alert('✅ Gửi liên hệ thành công! EcoLit sẽ phản hồi trong vòng 24 giờ.');
    suKien.target.reset();
  }
}

/* ============================================================
   PHẦN 7 — ĐĂNG KÝ BẢN TIN
   ============================================================ */

/*
  Hàm xuLyBanTin:
  Kiểm tra email bản tin và hiện thông báo
*/
function xuLyBanTin(suKien) {
  suKien.preventDefault();
  var oEmail = suKien.target.querySelector('input[type="email"]');
  var email  = oEmail ? oEmail.value.trim() : '';

  if (email === '') {
    alert('⚠ Vui lòng nhập địa chỉ email để đăng ký!');
    return;
  }
  if (!kiemTraEmail(email)) {
    alert('⚠ Vui lòng nhập đúng định dạng email! (VD: ten@gmail.com)');
    return;
  }

  alert('✅ Đăng ký bản tin thành công! Cảm ơn bạn đã theo dõi EcoLit 🌿');
  suKien.target.reset();
}

/* ============================================================
   PHẦN 8 — GẮN SỰ KIỆN KHI TRANG TẢI XONG
   DOMContentLoaded đảm bảo HTML đã render đầy đủ
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* --- 8.1 Cập nhật badge giỏ hàng ở mọi trang --- */
  capNhatBadgeGioHang();

  /* --- 8.2 Trang cart.html: Render giỏ hàng từ localStorage --- */
  var khuVucGio = document.getElementById('khu-vuc-gio-hang');
  if (khuVucGio) {
    renderGioHang();
  }

  /* --- 8.3 Gắn form đăng nhập --- */
  var formDangNhap = document.getElementById('form-dang-nhap');
  if (formDangNhap) {
    formDangNhap.addEventListener('submit', xacThucDangNhap);
  }

  /* --- 8.4 Gắn form liên hệ --- */
  var formLienHe = document.getElementById('form-lien-he');
  if (formLienHe) {
    formLienHe.addEventListener('submit', xacThucLienHe);
  }

  /* --- 8.5 Gắn tất cả form bản tin --- */
  var tatCaFormBanTin = document.querySelectorAll('.form-ban-tin');
  for (var i = 0; i < tatCaFormBanTin.length; i++) {
    tatCaFormBanTin[i].addEventListener('submit', xuLyBanTin);
  }

  /* --- 8.6 Gắn các nút "Thêm vào giỏ" trên shop/index --- */
  /* Dùng data-id để lấy id sản phẩm */
  var tatCaNutThem = document.querySelectorAll('.btn-them-gio[data-id]');
  for (var j = 0; j < tatCaNutThem.length; j++) {
    tatCaNutThem[j].addEventListener('click', function () {
      var idSp = this.getAttribute('data-id');
      themVaoGio(idSp);
    });
  }

  /* --- 8.7 Nút tăng/giảm ở trang detail.html --- */
  var nutTangDetail = document.getElementById('btn-tang-detail');
  var nutGiamDetail = document.getElementById('btn-giam-detail');
  var oSlDetail     = document.getElementById('so-luong-detail');

  if (nutTangDetail && oSlDetail) {
    nutTangDetail.addEventListener('click', function () {
      oSlDetail.value = parseInt(oSlDetail.value) + 1;
    });
  }
  if (nutGiamDetail && oSlDetail) {
    nutGiamDetail.addEventListener('click', function () {
      if (parseInt(oSlDetail.value) > 1) {
        oSlDetail.value = parseInt(oSlDetail.value) - 1;
      }
    });
  }

  /* --- 8.8 Nút "Thêm vào giỏ" ở detail.html --- */
  var nutThemDetail = document.getElementById('btn-them-gio-detail');
  if (nutThemDetail) {
    nutThemDetail.addEventListener('click', function () {
      var idSp = this.getAttribute('data-id');
      if (idSp) {
        themVaoGio(idSp);
      }
    });
  }

  /* --- 8.9 Nút thanh toán ở cart.html --- */
  var nutThanhToan = document.getElementById('nut-thanh-toan');
  if (nutThanhToan) {
    nutThanhToan.addEventListener('click', function () {
      var gioHang = layGioHang();
      if (gioHang.length === 0) {
        alert('⚠ Giỏ hàng trống! Vui lòng thêm sản phẩm trước.');
        return;
      }
      var xacNhan = confirm('🎉 Xác nhận đặt hàng?\nTổng tiền: ' + dinhDangTien(tinhTongTien(gioHang)));
      if (xacNhan) {
        /* Xóa giỏ hàng sau khi đặt thành công */
        localStorage.removeItem('ecolit_gio_hang');
        capNhatBadgeGioHang();
        alert('✅ Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại EcoLit 🌿\nChúng tôi sẽ liên hệ xác nhận trong 30 phút.');
        renderGioHang();
      }
    });
  }

}); /* Kết thúc DOMContentLoaded */