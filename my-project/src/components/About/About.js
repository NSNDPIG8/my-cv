import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          {/* Bên trái: Text */}
          <div className="about-text">
            <p>
              Xin chào! Tôi là <strong>Tôn Thất Thành</strong>, một lập trình viên web đam mê 
              sáng tạo với trái tim hướng về công nghệ.
            </p>
            <p>
              Tôi bắt đầu con đường lập trình từ sự tò mò khi muốn tự tay tạo ra một trang web cá nhân. Ban đầu chỉ là thay đổi vài dòng chữ, nhưng càng tìm hiểu tôi càng nhận ra sức mạnh của lập trình: biến ý tưởng nhỏ bé thành sản phẩm thực sự. Hành trình học tập và trải nghiệm của tôi gắn liền với các dự án thực tế, nơi tôi rèn luyện khả năng giải quyết vấn đề và phát triển kỹ năng.
            </p>
          </div>

          {/* Bên phải: Info */}
          <div className="about-info">
            <div className="info-item"><strong>Name:</strong> Tôn Thất Thành</div>
            <div className="info-item"><strong>Email:</strong> thatthanh888@gmail.com</div>
            <div className="info-item"><strong>Location:</strong> Thành phố Huế</div>
            <div className="info-item"><strong>Education:</strong> Trường Đại Học Khoa Học - Đại Học Huế</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
