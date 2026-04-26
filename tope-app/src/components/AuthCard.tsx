import React, { useState } from 'react';
import qrcodeImage from '../assets/qrcode.jpg';

interface AuthCardProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const AuthCard: React.FC<AuthCardProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [authMode, setAuthMode] = useState<'wechat' | 'email'>('wechat');
  const [emailPrefix, setEmailPrefix] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);
  const [isEmailVerifying, setIsEmailVerifying] = useState(false);
  // 首次微信扫码标记，目前为了满足功能，暂时注释掉
  // const [isFirstWechatScan, setIsFirstWechatScan] = useState(true);
  // 后续可以根据实际需求恢复使用
  const isFirstWechatScan = true;

  if (!isOpen) return null;

  const handleWechatScan = () => {
    if (isFirstWechatScan) {
      // 首次微信扫码后跳转到邮箱验证
      setIsEmailVerifying(true);
      setAuthMode('email');
    } else {
      // 非首次扫码直接登录成功
      onLoginSuccess();
      onClose();
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAgreed) {
      alert('请阅读并同意隐私政策与用户协议');
      return;
    }
    // 模拟邮箱验证或登录
    onLoginSuccess();
    onClose();
  };

  return (
    <div className="auth-overlay">
      <div className="auth-card">
        <button className="auth-close" onClick={onClose}>
          ×
        </button>
        
        {!isEmailVerifying ? (
          <>
            <h2>欢迎使用 TOPE 自习室</h2>
            
            {authMode === 'wechat' && (
              <div className="auth-section">
                <h3>微信扫码登录/注册</h3>
                <div className="wechat-qrcode">
                  <div className="qrcode-container">
                    <img src={qrcodeImage} alt="微信扫码登录" className="qrcode-image" />
                  </div>
                  <p>请使用微信扫描二维码</p>
                  <button 
                    className="btn-primary" 
                    onClick={handleWechatScan}
                  >
                    已扫码，确认登录
                  </button>
                </div>
              </div>
            )}

            <div className="auth-divider">
              <span>或</span>
            </div>

            {authMode === 'email' && (
              <div className="auth-section">
                <h3>人大邮箱登录/注册</h3>
                <form onSubmit={handleEmailSubmit} className="email-form">
                  <div className="form-group">
                    <label>邮箱账号</label>
                    <div className="email-input-group">
                      <input
                        type="text"
                        value={emailPrefix}
                        onChange={(e) => setEmailPrefix(e.target.value)}
                        placeholder="请输入学号/工号"
                        required
                      />
                      <span className="email-suffix">@ruc.edu.cn</span>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>验证码</label>
                    <div className="verification-group">
                      <input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        placeholder="请输入6位验证码"
                        required
                      />
                      <button type="button" className="btn-secondary">
                        获取验证码
                      </button>
                    </div>
                  </div>
                  
                  <div className="form-group agreement">
                    <label htmlFor="agreement" className="agreement-label">
                      <input
                        type="checkbox"
                        id="agreement"
                        checked={isAgreed}
                        onChange={(e) => setIsAgreed(e.target.checked)}
                        required
                      />
                      我已阅读并同意 <a href="#">《隐私政策》</a> 和 <a href="#">《用户协议》</a>
                    </label>
                  </div>
                  
                  <button type="submit" className="btn-primary">
                    登录/注册
                  </button>
                </form>
              </div>
            )}

            <div className="auth-mode-switch">
              {authMode === 'wechat' ? (
                <p>使用人大邮箱登录？
                  <a href="#" onClick={() => setAuthMode('email')}>点击切换</a>
                </p>
              ) : (
                <p>使用微信扫码登录？
                  <a href="#" onClick={() => setAuthMode('wechat')}>点击切换</a>
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="email-verification">
            <h3>邮箱验证</h3>
            <p>为了确保账号安全，请验证您的人大邮箱</p>
            <form onSubmit={handleEmailSubmit} className="email-form">
              <div className="form-group">
                <label>人大邮箱</label>
                <div className="email-input-group">
                  <input
                    type="text"
                    value={emailPrefix}
                    onChange={(e) => setEmailPrefix(e.target.value)}
                    placeholder="请输入学号/工号"
                    required
                  />
                  <span className="email-suffix">@ruc.edu.cn</span>
                </div>
              </div>
              
              <div className="form-group">
                <label>验证码</label>
                <div className="verification-group">
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="请输入6位验证码"
                    required
                  />
                  <button type="button" className="btn-secondary">
                    获取验证码
                  </button>
                </div>
              </div>
              
              <div className="form-group agreement">
                <label htmlFor="verify-agreement" className="agreement-label">
                  <input
                    type="checkbox"
                    id="verify-agreement"
                    checked={isAgreed}
                    onChange={(e) => setIsAgreed(e.target.checked)}
                    required
                  />
                  我已阅读并同意 <a href="#">《隐私政策》</a> 和 <a href="#">《用户协议》</a>
                </label>
              </div>
              
              <button type="submit" className="btn-primary">
                完成验证
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthCard;