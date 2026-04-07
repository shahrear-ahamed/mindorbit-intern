import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FcGoogle } from 'react-icons/fc';
import { SiSlack } from 'react-icons/si';
import { FiArrowRight } from 'react-icons/fi';
import { FaRocket } from 'react-icons/fa';
import { HiOutlineMap, HiOutlineSparkles, HiOutlineUsers } from 'react-icons/hi';
import Button from '../components/Button';
import Input from '../components/Input';
import PasswordStrength from '../components/PasswordStrength';
import { signUpSchema } from '../schemas/authSchemas';
import bgImage from '../assets/bg.jpg';

const SignUpPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signUpSchema) });

  const password = watch('password', '');

  const onSubmit = (data) => {
    let users;
    try {
      users = JSON.parse(localStorage.getItem('users') || '[]');
    } catch {
      users = [];
    }
    const emailExists = users.some(u => u.email === data.email);

    if (emailExists) {
      alert('An account with this email already exists.');
      return;
    }

    const userData = { name: data.name, email: data.email, password: data.password };
    const updatedUsers = [...users, userData];
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
    localStorage.setItem('activeSession', JSON.stringify({ email: data.email, expiresAt }));
    navigate('/');
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans overflow-hidden">
      {/* LEFT SECTION */}
      <div 
        className="hidden lg:flex relative text-white flex-col overflow-hidden bg-cover bg-center shrink-0 w-[420px] xl:w-[480px] 2xl:w-[500px] bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-primary z-0 mix-blend-multiply opacity-20"></div>
        <div className="absolute inset-0 bg-[#0F1123]/75 z-10"></div>
        
        {/* Padded inner container to guarantee spacing */}
        <div className="relative z-20 flex flex-col w-full h-full" style={{ padding: '48px' }}>
          {/* Top: Logo */}
          <div className="flex items-center gap-3.5 w-full">
            <span className="bg-primary w-9 h-9 rounded-xl flex items-center justify-center text-[19px] shadow-[0_4px_16px_rgba(92,66,241,0.5)]">
              <FaRocket className="text-white" />
            </span>
            <span className="text-[22px] font-bold tracking-tight">MindOrbit</span>
          </div>
          
          {/* Middle: Content */}
          <div className="flex-1 flex flex-col justify-center -mt-8">
            {/* Hero Text */}
            <div className="mb-[52px] max-w-[420px]">
              <h1 className="text-[40px] leading-[1.15] font-bold mb-5 tracking-[-0.02em]">Propel your productivity into a new orbit.</h1>
              <p className="text-[17px] text-[#D1D5DB] leading-relaxed">AI-first workspace designed for high-performing teams.</p>
            </div>

            {/* Features */}
            <div className="flex flex-col gap-10">
              {[
                { icon: HiOutlineMap, title: 'Smart Roadmaps', desc: 'Visual project tracking at light speed.' },
                { icon: HiOutlineSparkles, title: 'AI Summaries', desc: 'Condense hours of work into seconds.' },
                { icon: HiOutlineUsers, title: 'Team Sync', desc: 'Real-time collaboration across galaxies.' },
              ].map((Feature, idx) => (
                <div key={idx} className="flex gap-5 items-center">
                  <div className="bg-white/10 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center text-[22px] text-white shrink-0 border border-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                    <Feature.icon />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="text-[15px] font-bold mb-1 tracking-tight">{Feature.title}</h3>
                    <p className="text-[14px] text-[#9CA3AF] tracking-tight leading-snug">{Feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: Footer */}
          <div className="mt-auto">
            <p className="text-[13px] text-[#9CA3AF] font-medium tracking-tight">© 2024 MindOrbit Inc.</p>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION (Form) */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-white">
        <div className="w-full max-w-[400px]">
          {/* Header */}
          <div className="mb-6 text-center sm:text-left">
            <h2 className="text-[32px] font-bold text-text-main tracking-tight mb-1">Create your account</h2>
            <p className="text-[15px] text-text-muted">Join high-performing teams already in orbit.</p>
          </div>
          
          {/* Social Login */}
          <div className="flex flex-col sm:flex-row gap-3.5 mb-6">
            <button type="button" className="flex-1 h-[48px] flex items-center justify-center gap-2.5 rounded-md border border-border-main hover:bg-gray-50 transition-colors bg-white font-semibold text-[14px] text-text-main cursor-pointer">
              <FcGoogle className="text-[20px]" />
              Sign up with Google
            </button>
            <button type="button" className="flex-1 h-[48px] flex items-center justify-center gap-2.5 rounded-md border border-border-main hover:bg-gray-50 transition-colors bg-white font-semibold text-[14px] text-text-main cursor-pointer">
              <SiSlack color="#E01E5A" className="text-[18px]" />
              Sign up with Slack
            </button>
          </div>
          
          <div className="flex items-center gap-4 mb-6 before:flex-1 before:h-px before:bg-border-main before:content-[''] after:flex-1 after:h-px after:bg-border-main after:content-['']">
            <span className="text-[11px] font-bold text-primary tracking-[0.15em] uppercase">OR WITH EMAIL</span>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Full Name"
              placeholder="John Doe"
              error={errors.name}
              {...register('name')}
            />
            <Input
              label="Email"
              type="email"
              placeholder="name@company.com"
              error={errors.email}
              {...register('email')}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password}
              {...register('password')}
            />

            <PasswordStrength password={password} />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              error={errors.confirm}
              {...register('confirm')}
            />

            <div className="flex items-center mt-2 mb-1">
              <label className="relative flex items-center gap-2.5 cursor-pointer group mb-0 select-none">
                <input type="checkbox" required className="peer absolute opacity-0 w-0 h-0" />
                <div className="w-5 h-5 shrink-0 border-[1.5px] border-[#D1D5DB] rounded-full bg-white peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center transition-all">
                  <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-[14px] text-text-muted font-medium tracking-tight mt-px">
                  I agree to the <Link to="#" className="text-primary font-semibold hover:underline">Terms of Service</Link> and <Link to="#" className="text-primary font-semibold hover:underline">Privacy Policy</Link>.
                </span>
              </label>
            </div>
            
            <Button type="submit" variant="primary" fullWidth className="mt-1 h-[52px]">
              Create Account <FiArrowRight className="ml-1 text-[18px] transition-transform group-hover:translate-x-1" />
            </Button>
          </form>

          <p className="text-center text-[14px] text-text-muted font-medium tracking-tight mt-8">
            Already have an account? <Link to="/sign-in" className="text-primary font-bold transition-opacity hover:opacity-80 ml-1">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;