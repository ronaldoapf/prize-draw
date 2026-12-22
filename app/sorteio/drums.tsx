import styles from "./drums.module.css";

function Drum({ color }: { color: string }) {
  return (
    <g>
      <path
        d="M0 54v40m-29 12L0 78l29 28"
        fill="none"
        stroke="#42218c"
        strokeWidth="9"
      />
      <path
        d="M0 54v40m-29 12L0 78l29 28"
        fill="none"
        stroke="#dcd9ff"
        strokeWidth="4"
      />
      <path d="M-55 0v51a55 17 0 0 0 110 0V0" fill={color} />
      <path d="M-55 0v51a55 17 0 0 0 110 0V0" fill="url(#shell)" />
      <path
        d="M-55 49a55 17 0 0 0 110 0"
        stroke="url(#chrome)"
        strokeWidth="9"
        fill="none"
      />
      <path
        d="M-45 12v46m27-39v46m36-46v46m27-53v46"
        stroke="#47236d"
        strokeWidth="8"
      />
      <path
        d="M-46 12v44m27-37v44m36-44v44m27-51v44"
        stroke="#efebff"
        strokeWidth="4"
      />
      <ellipse cy="5" rx="56" ry="19" fill="#412168" />
      <ellipse rx="56" ry="19" fill="url(#chrome)" />
      <ellipse
        rx="50"
        ry="15"
        fill="#fcfaff"
        stroke="#9785cb"
        strokeWidth="2"
      />
      <path d="M-46 2Q-39-15 27-10Q-28-12-46 2" fill="#c6bcf3" />
    </g>
  );
}

function Stick() {
  return (
    <g strokeLinecap="round">
      <path d="M0 0L65 42" stroke="#9c491c" strokeWidth="10" />
      <path d="M0-1L65 41" stroke="#ffcb75" strokeWidth="8" />
      <path d="M0-3L65 39" stroke="#fff2bd" strokeWidth="3" />
      <circle cx="68" cy="44" r="6" fill="#ffe1a3" />
    </g>
  );
}

export default function Drums({ rolling }: { rolling: boolean }) {
  return (
    <svg
      viewBox="0 0 460 360"
      aria-hidden="true"
      className={rolling ? styles.roll : styles.finish}
    >
      <defs>
        <linearGradient id="chrome">
          <stop stopColor="#9992cf" />
          <stop offset=".28" stopColor="white" />
          <stop offset=".65" stopColor="#c0b9ec" />
          <stop offset=".86" stopColor="white" />
          <stop offset="1" stopColor="#9283bf" />
        </linearGradient>
        <linearGradient id="shell">
          <stop stopColor="#28095f" stopOpacity=".5" />
          <stop offset=".3" stopColor="white" stopOpacity=".3" />
          <stop offset=".52" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#28095f" stopOpacity=".65" />
        </linearGradient>
        <linearGradient id="brass">
          <stop stopColor="#fc901e" />
          <stop offset=".32" stopColor="#fff8ae" />
          <stop offset=".58" stopColor="#ffc32f" />
          <stop offset=".85" stopColor="#ffe783" />
          <stop offset="1" stopColor="#ff9b00" />
        </linearGradient>
      </defs>
      <g transform="translate(365 101)">
        <path d="M0 0v110" stroke="#482487" strokeWidth="9" />
        <path d="M-1 0v110" stroke="#ebeaff" strokeWidth="4" />
        <g className={styles.cymbal}>
          <ellipse cy="4" rx="65" ry="13" fill="#ac5116" />
          <ellipse rx="66" ry="13" fill="url(#brass)" />
          <ellipse
            rx="53"
            ry="9"
            stroke="#c57415"
            strokeOpacity=".55"
            fill="none"
          />
          <path d="M-18 0Q0-24 18 0Q0 7-18 0" fill="url(#brass)" />
          <path
            d="M0-16v7"
            stroke="#422475"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
        <path
          className={styles.spark}
          d="M-49-29l-14-16m38 10-3-19m54 20 10-18m12 30 21-8"
          stroke="#fff6ad"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(85 204) rotate(-8)">
        <Drum color="#ff4488" />
      </g>
      <g transform="translate(375 204) rotate(8)">
        <Drum color="#00d5cf" />
      </g>
      <g transform="translate(17 160)">
        <g className={styles.left}>
          <Stick />
        </g>
      </g>
      <g transform="translate(443 160) scale(-1 1)">
        <g className={styles.right}>
          <Stick />
        </g>
      </g>
    </svg>
  );
}
