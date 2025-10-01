import React from 'react';
import './Skills.css';

const Skills = () => {
  const technicalSkills = [
    { category: "JS", items: ["REACT"] },
    { category: "CSS", items: ["HTML", "NOTLE JS", "JS"] }
  ];

  const softSkills = [
    "Tư duy sáng tạo",
    "Tinh thần trách nhiệm cao",
    "Khả năng làm việc nhóm hiệu quả",
    "Thích nghi nhanh với thay đổi"
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Kỹ Năng</h2>
        
        <div className="skills-intro">
          <p>
            Mình là một lập trình viên web ở giai đoạn khởi đầu sự nghiệp, có nền tảng về React cho front-end
            và kinh nghiệm làm việc với back-end bằng Node.js.
          </p>
        </div>

        <div className="skills-divider">
          <span></span>
        </div>

        <div className="skills-content">
          <div className="technical-skills">
            <h3 className="skills-subtitle">Công CỤ</h3>
            <p className="skills-description">
              Có kinh nghiệm sử dụng nhiều công cụ lập trình web hiện đại, 
              mình tập trung xây dựng các ứng dụng tương tác, dễ sử dụng và duy trì mã nguồn sạch, dễ bảo trì.
            </p>
            
            <div className="skills-grid">
              {technicalSkills.map((skillGroup, index) => (
                <div key={index} className="skill-group">
                  <h4 className="skill-category">{skillGroup.category}</h4>
                  <div className="skill-items">
                    {skillGroup.items.map((item, itemIndex) => (
                      <span key={itemIndex} className="skill-item">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-skills">
            <h3 className="skills-subtitle">Kỹ Năng Mềm</h3>
            <p className="skills-description">
              Kỹ năng giao tiếp, hợp tác và giải quyết vấn đề tốt, cùng thái độ chủ động và ham học hỏi,
              giúp mình dễ dàng thích nghi trong môi trường làm việc nhóm.
            </p>
            
            <div className="soft-skills-list">
              {softSkills.map((skill, index) => (
                <div key={index} className="soft-skill-item">
                  <span className="soft-skill-bullet">•</span>
                  <span className="soft-skill-text">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;