export const siteConfig = {
  companyName: 'Công ty Cổ Phần Dược Phẩm Hiệp Bách Niên',
  companyNameEn: 'Hiep Bach Nien Pharmaceutical Joint Stock Company',
  
  // Hotline chính hiển thị trên Header, Footer & Liên hệ
  hotline: '028 2226 8737 - 9',
  hotlineRaw: '02822268737',
  hotlineLabel: '028 2226 8737 - 9',
  
  email: 'hiepbachnien.vn@hbnpharma.com.vn',
  website: 'www.hbnpharma.com.vn',
  
  // Trụ sở / Văn phòng TP.HCM
  officeHcm: {
    titleVi: 'Văn Phòng TP.HCM',
    titleEn: 'Ho Chi Minh City Office',
    addressVi: 'Tầng 3, Tòa nhà Văn phòng LICOGI 9, Số 35, Đường số 2, Phường An Khánh, Tp. Hồ Chí Minh',
    addressEn: '3rd Floor, LICOGI 9 Office Building, 35 2nd Street, An Khanh Ward, Thu Duc City, HCMC',
    phone: '028 2226 8737 - 9',
    phoneRaw: '02822268737',
  },

  // Chi nhánh / Văn phòng Hà Nội
  officeHn: {
    titleVi: 'Văn Phòng Hà Nội',
    titleEn: 'Hanoi Office',
    addressVi: '456 Trần Duy Hưng, Phường Trung Hòa, Quận Cầu Giấy, Hà Nội',
    addressEn: '456 Tran Duy Hung, Trung Hoa, Cau Giay, Hanoi',
    phone: '(024) 3987 6543',
    phoneRaw: '+842439876543',
  },

  // Mạng xã hội
  social: {
    facebook: 'https://facebook.com/hbnpharma',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  },
  workingHours: 'Thứ Hai - Thứ Sáu: 08:00 - 17:00',
};

export type SiteConfig = typeof siteConfig;
