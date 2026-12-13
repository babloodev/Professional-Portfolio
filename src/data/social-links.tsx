import { Linkedin, Github, Code2, Terminal, MessageSquare } from 'lucide-react';
import { profile } from './profile';

export const socialLinks = [
  {
    name: "LinkedIn",
    url: profile.linkedin,
    icon: <Linkedin className="w-5 h-5" />,
    color: "bg-[#0077B5]"
  },
  {
    name: "GitHub",
    url: profile.github,
    icon: <Github className="w-5 h-5" />,
    color: "bg-[#333]"
  },
  {
    name: "HackerRank",
    url: "https://www.hackerrank.com/profile/bablooqa",
    icon: <Code2 className="w-5 h-5" />,
    color: "bg-[#2EC866]"
  },
  {
    name: "Code360",
    url: "https://www.naukri.com/code360/profile/bablooqa",
    icon: <Terminal className="w-5 h-5" />,
    color: "bg-[#FF7555]"
  },
  {
    name: "WhatsApp",
    url: `https://wa.me/${profile.whatsappNumber}?text=Hi%20Babloo`,
    icon: <MessageSquare className="w-5 h-5" />,
    color: "bg-[#25D366]"
  }
];