import React from 'react';

/**
 * Shared accessible button / anchor action component.
 */
export function Button({
  children,
  variant = 'primary-dark',
  href,
  onClick,
  type = 'button',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ariaLabel,
  disabled = false,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-body font-semibold text-[15px] leading-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] focus-visible:ring-offset-2 min-h-[44px] px-5 py-3 rounded-[11px] group';

  const variants = {
    'primary-dark':
      'bg-[#6366F1] hover:bg-[#5558E8] text-white shadow-[0_8px_24px_-8px_rgba(99,102,241,0.55)] focus-visible:ring-offset-[#080D1C]',
    'primary-light':
      'bg-[#4338CA] hover:bg-[#3730A3] text-white shadow-[0_8px_20px_-8px_rgba(67,56,202,0.45)] focus-visible:ring-offset-[#F7F8FC]',
    'secondary-dark':
      'bg-[#19243B]/80 hover:bg-[#19243B] text-[#FFFFFF] border border-white/15 hover:border-[#6366F1]/60 focus-visible:ring-offset-[#080D1C]',
    'secondary-light':
      'bg-white hover:bg-[#EEF0FF] text-[#111827] border border-[#DCE2EF] hover:border-[#4338CA]/40 focus-visible:ring-offset-[#F7F8FC]',
    ghost:
      'bg-transparent hover:bg-white/10 text-current px-3 py-2 rounded-[10px]',
  };

  const disabledCls = disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';
  const combined = `${base} ${variants[variant] || variants['primary-dark']} ${disabledCls} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={combined} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combined} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
