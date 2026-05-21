import "../styles/Login.css";

import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="phone-frame">
        <div className="status-bar">
          <span className="time">9:41</span>

          <div className="status-icons">
            <img src="/images/signal.svg" alt="signal" />

            <img src="/images/wifi.svg" alt="wifi" />

            <img src="/images/battery.svg" alt="battery" />
          </div>
        </div>

        <button className="back-button">
          <img src="/images/back.svg" alt="뒤로가기" />
        </button>

        <h1 className="title">로그인</h1>

        <div className="input-section">
          <div className="input-box">
            <label>이메일</label>

            <input type="text" placeholder="이메일을 입력해 주세요" />
          </div>

          <div className="input-box">
            <label>비밀번호</label>

            <input type="password" placeholder="비밀번호를 입력해주세요" />
          </div>
        </div>

        <button className="login-btn">로그인</button>

        <div className="sub-menu">
          <span>아이디 찾기</span>

          <span>|</span>

          <span>비밀번호 찾기</span>

          <span>|</span>

          <span className="signup-link" onClick={() => navigate("/signup")}>
            회원가입
          </span>
        </div>

        <div className="simple-login">
          <div className="line"></div>

          <span>간편 로그인</span>

          <div className="line"></div>
        </div>

        <button className="social-btn kakao">
          <img src="/images/kakao.svg" alt="카카오" />

          <span>카카오로 로그인</span>
        </button>

        <button className="social-btn naver">
          <img src="/images/naver.svg" alt="네이버" />

          <span>네이버로 로그인</span>
        </button>

        <button className="social-btn phone">전화번호로 로그인</button>

        <div className="home-indicator"></div>
      </div>
    </div>
  );
}

export default Login;
