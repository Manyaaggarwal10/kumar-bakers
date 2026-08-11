import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound, ArrowLeft } from 'lucide-react';
import IcingDrip from '../components/IcingDrip.jsx';
import FloatingIcon from '../components/FloatingIcon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function AdminLogin() {
  const [digits, setDigits] = useState(Array(6).fill(''));
  const inputsRef = useRef([]);
  const { login, isLoggingIn } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const code = digits.join('');
  const isComplete = digits.every((d) => d !== '');

  const setDigit = (index, rawValue) => {
    const clean = rawValue.replace(/[^0-9]/g, '').slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    if (clean && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const onKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const onPaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array(6).fill('');
    pasted.split('').forEach((d, i) => {
      next[i] = d;
    });
    setDigits(next);
    inputsRef.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isComplete || isLoggingIn) return;
    try {
      await login(code);
      toast.success('Welcome back!');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.message || 'That code did not work. Please try again.');
      setDigits(Array(6).fill(''));
      inputsRef.current[0]?.focus();
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-cream-100 px-5 overflow-hidden">
      <FloatingIcon emoji="🥐" size={34} className="hidden sm:block absolute top-[14%] left-[10%]" />
      <FloatingIcon
        emoji="🍪"
        size={30}
        className="hidden sm:block absolute bottom-[16%] left-[16%]"
        animation="animate-float-slow"
        delay="0.5s"
      />
      <FloatingIcon
        emoji="🧁"
        size={32}
        className="hidden sm:block absolute top-[18%] right-[12%]"
        animation="animate-float-slow"
        delay="0.3s"
      />
      <FloatingIcon emoji="🍩" size={30} className="hidden sm:block absolute bottom-[20%] right-[10%]" delay="0.8s" />

      <Link
        to="/"
        className="absolute top-6 left-6 inline-flex items-center gap-1.5 text-choc-700 hover:text-toffee-600 font-semibold text-sm transition-colors"
      >
        <ArrowLeft size={16} /> Back home
      </Link>

      <div className="relative w-full max-w-sm">
        <div className="relative paper-card overflow-hidden pt-9">
          <IcingDrip color="#5C3A21" thickness={16} />

          <form onSubmit={handleSubmit} className="px-8 pb-9 pt-6 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-blush-200 flex items-center justify-center mb-4">
              <KeyRound size={26} className="text-choc-800" />
            </div>

            <h1 className="font-display text-2xl sm:text-3xl text-choc-900">Admin Login</h1>
            <p className="text-choc-700/80 text-sm mt-1.5 mb-7">Enter the 6-digit code to manage the menu</p>

            <div
              className="flex justify-center gap-2 sm:gap-2.5"
              role="group"
              aria-label="6 digit admin code"
              onPaste={onPaste}
            >
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={d}
                  aria-label={`Digit ${i + 1}`}
                  onChange={(e) => setDigit(i, e.target.value)}
                  onKeyDown={(e) => onKeyDown(i, e)}
                  className="w-10 h-12 sm:w-11 sm:h-14 text-center text-lg font-display font-semibold rounded-xl border-2 border-choc-800/15 bg-cream-200/60 text-choc-900 focus:border-toffee-500 focus:bg-cream-100 transition-colors"
                />
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <button type="submit" disabled={!isComplete || isLoggingIn} className="btn-primary w-full py-3 text-base">
                {isLoggingIn ? 'Logging in…' : 'Login'}
              </button>
              <Link
                to="/"
                className="w-full text-center text-choc-700 font-semibold text-sm py-2.5 rounded-full hover:bg-blush-200/50 transition-colors"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>

        <p className="text-center text-xs text-choc-700/60 mt-5">Staff access only · Kumar Bakers admin panel</p>
      </div>
    </div>
  );
}
