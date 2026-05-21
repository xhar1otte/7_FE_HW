import "../styles/Signup.css";

import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="signup-page">
      <div className="phone-frame">
        <div className="status-bar">
          <span className="time">9:41</span>

          <div className="status-icons">
            <img src="/images/signal.svg" alt="signal" />

            <img src="/images/wifi.svg" alt="wifi" />

            <img src="/images/battery.svg" alt="battery" />
          </div>
        </div>

        <button className="back-button" onClick={() => navigate("/")}>
          <img src="/images/back.svg" alt="뒤로가기" />
        </button>

        <h1 className="title">회원가입</h1>

        <div className="signup-input-section">
          <div className="input-box">
            <label>이메일</label>

            <input type="text" placeholder="이메일을 입력해 주세요" />
          </div>

          <div className="input-box">
            <label>비밀번호</label>

            <input
              type="password"
              placeholder="8 ~ 20자 영문 대,소문자, 숫자, 특수문자 조합"
            />
          </div>

          <div className="input-box">
            <label>비밀번호 확인</label>

            <input
              type="password"
              placeholder="8 ~ 20자 영문 대,소문자, 숫자, 특수문자 조합"
            />
          </div>

          <div className="input-box">
            <label>이름</label>

            <input type="text" placeholder="이름을 입력해주세요" />
          </div>
        </div>

        <div className="section">
          <h3>회원 선택</h3>

          <label className="custom-radio">
            <div className="custom-check">
              <img src="/images/check.svg" alt="check" />
            </div>

            <span>일반</span>
          </label>

          <label className="custom-radio">
            <div className="custom-check">
              <img src="/images/check.svg" alt="check" />
            </div>

            <span>환자</span>
          </label>

          <label className="custom-radio">
            <div className="custom-check">
              <img src="/images/check.svg" alt="check" />
            </div>

            <span>선택하지 않음</span>
          </label>
        </div>

        <div className="section">
          <h3>알람 받기(선택)</h3>

          <label className="custom-radio">
            <div className="custom-check">
              <img src="/images/check.svg" alt="check" />
            </div>

            <span>동의</span>
          </label>

          <label className="custom-radio">
            <div className="custom-check">
              <img src="/images/check.svg" alt="check" />
            </div>

            <span>미동의</span>
          </label>

          <p className="notice-text">동의하시면 카드뉴스 알림이 전송됩니다.</p>
        </div>

        <div className="section">
          <h3>약관 동의</h3>

          <label className="check-item">
            <div className="terms-left">
              <div className="custom-check">
                <img src="/images/check.svg" alt="check" />
              </div>

              <span>전체 동의합니다</span>
            </div>
          </label>
          <div className="divider"></div>

          <label className="check-item terms">
            <div className="terms-left">
              <div className="custom-check">
                <img src="/images/check.svg" alt="check" />
              </div>

              <span>이용약관에 동의합니다 (필수)</span>
            </div>

            <span className="view-text">내용보기</span>
          </label>

          <label className="check-item terms">
            <div className="terms-left">
              <div className="custom-check">
                <img src="/images/check.svg" alt="check" />
              </div>

              <span>개인정보 수집 및 이용에 동의합니다 (필수)</span>
            </div>

            <span className="view-text">내용보기</span>
          </label>

          <label className="check-item">
            <div className="terms-left">
              <div className="custom-check">
                <img src="/images/check.svg" alt="check" />
              </div>

              <span>위치정보 수집에 동의합니다 (선택)</span>
            </div>
          </label>
        </div>

        <button className="signup-btn">회원가입하기</button>

        <div className="home-indicator"></div>
      </div>
    </div>
  );
}

export default Signup;
