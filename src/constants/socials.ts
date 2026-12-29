import { GithubIcon } from "@/components/atoms/icons/Github";
import { InstagramIcon } from "@/components/atoms/icons/Instagram";
import { LinkedinIcon } from "@/components/atoms/icons/Linkedin";
import type { SocialLink } from "@/interface/molecules/socials";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    link: "https://github.com/wicahma",
    label: "GitHub profile",
    color: "var(--caution)",
    delay: 0,
    icon: GithubIcon,
    iconClassName: "text-[var(--caution)] aspect-auto md:w-10 w-6.25",
  },
  {
    id: "linkedin",
    link: "https://www.linkedin.com/in/u-diama/",
    label: "LinkedIn profile",
    color: "var(--blue-deep)",
    delay: 0.3,
    icon: LinkedinIcon,
    iconClassName: "text-[var(--blue-deep)] aspect-auto md:w-10 w-6.25",
  },
  {
    id: "instagram",
    link: "https://www.instagram.com/diama.dev/",
    label: "Instagram profile",
    color: "var(--danger-soft)",
    delay: 0.6,
    icon: InstagramIcon,
    iconClassName: "text-[var(--danger-soft)] aspect-auto md:w-10 w-6.25",
  },
];
