import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Music2, Eye, EyeOff } from 'lucide-react';

export function Login() {
  const [showPass, setShowPass] = useState(false);
  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo"><Music2 size={30} /> BeatDrop</Link>
        <h2>Entrar</h2>
        <p className="auth-sub">Bem-vindo de volta!</p>
        <div className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="seu@email.com" />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <div className="input-wrap">
              <input type={showPass ? 'text' : 'password'} placeholder="••••••••" />
              <button className="input-icon" onClick={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="auth-options">
            <label><input type="checkbox" /> Lembrar</label>
            <Link to="/forgot" className="forgot-link">Esqueceu a senha?</Link>
          </div>
          <button className="btn-primary btn-full">Entrar</button>
          <div className="auth-divider"><span>ou</span></div>
          <button className="btn-social"><span>G</span> Entrar com Google</button>
        </div>
        <p className="auth-switch">Não tem conta? <Link to="/register">Registrar</Link></p>
      </div>
    </div>
  );
}

export function Register() {
  const [showPass, setShowPass] = useState(false);
  const [userType, setUserType] = useState('artist');
  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo"><Music2 size={30} /> BeatDrop</Link>
        <h2>Criar Conta</h2>
        <p className="auth-sub">Grátis para sempre</p>
        <div className="user-type-toggle">
          <button className={userType === 'artist' ? 'active' : ''} onClick={() => setUserType('artist')}>
            🎤 Artista
          </button>
          <button className={userType === 'producer' ? 'active' : ''} onClick={() => setUserType('producer')}>
            🎛️ Produtor
          </button>
        </div>
        <div className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label>Nome</label>
              <input type="text" placeholder="Seu nome" />
            </div>
            <div className="form-group">
              <label>Sobrenome</label>
              <input type="text" placeholder="Seu sobrenome" />
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="seu@email.com" />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <div className="input-wrap">
              <input type={showPass ? 'text' : 'password'} placeholder="Min. 8 caracteres" />
              <button className="input-icon" onClick={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button className="btn-primary btn-full">Criar Conta</button>
          <div className="auth-divider"><span>ou</span></div>
          <button className="btn-social"><span>G</span> Registrar com Google</button>
        </div>
        <p className="auth-switch">Já tem conta? <Link to="/login">Entrar</Link></p>
      </div>
    </div>
  );
}
