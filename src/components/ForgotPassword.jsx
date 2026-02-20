import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { sendResetCode, resetPassword } from '../services/api';
import './ForgotPassword.css';

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: 发送验证码, 2: 重置密码, 3: 成功
  const [formData, setFormData] = useState({
    email: '',
    code: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('请输入有效的邮箱地址');
      return;
    }

    setLoading(true);

    try {
      await sendResetCode(formData.email);
      setStep(2);
    } catch (err) {
      setError(err.message || '发送验证码失败');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.code || formData.code.length !== 6) {
      setError('请输入 6 位验证码');
      return;
    }
    if (!formData.newPassword || formData.newPassword.length < 8) {
      setError('新密码至少需要 8 个字符');
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setLoading(true);

    try {
      await resetPassword(formData.email, formData.code, formData.newPassword);
      setStep(3);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.message || '重置密码失败');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
      setFormData(prev => ({ ...prev, code: '', newPassword: '', confirmPassword: '' }));
      setError('');
    } else {
      navigate('/login');
    }
  };

  if (step === 3) {
    return (
      <div className="forgot-password-container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>密码重置成功！</h2>
          <p>正在跳转到登录页面...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <h2>{step === 1 ? '找回密码' : '重置密码'}</h2>
        {error && <div className="error-message">{error}</div>}

        {step === 1 && (
          <form onSubmit={handleSendCode}>
            <div className="form-group">
              <label htmlFor="email">邮箱地址</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="请输入注册时的邮箱"
                disabled={loading}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '发送中...' : '发送验证码'}
            </button>

            <div className="form-footer">
              <button type="button" className="btn-link" onClick={handleBack}>
                返回登录
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword}>
            <div className="form-group">
              <label>验证码</label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleChange}
                required
                placeholder="请输入邮箱收到的 6 位验证码"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">新密码</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                required
                placeholder="至少 8 个字符"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">确认新密码</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="再次输入新密码"
                disabled={loading}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '重置中...' : '重置密码'}
            </button>

            <div className="form-footer">
              <button type="button" className="btn-link" onClick={handleBack}>
                返回上一步
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
