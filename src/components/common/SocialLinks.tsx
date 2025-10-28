import React from 'react';

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/muhammad-ilham2005/',
    icon: 'fab fa-linkedin',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/MuhammadIlhamDev',
    icon: 'fab fa-github',
  },
];

const SocialLinks: React.FC = () => {
  return (
    <div className="flex items-center space-x-6">
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit my ${link.name} profile`}
          className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-2xl"
        >
          <i className={link.icon}></i>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;