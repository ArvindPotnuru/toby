type IconProps = {
  className?: string;
};

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function YelpIcon({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M20.16 12.594l-2.995.839a.437.437 0 0 1-.381-.703l1.772-2.381a1.089 1.089 0 0 0-.587-1.737l-.141-.039a1.087 1.087 0 0 0-1.367.476l-1.414 2.426a.44.44 0 0 1-.393.235l-6.203-1.215a1.087 1.087 0 0 0-1.228.715l-.215.906a1.09 1.09 0 0 0 .204 1.083l2.03 2.135a.44.44 0 0 1 .075.472l-2.841 1.973a1.09 1.09 0 0 0-.392 1.721l.117.104a1.088 1.088 0 0 0 1.416-.109l2.49-1.647a.436.436 0 0 1 .497.027l.837 1.993a1.088 1.088 0 0 0 1.72.548l.13-.089a1.091 1.091 0 0 0 .505-1.325l-1.258-2.998a.437.437 0 0 1 .405-.549l2.946-.812a1.09 1.09 0 0 0 .79-1.326l-.07-.248a1.092 1.092 0 0 0-1.386-.794zM9.862 3.801l1.256 5.339a.44.44 0 0 1-.578.48L3.799 7.664a1.075 1.075 0 0 1-.585-1.566L5.97 2.505a1.075 1.075 0 0 1 1.538-.29l.74.711a.501.501 0 0 1 .614.875z" />
    </svg>
  );
}
